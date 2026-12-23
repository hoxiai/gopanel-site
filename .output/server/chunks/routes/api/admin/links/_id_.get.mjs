import { d as defineEventHandler, aD as flushShortLinkWrites, c as getRequestLocale, f as getRouterParam, e as createError, b as db, aE as shortLinks, g as getQuery, T as getConfiguredTimezone, aG as parseStatsRange, aH as shortLinkClicks, aI as aggregateShortLinkClicks, aJ as serializeShortLink } from '../../../../nitro/nitro.mjs';
import { eq, gte, lt, or, sql, and, desc } from 'drizzle-orm';
import 'node:crypto';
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
import 'node:zlib';
import 'node:dns/promises';
import 'node:net';

const _id__get = defineEventHandler(async (event) => {
  var _a;
  await flushShortLinkWrites();
  const locale = getRequestLocale(event);
  const id = Number.parseInt(String(getRouterParam(event, "id") || ""), 10);
  if (!Number.isFinite(id) || id <= 0) {
    throw createError({
      statusCode: 400,
      statusMessage: locale === "zh" ? "\u65E0\u6548\u7684\u77ED\u94FE ID" : "Invalid short link ID"
    });
  }
  const linkRows = await db.select().from(shortLinks).where(eq(shortLinks.id, id)).limit(1);
  const link = linkRows[0];
  if (!link) {
    throw createError({
      statusCode: 404,
      statusMessage: locale === "zh" ? "\u77ED\u94FE\u4E0D\u5B58\u5728" : "Short link not found"
    });
  }
  const query = getQuery(event);
  const timezone = await getConfiguredTimezone();
  const { preset, days, rangeStart, rangeEnd } = parseStatsRange(query, timezone);
  const clickPage = Math.max(1, Number.parseInt(String(query.clickPage || "1"), 10) || 1);
  const clickLimit = Math.min(100, Math.max(1, Number.parseInt(String(query.clickLimit || "20"), 10) || 20));
  const includeBots = ["1", "true", "yes"].includes(String(query.includeBots || "").trim().toLowerCase());
  const search = String(query.search || "").trim().toLowerCase();
  const clickConditions = [
    eq(shortLinkClicks.linkId, id),
    gte(shortLinkClicks.createdAt, rangeStart),
    lt(shortLinkClicks.createdAt, rangeEnd)
  ];
  if (!includeBots) {
    clickConditions.push(eq(shortLinkClicks.isBot, false));
  }
  if (search) {
    const pattern = `%${search}%`;
    clickConditions.push(or(
      sql`LOWER(COALESCE(${shortLinkClicks.ip}, '')) LIKE ${pattern}`,
      sql`LOWER(COALESCE(${shortLinkClicks.referer}, '')) LIKE ${pattern}`,
      sql`LOWER(COALESCE(${shortLinkClicks.placement}, '')) LIKE ${pattern}`,
      sql`LOWER(COALESCE(${shortLinkClicks.country}, '')) LIKE ${pattern}`,
      sql`LOWER(COALESCE(${shortLinkClicks.city}, '')) LIKE ${pattern}`,
      sql`LOWER(COALESCE(${shortLinkClicks.utmSource}, '')) LIKE ${pattern}`,
      sql`LOWER(COALESCE(${shortLinkClicks.utmCampaign}, '')) LIKE ${pattern}`,
      sql`LOWER(COALESCE(${shortLinkClicks.visitorId}, '')) LIKE ${pattern}`
    ));
  }
  const clickWhere = and(...clickConditions);
  const [analytics, clickRows, clickCountRows] = await Promise.all([
    aggregateShortLinkClicks({
      linkId: id,
      rangeStart,
      rangeEnd,
      days,
      timezone
    }),
    db.select().from(shortLinkClicks).where(clickWhere).orderBy(desc(shortLinkClicks.createdAt), desc(shortLinkClicks.id)).limit(clickLimit).offset((clickPage - 1) * clickLimit),
    db.select({ count: sql`count(*)` }).from(shortLinkClicks).where(clickWhere)
  ]);
  const toIso = (value) => {
    if (!value) return null;
    const d = value instanceof Date ? value : new Date(value);
    return Number.isNaN(d.getTime()) ? null : d.toISOString();
  };
  return {
    link: serializeShortLink(link),
    range: {
      preset,
      days,
      timezone,
      start: rangeStart.toISOString(),
      end: rangeEnd.toISOString()
    },
    summary: analytics.summary,
    trend: analytics.trend,
    breakdowns: analytics.breakdowns,
    recentClicks: {
      items: clickRows.map((row) => {
        var _a2;
        return {
          id: row.id,
          linkId: row.linkId,
          slug: row.slug,
          visitorId: row.visitorId || null,
          userId: (_a2 = row.userId) != null ? _a2 : null,
          ip: row.ip || null,
          country: row.country || null,
          region: row.region || null,
          city: row.city || null,
          deviceType: row.deviceType || null,
          browser: row.browser || null,
          os: row.os || null,
          referer: row.referer || null,
          refererHost: row.refererHost || null,
          placement: row.placement || null,
          utmSource: row.utmSource || null,
          utmMedium: row.utmMedium || null,
          utmCampaign: row.utmCampaign || null,
          queryString: row.queryString || null,
          isBot: Boolean(row.isBot),
          botName: row.botName || null,
          createdAt: toIso(row.createdAt)
        };
      }),
      total: Number(((_a = clickCountRows[0]) == null ? void 0 : _a.count) || 0),
      page: clickPage,
      limit: clickLimit
    }
  };
});

export { _id__get as default };
//# sourceMappingURL=_id_.get.mjs.map
