import { d as defineEventHandler, c as getRequestLocale, T as getConfiguredTimezone, g as getQuery, dr as parseStatsCrossFilter, aG as parseStatsRange, W as getRequestHost, a6 as buildLocaleCurrencyQuote, ao as loadVisitorReport, ds as filterVisitorReportByCrossFilter, dt as assembleStatsResponse, du as buildRawStatsInput, dv as summarizeFilteredReportTraffic, aj as isVisitorRollupEnabled, ak as resolveRollupSiteHost, dd as zonedDateKeysBetween, de as ensureRollupDays, df as loadRollupAggregates, dg as loadRollupPaidOverlay, a7 as loadCachedVisitorTrafficSummary, dw as loadRollupTrafficSummary, dx as buildRollupStatsInput, dy as loadVisitorTrafficSummary, ap as createRollupBackgroundScheduler } from '../../../nitro/nitro.mjs';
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

const stats_get = defineEventHandler(async (event) => {
  const locale = getRequestLocale(event);
  const unknown = locale === "zh" ? "\u672A\u77E5" : "Unknown";
  const timezone = await getConfiguredTimezone();
  const rawQuery = getQuery(event);
  const crossFilter = parseStatsCrossFilter(rawQuery);
  const {
    preset,
    days,
    rangeStart,
    rangeEnd,
    previousStart,
    previousEnd,
    comparisonMode,
    fullYesterdayStart,
    fullYesterdayEnd
  } = parseStatsRange(rawQuery, timezone);
  const host = getRequestHost(event, { xForwardedHost: true });
  const quote = await buildLocaleCurrencyQuote(0);
  const base = {
    locale,
    unknown,
    timezone,
    currency: quote.baseCurrency,
    preset,
    days,
    rangeStart,
    rangeEnd,
    comparisonMode,
    previousStart,
    previousEnd,
    fullYesterdayStart,
    fullYesterdayEnd
  };
  if (crossFilter) {
    const [rawCurrent, rawPrevious, rawFullYesterday] = await Promise.all([
      loadVisitorReport(rangeStart, rangeEnd, host),
      loadVisitorReport(previousStart, previousEnd, host),
      fullYesterdayStart && fullYesterdayEnd ? loadVisitorReport(fullYesterdayStart, fullYesterdayEnd, host) : Promise.resolve(null)
    ]);
    const filteredCurrent = filterVisitorReportByCrossFilter(rawCurrent, crossFilter);
    const filteredPrevious = filterVisitorReportByCrossFilter(rawPrevious, crossFilter);
    const filteredFullYesterday = rawFullYesterday ? filterVisitorReportByCrossFilter(rawFullYesterday, crossFilter) : null;
    return assembleStatsResponse(buildRawStatsInput(filteredCurrent, {
      ...base,
      siteHost: host,
      previousTraffic: summarizeFilteredReportTraffic(filteredPrevious),
      fullYesterdayTraffic: filteredFullYesterday ? summarizeFilteredReportTraffic(filteredFullYesterday) : null,
      extra: {
        rollup: { source: "filtered" },
        activeFilters: crossFilter
      }
    }));
  }
  const siteHost = isVisitorRollupEnabled() ? await resolveRollupSiteHost(host) : null;
  if (siteHost) {
    const currentKeys = zonedDateKeysBetween(rangeStart, rangeEnd, timezone);
    const previousKeys = comparisonMode === "yesterday_same_time" ? [] : zonedDateKeysBetween(previousStart, previousEnd, timezone);
    const fullYesterdayKeys = fullYesterdayStart && fullYesterdayEnd ? zonedDateKeysBetween(fullYesterdayStart, fullYesterdayEnd, timezone) : [];
    const ensured = await ensureRollupDays(
      [...currentKeys, ...previousKeys, ...fullYesterdayKeys],
      { timezone, siteHost },
      { schedule: createRollupBackgroundScheduler(event) }
    );
    const [aggregates, overlay, previousTraffic2, fullYesterdayTraffic2] = await Promise.all([
      loadRollupAggregates(currentKeys, { hours: days === 1 }),
      loadRollupPaidOverlay(rangeStart, rangeEnd, currentKeys, timezone),
      comparisonMode === "yesterday_same_time" ? loadCachedVisitorTrafficSummary(previousStart, previousEnd, { cacheToken: ensured.computedDays.join(",") }) : loadRollupTrafficSummary(previousStart, previousEnd, previousKeys, timezone),
      fullYesterdayStart && fullYesterdayEnd ? loadRollupTrafficSummary(fullYesterdayStart, fullYesterdayEnd, fullYesterdayKeys, timezone) : Promise.resolve(null)
    ]);
    return assembleStatsResponse(buildRollupStatsInput(aggregates, overlay, {
      ...base,
      previousTraffic: previousTraffic2,
      fullYesterdayTraffic: fullYesterdayTraffic2,
      extra: {
        rollup: {
          source: "rollup",
          complete: ensured.pendingDays.length === 0,
          pendingDays: ensured.pendingDays,
          staleDays: ensured.staleDays,
          multiDayDimensionsAreVisitorDays: days > 1
        }
      }
    }));
  }
  const [report, previousTraffic, fullYesterdayTraffic] = await Promise.all([
    loadVisitorReport(rangeStart, rangeEnd, host),
    comparisonMode === "yesterday_same_time" ? loadCachedVisitorTrafficSummary(previousStart, previousEnd) : loadVisitorTrafficSummary(previousStart, previousEnd),
    fullYesterdayStart && fullYesterdayEnd ? loadVisitorTrafficSummary(fullYesterdayStart, fullYesterdayEnd) : Promise.resolve(null)
  ]);
  return assembleStatsResponse(buildRawStatsInput(report, {
    ...base,
    siteHost: host,
    previousTraffic,
    fullYesterdayTraffic,
    extra: { rollup: { source: "raw" } }
  }));
});

export { stats_get as default };
//# sourceMappingURL=stats.get.mjs.map
