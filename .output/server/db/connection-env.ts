// 核心库连接口径的唯一定义:运行时 db(runtime.ts)与迁移执行器(migrator.ts)
// 必须连到同一个库,否则迁移会落到一个应用根本不读的库上——NuxtHub 的
// `nuxt-db migrate` 正是因为另有一套口径(写死 sqlite)才在 PG 站点上打错了库。
//
// 本文件不得有相对路径的运行时 import:源码树 CLI 用 Node 原生 strip-types 直接加载它。

export type DatabaseDialect = 'postgresql' | 'mysql' | 'sqlite'

export interface DatabaseTarget {
  dialect: DatabaseDialect
  url: string
}

export const normalizeEnv = (value?: string) => (value || '').replace(/"/g, '').trim()

export const getConnectionUrl = () => normalizeEnv(
  process.env.DATABASE_URL
  || process.env.MYSQL_URL
  || process.env.POSTGRES_URL
  || process.env.POSTGRESQL_URL
  || process.env.NUXT_DATABASE_URL
  || process.env.LIBSQL_URL
  || ''
)

export const resolveDialect = (): DatabaseDialect => {
  const explicitDialect = normalizeEnv(process.env.DB_DIALECT).toLowerCase()
  if (explicitDialect === 'postgresql' || explicitDialect === 'sqlite' || explicitDialect === 'mysql') return explicitDialect

  const connectionUrl = getConnectionUrl()
  if (connectionUrl.startsWith('postgres://') || connectionUrl.startsWith('postgresql://')) {
    return 'postgresql'
  }
  if (connectionUrl.startsWith('mysql://')) {
    return 'mysql'
  }
  return 'sqlite'
}

/** 不含 D1:D1 绑定只存在于 Workers 运行时,由 runtime.ts 先行判断 */
export const resolveCoreDatabaseTarget = (): DatabaseTarget => {
  const dialect = resolveDialect()
  const connectionUrl = getConnectionUrl()

  if (dialect === 'mysql') {
    if (!connectionUrl) throw new Error('DB_DIALECT=mysql but no MYSQL_URL/DATABASE_URL provided.')
    return { dialect, url: connectionUrl }
  }

  if (dialect === 'postgresql') {
    if (connectionUrl) return { dialect, url: connectionUrl }
    const allowFallback = normalizeEnv(process.env.DB_FALLBACK_TO_SQLITE).toLowerCase() === 'true'
    if (!allowFallback) {
      throw new Error('DB_DIALECT=postgresql but no DATABASE_URL/POSTGRES_URL/POSTGRESQL_URL/NUXT_DATABASE_URL provided.')
    }
  }

  return { dialect: 'sqlite', url: normalizeEnv(process.env.LIBSQL_URL) || 'file:./.data/db/sqlite.db' }
}

/**
 * 核心库连接池默认上限。
 * 多站点共享单台 PostgreSQL (max_connections=100) 时，过大的默认值（如 20）叠加主题私有池
 * 与切流期双容器会直接触发 53300 连接耗尽；独占数据库的高并发站点可通过 APAY_DB_POOL_MAX 显式调大。
 */
export const DEFAULT_POOL_MAX = 10

export const resolvePoolMax = (env: Record<string, string | undefined> = process.env): number => {
  const configured = Number.parseInt(String(env.APAY_DB_POOL_MAX || '').trim(), 10)
  return Number.isInteger(configured) && configured > 0 ? configured : DEFAULT_POOL_MAX
}
