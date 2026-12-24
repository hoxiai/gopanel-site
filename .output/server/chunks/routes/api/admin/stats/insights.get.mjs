import { d as defineEventHandler, T as getConfiguredTimezone, g as getQuery, dr as parseStatsCrossFilter, aG as parseStatsRange, a6 as buildLocaleCurrencyQuote, dO as buildStatsInsights } from '../../../../nitro/nitro.mjs';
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

const insights_get = defineEventHandler(async (event) => {
  const timezone = await getConfiguredTimezone();
  const rawQuery = getQuery(event);
  const filter = parseStatsCrossFilter(rawQuery);
  const {
    preset,
    days,
    rangeStart,
    rangeEnd,
    previousStart,
    previousEnd,
    fullYesterdayStart,
    fullYesterdayEnd,
    comparisonMode
  } = parseStatsRange(rawQuery, timezone);
  const quote = await buildLocaleCurrencyQuote(0);
  const insights = await buildStatsInsights({
    rangeStart,
    rangeEnd,
    previousStart,
    previousEnd,
    fullYesterdayStart,
    fullYesterdayEnd,
    days,
    timezone,
    baseCurrency: quote.baseCurrency,
    filter
  });
  return {
    range: {
      preset,
      days,
      from: rangeStart.toISOString(),
      to: rangeEnd.toISOString(),
      previousFrom: previousStart.toISOString(),
      previousTo: previousEnd.toISOString(),
      comparisonMode
    },
    ...insights
  };
});

export { insights_get as default };
//# sourceMappingURL=insights.get.mjs.map
