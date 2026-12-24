import { d as defineEventHandler, T as getConfiguredTimezone, aG as parseStatsRange, g as getQuery, aI as aggregateShortLinkClicks } from '../../../../nitro/nitro.mjs';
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

const overview_get = defineEventHandler(async (event) => {
  const timezone = await getConfiguredTimezone();
  const { preset, days, rangeStart, rangeEnd } = parseStatsRange(getQuery(event), timezone);
  const analytics = await aggregateShortLinkClicks({
    rangeStart,
    rangeEnd,
    days,
    timezone
  });
  return {
    range: {
      preset,
      days,
      timezone,
      start: rangeStart.toISOString(),
      end: rangeEnd.toISOString()
    },
    ...analytics
  };
});

export { overview_get as default };
//# sourceMappingURL=overview.get.mjs.map
