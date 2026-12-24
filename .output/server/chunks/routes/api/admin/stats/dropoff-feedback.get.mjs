import { d as defineEventHandler, g as getQuery, T as getConfiguredTimezone, aG as parseStatsRange, b as db, a8 as visitorEvents, dF as FUNNEL_FRICTION_EVENT, dG as DROPOFF_FEEDBACK_EVENT, a2 as logs, dH as FUNNEL_FRICTION_ALERT_LOG_SOURCE, dI as buildDropoffFeedbackReport, t as toIsoTimestamp } from '../../../../nitro/nitro.mjs';
import { and, inArray, gte, lt, desc, eq } from 'drizzle-orm';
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

const parseAlertLogRow = (row) => {
  let parsed = {};
  if (row.details) {
    try {
      const candidate = JSON.parse(String(row.details));
      if (candidate && typeof candidate === "object") {
        parsed = candidate;
      }
    } catch {
    }
  }
  return {
    id: row.id,
    action: typeof parsed.action === "string" ? parsed.action : row.message,
    affectedVisitors: Number(parsed.affectedVisitors || 0),
    totalEvents: Number(parsed.totalEvents || 0),
    topPath: typeof parsed.topPath === "string" ? parsed.topPath : "/",
    windowMinutes: Number(parsed.windowMinutes || 15),
    createdAt: toIsoTimestamp(row.createdAt)
  };
};
const dropoffFeedback_get = defineEventHandler(async (event) => {
  const query = getQuery(event);
  const timezone = await getConfiguredTimezone();
  const { preset, days, rangeStart, rangeEnd } = parseStatsRange(query, timezone);
  const [rows, alertLogRows] = await Promise.all([
    db.select({
      id: visitorEvents.id,
      visitorId: visitorEvents.visitorId,
      userId: visitorEvents.userId,
      eventName: visitorEvents.eventName,
      eventAction: visitorEvents.eventAction,
      path: visitorEvents.path,
      deviceType: visitorEvents.deviceType,
      country: visitorEvents.country,
      createdAt: visitorEvents.createdAt
    }).from(visitorEvents).where(and(
      inArray(visitorEvents.eventName, [FUNNEL_FRICTION_EVENT, DROPOFF_FEEDBACK_EVENT]),
      gte(visitorEvents.createdAt, rangeStart),
      lt(visitorEvents.createdAt, rangeEnd)
    )).orderBy(desc(visitorEvents.createdAt)).limit(5e3),
    db.select({
      id: logs.id,
      message: logs.message,
      details: logs.details,
      createdAt: logs.createdAt
    }).from(logs).where(and(
      eq(logs.source, FUNNEL_FRICTION_ALERT_LOG_SOURCE),
      gte(logs.createdAt, rangeStart),
      lt(logs.createdAt, rangeEnd)
    )).orderBy(desc(logs.createdAt)).limit(5).catch(() => [])
  ]);
  const report = buildDropoffFeedbackReport(rows);
  const alerts = alertLogRows.map(parseAlertLogRow);
  return {
    range: {
      preset,
      days,
      from: rangeStart.toISOString(),
      to: rangeEnd.toISOString()
    },
    timezone,
    ...report,
    alerts
  };
});

export { dropoffFeedback_get as default };
//# sourceMappingURL=dropoff-feedback.get.mjs.map
