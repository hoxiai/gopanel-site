import { d as defineEventHandler, aD as flushShortLinkWrites, g as getQuery, aE as shortLinks, T as getConfiguredTimezone, U as getStartOfDayUtc, b as db, aH as shortLinkClicks, aJ as serializeShortLink } from '../../../nitro/nitro.mjs';
import { or, sql, eq, and, isNull, gt, isNotNull, lte, desc, gte } from 'drizzle-orm';
import 'node:crypto';
import 'node:zlib';
import '@adonisjs/hash';
import '@adonisjs/hash/drivers/scrypt';
import 'node:http2';
import 'node:fs';
import 'zod';
import 'node:fs/promises';
import 'node:path';
import 'crypto';
import '@nuxthub/blob';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:async_hooks';
import 'postgres';
import 'drizzle-orm/postgres-js';
import 'drizzle-orm/d1';
import 'node:module';
import 'mysql2/promise';
import 'drizzle-orm/mysql2';
import 'drizzle-orm/pg-core';
import 'drizzle-orm/sqlite-core';
import 'drizzle-orm/mysql-core';
import 'maxmind';
import 'node:os';
import 'fs';
import 'path';
import 'node:url';
import '@iconify/utils';
import 'consola';
import 'node:child_process';
import 'process';
import 'buffer';
import 'node:dns/promises';
import 'node:net';

const index_get = defineEventHandler(async (event) => {
  var _a, _b, _c;
  await flushShortLinkWrites();
  const query = getQuery(event);
  const page = Math.max(1, Number.parseInt(String(query.page || "1"), 10) || 1);
  const limit = Math.min(100, Math.max(1, Number.parseInt(String(query.limit || "20"), 10) || 20));
  const search = String(query.search || "").trim().toLowerCase();
  const group = String(query.group || "").trim();
  const status = String(query.status || "all").trim().toLowerCase();
  const sort = String(query.sort || "newest").trim().toLowerCase();
  const now = /* @__PURE__ */ new Date();
  const conditions = [];
  if (search) {
    const pattern = `%${search}%`;
    conditions.push(or(
      sql`LOWER(${shortLinks.slug}) LIKE ${pattern}`,
      sql`LOWER(${shortLinks.title}) LIKE ${pattern}`,
      sql`LOWER(${shortLinks.targetUrl}) LIKE ${pattern}`,
      sql`LOWER(COALESCE(${shortLinks.description}, '')) LIKE ${pattern}`,
      sql`LOWER(${shortLinks.groupName}) LIKE ${pattern}`
    ));
  }
  if (group) {
    conditions.push(eq(shortLinks.groupName, group));
  }
  if (status === "active") {
    conditions.push(and(
      eq(shortLinks.isActive, true),
      or(isNull(shortLinks.expiresAt), gt(shortLinks.expiresAt, now))
    ));
  } else if (status === "inactive") {
    conditions.push(eq(shortLinks.isActive, false));
  } else if (status === "expired") {
    conditions.push(and(
      eq(shortLinks.isActive, true),
      isNotNull(shortLinks.expiresAt),
      lte(shortLinks.expiresAt, now)
    ));
  }
  const whereClause = conditions.length > 0 ? and(...conditions) : void 0;
  const orderBy = sort === "clicks" ? [desc(shortLinks.validClicks), desc(shortLinks.totalClicks), desc(shortLinks.id)] : sort === "recent_click" ? [desc(shortLinks.lastClickedAt), desc(shortLinks.id)] : [desc(shortLinks.createdAt), desc(shortLinks.id)];
  const timezone = await getConfiguredTimezone();
  const todayStart = new Date(getStartOfDayUtc(timezone).ms);
  const [rows, totalRows, allLinks, todayRows] = await Promise.all([
    db.select().from(shortLinks).where(whereClause).orderBy(...orderBy).limit(limit).offset((page - 1) * limit),
    db.select({ count: sql`count(*)` }).from(shortLinks).where(whereClause),
    db.select({
      isActive: shortLinks.isActive,
      expiresAt: shortLinks.expiresAt,
      totalClicks: shortLinks.totalClicks,
      validClicks: shortLinks.validClicks,
      groupName: shortLinks.groupName
    }).from(shortLinks),
    db.select({
      total: sql`count(*)`,
      valid: sql`coalesce(sum(case when ${eq(shortLinkClicks.isBot, false)} then 1 else 0 end), 0)`
    }).from(shortLinkClicks).where(gte(shortLinkClicks.createdAt, todayStart))
  ]);
  let activeLinks = 0;
  let totalClicks = 0;
  let validClicks = 0;
  const groupSet = /* @__PURE__ */ new Set();
  for (const item of allLinks) {
    const expired = Boolean(item.expiresAt && new Date(item.expiresAt).getTime() <= now.getTime());
    if (item.isActive && !expired) activeLinks += 1;
    totalClicks += Number(item.totalClicks || 0);
    validClicks += Number(item.validClicks || 0);
    if (item.groupName && item.groupName.trim()) groupSet.add(item.groupName.trim());
  }
  return {
    items: rows.map((row) => serializeShortLink(row, now)),
    total: Number(((_a = totalRows[0]) == null ? void 0 : _a.count) || 0),
    page,
    limit,
    groups: [...groupSet].sort((a, b) => a.localeCompare(b)),
    summary: {
      totalLinks: allLinks.length,
      activeLinks,
      totalClicks,
      validClicks,
      botClicks: Math.max(0, totalClicks - validClicks),
      todayTotalClicks: Number(((_b = todayRows[0]) == null ? void 0 : _b.total) || 0),
      todayValidClicks: Number(((_c = todayRows[0]) == null ? void 0 : _c.valid) || 0)
    }
  };
});

export { index_get as default };
//# sourceMappingURL=index.get6.mjs.map
