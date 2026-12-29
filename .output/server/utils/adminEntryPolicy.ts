import { randomBytes } from 'node:crypto'

// Also used by the standalone recovery CLI. No Nuxt or database imports here.
export const ADMIN_ENTRY_KEY = 'admin_entry_secret'
export const ADMIN_ENTRY_PREFIX = '/manage-'
export const ADMIN_ENTRY_SUFFIX = /^[A-Za-z0-9_-]{12,64}$/

export function newAdminEntry(suffix = randomBytes(16).toString('hex')) {
  if (!ADMIN_ENTRY_SUFFIX.test(suffix)) throw new Error('Invalid admin entry suffix')
  // Independent of the URL. Even reusing an old URL must never revive old cookies.
  return { suffix, secret: randomBytes(32).toString('hex') }
}

export type AdminEntry = ReturnType<typeof newAdminEntry>

export function parseAdminEntry(value: string): AdminEntry {
  const config = JSON.parse(value)
  if (typeof config?.suffix !== 'string' || !ADMIN_ENTRY_SUFFIX.test(config.suffix)
    || typeof config.secret !== 'string' || !/^[a-f0-9]{64}$/.test(config.secret)) {
    throw new Error('Invalid admin entry configuration')
  }
  return { suffix: config.suffix, secret: config.secret }
}
