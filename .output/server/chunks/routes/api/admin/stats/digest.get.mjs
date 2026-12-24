import { d as defineEventHandler, g as getQuery, c as getRequestLocale, T as getConfiguredTimezone, a6 as buildLocaleCurrencyQuote, W as getRequestHost, dB as buildStatsDigest } from '../../../../nitro/nitro.mjs';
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

const digest_get = defineEventHandler(async (event) => {
  const query = getQuery(event);
  const period = String(query.period || "daily").trim().toLowerCase() === "weekly" ? "weekly" : "daily";
  const locale = getRequestLocale(event);
  const [timezone, quote] = await Promise.all([
    getConfiguredTimezone(),
    buildLocaleCurrencyQuote(0)
  ]);
  const host = getRequestHost(event, { xForwardedHost: true });
  return buildStatsDigest({
    period,
    timezone,
    baseCurrency: quote.baseCurrency,
    host,
    locale
  });
});

export { digest_get as default };
//# sourceMappingURL=digest.get.mjs.map
