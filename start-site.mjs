// Packaged next to .output. Use the same entry for migrations and for the runner.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'

process.chdir(import.meta.dirname)
const { theme } = JSON.parse(fs.readFileSync('release.json'))
const manifest = JSON.parse(fs.readFileSync('theme-manifest.json'))
assert.deepEqual(manifest.publishedOptionalThemes, [theme])
assert.ok(['panel', 'panel-cn'].includes(theme))
const china = theme === 'panel-cn'
const env = process.env
const expected = {
  APAY_BUILD_THEMES: theme, APAY_SERVER_THEMES: theme, APAY_PUBLIC_PROTOCOL: 'https',
  ...(china ? { APAY_ACTIVE_THEME: theme, NUXT_PUBLIC_APAY_ACTIVE_THEME: theme } : {}),
  APAY_DEFAULT_LOCALE: china ? 'zh' : 'en', APAY_LOCALES: china ? 'zh' : 'en,zh,zh-HK,ja',
  APAY_DOMAIN_LOCALES: china ? 'gopanel.cn=zh' : 'gopanel.dev=en',
  APAY_LOCALE_DOMAINS: china ? 'zh=gopanel.cn' : '*=gopanel.dev',
}
for (const [key, value] of Object.entries(expected)) {
  assert.ok(!env[key] || env[key] === value, `Wrong site configuration: ${key}`)
  env[key] = value
}
if (china) {
  assert.ok(!env.GOPANEL_APPSTORE_RELEASE_DIR && !fs.existsSync('appstore-release'), 'Unexpected China store')
  for (const name of ['DATABASE_URL', 'MYSQL_URL', 'POSTGRES_URL', 'POSTGRESQL_URL', 'NUXT_DATABASE_URL']) {
    assert.ok(!env[name], `China site requires LIBSQL_URL instead of ${name}`)
  }
  assert.ok(!env.LIBSQL_URL || env.LIBSQL_URL.startsWith('file:'), 'China site requires an isolated SQLite database')
  assert.ok(!env.DB_DIALECT || env.DB_DIALECT === 'sqlite', 'China database dialect mismatch')
  // A newly mounted data volume is empty. SQLite creates the file, not its parent.
  if (!env.LIBSQL_URL || env.LIBSQL_URL === 'file:./.data/db/sqlite.db') {
    fs.mkdirSync('.data/db', { recursive: true, mode: 0o700 })
  }
  env.DB_DIALECT = 'sqlite'
  env.APAY_BUILD_EXTENSIONS = 'none'
} else {
  const database = env.DATABASE_URL || env.POSTGRES_URL || env.POSTGRESQL_URL || env.NUXT_DATABASE_URL
  assert.ok(!env.MYSQL_URL && /^postgres(ql)?:\/\//.test(database), 'International site requires its PostgreSQL database')
  assert.ok(!env.DB_DIALECT || env.DB_DIALECT === 'postgresql', 'International database dialect mismatch')
  env.DB_DIALECT = 'postgresql'
  const release = path.resolve('appstore-release')
  assert.ok(!env.GOPANEL_APPSTORE_RELEASE_DIR || env.GOPANEL_APPSTORE_RELEASE_DIR === release,
    'Remove the previous external app store mount and use the per-build directory')
  env.GOPANEL_APPSTORE_RELEASE_DIR = release
  const json = fs.readFileSync('appstore-release/gopanel.json')
  const index = fs.readFileSync('appstore-release/packages.json')
  const fingerprint = createHash('sha256').update(json).update('\0').update(index).digest('hex')
  assert.equal(fs.readFileSync('public/apps/appstore-release.sha256', 'utf8').trim(), fingerprint)
  assert.ok(json.equals(fs.readFileSync('public/apps/gopanel.json')), 'Static catalog mismatch')
  const zip = fs.readFileSync('appstore-release/gopanel.json.zip')
  const { packages, catalogZip } = JSON.parse(index)
  assert.equal(createHash('sha256').update(zip).digest('hex'), catalogZip.sha256)
  assert.ok(zip.equals(fs.readFileSync('public/apps/gopanel.json.zip')), 'Static archive mismatch')
  for (const [pair, record] of Object.entries(packages)) {
    const [key, version] = pair.split('@')
    assert.ok(/^[\w.-]+@[\w.-]+$/.test(pair) && !pair.includes('..'), 'Invalid package key')
    const file = fs.readFileSync(path.join(release, 'packages', key, `${version}.tar.gz`))
    assert.equal(createHash('sha256').update(file).digest('hex'), record.sha256, `Package mismatch: ${pair}`)
  }
}
await import('./.output/server/index.mjs')
