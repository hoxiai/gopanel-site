// Local recovery only. Use the same explicit database environment as the running site.
import { existsSync } from 'node:fs'
import { resolveCoreDatabaseTarget } from '../server/db/connection-env.ts'
import { ADMIN_ENTRY_KEY, ADMIN_ENTRY_PREFIX, newAdminEntry, parseAdminEntry } from '../server/utils/adminEntryPolicy.ts'

const command = process.argv[2]
const next = command === 'reset' ? newAdminEntry() : null

async function run() {
  if (process.argv.length !== 3 || !['status', 'reset', 'disable'].includes(command)) {
    throw new Error('Usage: admin:entry -- status|reset|disable')
  }
  const { dialect, url } = resolveCoreDatabaseTarget()
  if (dialect === 'sqlite' && (!process.env.LIBSQL_URL || (url.startsWith('file:') && !existsSync(url.slice(5))))) {
    throw new Error('Set LIBSQL_URL explicitly to the existing site database. Refusing to create a database.')
  }
  const pg = dialect === 'postgresql'
  const key = dialect === 'mysql' ? '`key`' : '"key"'
  const args = [ADMIN_ENTRY_KEY]
  let sql = `SELECT value FROM settings WHERE ${key} = ?`
  if (command === 'disable') sql = `DELETE FROM settings WHERE ${key} = ?`
  if (next) {
    args.push(JSON.stringify(next))
    sql = `INSERT INTO settings (${key}, value) VALUES (?, ?) ` + (dialect === 'mysql'
      ? 'ON DUPLICATE KEY UPDATE value = VALUES(value)'
      : `ON CONFLICT (${key}) DO UPDATE SET value = excluded.value`)
  }
  let rows
  if (pg) {
    const { default: postgres } = await import('postgres')
    const db = postgres(url, { max: 1, prepare: false })
    let index = 0
    try { rows = await db.unsafe(sql.replace(/\?/g, () => `$${++index}`), args) } finally { await db.end() }
  } else if (dialect === 'mysql') {
    const { default: mysql } = await import('mysql2/promise')
    const db = await mysql.createConnection(url)
    try { [rows] = await db.execute(sql, args) } finally { await db.end() }
  } else {
    const { createClient } = await import('@libsql/client')
    const db = createClient({ url })
    try { rows = (await db.execute({ sql, args })).rows } finally { db.close() }
  }
  if (next) console.log(`New admin entry (save privately): ${ADMIN_ENTRY_PREFIX}${next.suffix}`)
  else if (command === 'status' && rows.length) {
    parseAdminEntry(rows[0].value)
    console.log('Admin entry: enabled')
  } else console.log('Admin entry: disabled')
}

run().catch(error => {
  // Drivers may include bound parameters or the connection URL in error text.
  console.error('Admin entry command failed:', error.message.startsWith('Usage:') || error.message.startsWith('Set LIBSQL_URL')
    ? error.message : 'Check database configuration and permissions. For a malformed entry use reset or disable.')
  process.exitCode = 1
})
