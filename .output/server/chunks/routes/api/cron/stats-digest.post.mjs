import { d as defineEventHandler, c as getRequestLocale, ff as useRuntimeConfig, e4 as getHeader, f3 as logger, e as createError, g as getQuery, T as getConfiguredTimezone, a6 as buildLocaleCurrencyQuote, W as getRequestHost, dE as dispatchStatsDigest } from '../../../nitro/nitro.mjs';
import 'drizzle-orm';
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

const statsDigest_post = defineEventHandler(async (event) => {
  const locale = getRequestLocale(event);
  const config = useRuntimeConfig();
  const authHeader = getHeader(event, "Authorization");
  const cronSecret = String(config.cronSecret || process.env.CRON_SECRET || "").trim();
  if ((!cronSecret || authHeader !== `Bearer ${cronSecret}`)) {
    await logger.warn("[Cron] Unauthorized attempt to trigger stats digest");
    throw createError({ statusCode: 401, message: locale === "zh" ? "\u672A\u6388\u6743" : "Unauthorized" });
  }
  const query = getQuery(event);
  const period = String(query.period || "daily").trim().toLowerCase() === "weekly" ? "weekly" : "daily";
  const force = String(query.force || "") === "1" || String(query.force || "").toLowerCase() === "true";
  const [timezone, quote] = await Promise.all([
    getConfiguredTimezone(),
    buildLocaleCurrencyQuote(0)
  ]);
  const host = getRequestHost(event, { xForwardedHost: true });
  const result = await dispatchStatsDigest({
    period,
    force,
    timezone,
    baseCurrency: quote.baseCurrency,
    host,
    locale
  });
  return {
    success: true,
    sent: result.sent,
    skippedDuplicate: result.skippedDuplicate,
    periodKey: result.periodKey,
    emailDelivered: result.emailDelivered,
    webhookEmitted: result.webhookEmitted,
    webhookRulesMatched: result.webhookRulesMatched
  };
});

export { statsDigest_post as default };
//# sourceMappingURL=stats-digest.post.mjs.map
