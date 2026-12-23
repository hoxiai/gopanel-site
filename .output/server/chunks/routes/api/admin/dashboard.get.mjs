import { d as defineEventHandler, g as getQuery, T as getConfiguredTimezone, U as getStartOfDayUtc, V as shiftZonedDay, W as getRequestHost, b as db, Q as orders, q as products, X as subscriptions, x as users, Y as topups, v as tickets, Z as TICKET_STAFF_ATTENTION_STATUSES, _ as newsletterSubscribers, $ as promoInviteRelations, K as comments, a0 as promoApplications, a1 as emailLogs, a2 as logs, a3 as paymentFailures, a4 as paymentMethods, a5 as emailProviders, a6 as buildLocaleCurrencyQuote, a7 as loadCachedVisitorTrafficSummary, a8 as visitorEvents, a9 as ORDER_PAY_STATUS, aa as refunds, ab as ORDER_STATUS, R as aggregateOrderAccountingTotals, ac as resolveOrderCurrencyAmounts, ad as normalizeAccountingCurrency, ae as getCurrencyTotal, af as buildStatsMetricComparison, p as cards, ag as toZonedDateKey, ah as getCurrentHour, ai as buildApayDashboardTelemetry, aj as isVisitorRollupEnabled, ak as resolveRollupSiteHost, al as ensureRollupRange, am as loadRollupDashboardTraffic, an as buildRawDashboardTraffic, ao as loadVisitorReport, ap as createRollupBackgroundScheduler } from '../../../nitro/nitro.mjs';
import { sql, eq, and, or, isNull, gt, inArray, gte, lt, lte, desc } from 'drizzle-orm';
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

let lifetimePaidDigestCache = null;
const LIFETIME_DIGEST_TTL_MS = 3e4;
const DEFAULT_CATEGORY_MIX = () => [
  { type: "standard", count: 0, amount: 0 },
  { type: "key", count: 0, amount: 0 },
  { type: "subscription", count: 0, amount: 0 },
  { type: "topup", count: 0, amount: 0 }
];
const safeCount = async (queryPromise) => {
  var _a;
  try {
    const rows = await queryPromise;
    return Number(((_a = rows[0]) == null ? void 0 : _a.count) || 0);
  } catch {
    return 0;
  }
};
const safeRows = async (queryPromise) => {
  try {
    return await queryPromise;
  } catch {
    return [];
  }
};
const getHourInTimezone = (value, timezone) => {
  var _a;
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "00";
  const part = (_a = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    hour: "2-digit",
    hour12: false
  }).formatToParts(date).find((item) => item.type === "hour")) == null ? void 0 : _a.value;
  return part === "24" ? "00" : part || "00";
};
const getDateKeyInTimezone = (value, timezone) => {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone,
    month: "2-digit",
    day: "2-digit"
  }).format(date);
};
function revenueCategory(order) {
  var _a, _b;
  if (order.subscriptionId) return "subscription";
  const legacy = order.id.startsWith("topup_") ? "topup" : "standard";
  try {
    const meta = typeof order.metaData === "string" ? JSON.parse(order.metaData) : order.metaData;
    const type = ((_b = (_a = meta == null ? void 0 : meta.checkoutBridge) == null ? void 0 : _a.attach) == null ? void 0 : _b.businessType) || (meta == null ? void 0 : meta.product_type);
    if (type) return type === "key" || type === "subscription" || type === "topup" ? type : "standard";
    if ((meta == null ? void 0 : meta.is_subscription) || (meta == null ? void 0 : meta.subscription_id) || (meta == null ? void 0 : meta.renewal_subscription_id)) return "subscription";
    if ((meta == null ? void 0 : meta.is_topup) || (meta == null ? void 0 : meta.topup)) return "topup";
  } catch {
    return legacy;
  }
  return legacy;
}
const computeCategoryMix = (paidOrders, baseCurrency) => {
  const mixMap = {
    standard: { count: 0, amount: 0 },
    key: { count: 0, amount: 0 },
    subscription: { count: 0, amount: 0 },
    topup: { count: 0, amount: 0 }
  };
  for (const order of paidOrders) {
    const mix = mixMap[revenueCategory(order)];
    mix.count++;
    const amounts = resolveOrderCurrencyAmounts(order);
    if (amounts.accountingCurrency === baseCurrency) {
      mix.amount = Number((mix.amount + amounts.accountingAmount).toFixed(2));
    }
  }
  return Object.entries(mixMap).map(([type, val]) => ({ type, count: val.count, amount: val.amount }));
};
const dashboard_get = defineEventHandler(async (event) => {
  var _a;
  const startedAtMs = Date.now();
  const query = getQuery(event);
  const range = String(query.range || "today");
  const timezone = await getConfiguredTimezone();
  const now = /* @__PURE__ */ new Date();
  const startOfDay = getStartOfDayUtc(timezone);
  let periodStart = new Date(startOfDay.ms);
  let previousStart = shiftZonedDay(new Date(startOfDay.ms), -1, timezone);
  let previousEnd = new Date(Math.min(startOfDay.ms, previousStart.getTime() + Math.max(0, now.getTime() - startOfDay.ms)));
  if (range === "7d") {
    periodStart = shiftZonedDay(new Date(startOfDay.ms), -6, timezone);
    previousStart = shiftZonedDay(periodStart, -7, timezone);
    previousEnd = new Date(periodStart);
  } else if (range === "30d") {
    periodStart = shiftZonedDay(new Date(startOfDay.ms), -29, timezone);
    previousStart = shiftZonedDay(periodStart, -30, timezone);
    previousEnd = new Date(periodStart);
  }
  const since24h = new Date(now.getTime() - 24 * 60 * 60 * 1e3);
  const since15m = new Date(now.getTime() - 15 * 60 * 1e3);
  const since5mMs = now.getTime() - 5 * 60 * 1e3;
  const host = getRequestHost(event, { xForwardedHost: true });
  const loadTraffic = async () => {
    const siteHost = isVisitorRollupEnabled() ? await resolveRollupSiteHost(host) : null;
    if (siteHost) {
      const ensured = await ensureRollupRange(periodStart, now, { timezone, siteHost }, { schedule: createRollupBackgroundScheduler(event) });
      return loadRollupDashboardTraffic(periodStart, now, timezone, {
        complete: ensured.pendingDays.length === 0,
        pendingDays: ensured.pendingDays,
        staleDays: ensured.staleDays
      });
    }
    return buildRawDashboardTraffic(await loadVisitorReport(periodStart, now, host), timezone, host);
  };
  const [
    totalOrdersCount,
    activeProductsCount,
    activeSubsCount,
    totalUsersCount,
    pendingTopups,
    pendingTickets,
    periodNewUsersCount,
    prevNewUsersCount,
    activeNewsletterCount,
    promoInvitesCount,
    pendingCommentsCount,
    pendingPromoAppsCount,
    failedEmails24hCount,
    errorLogs24hCount,
    paymentFailures24hCount,
    activePaymentMethodsCount,
    activeEmailProvidersCount,
    baseQuote,
    traffic,
    previousTraffic,
    livePulseRows
  ] = await Promise.all([
    safeCount(db.select({ count: sql`count(*)` }).from(orders)),
    safeCount(db.select({ count: sql`count(*)` }).from(products).where(eq(products.isActive, true))),
    safeCount(db.select({ count: sql`count(*)` }).from(subscriptions).where(and(
      eq(subscriptions.status, "active"),
      or(isNull(subscriptions.currentPeriodEnd), gt(subscriptions.currentPeriodEnd, now))
    ))),
    safeCount(db.select({ count: sql`count(*)` }).from(users)),
    safeCount(db.select({ count: sql`count(*)` }).from(topups).where(and(isNull(topups.archivedAt), inArray(topups.status, ["paid", "crediting", "credit_failed", "review_required"])))),
    safeCount(db.select({ count: sql`count(*)` }).from(tickets).where(inArray(tickets.status, [...TICKET_STAFF_ATTENTION_STATUSES]))),
    safeCount(db.select({ count: sql`count(*)` }).from(users).where(and(gte(users.createdAt, periodStart), lt(users.createdAt, now)))),
    safeCount(db.select({ count: sql`count(*)` }).from(users).where(and(gte(users.createdAt, previousStart), lt(users.createdAt, previousEnd)))),
    safeCount(db.select({ count: sql`count(*)` }).from(newsletterSubscribers).where(eq(newsletterSubscribers.status, "active"))),
    safeCount(db.select({ count: sql`count(*)` }).from(promoInviteRelations)),
    safeCount(db.select({ count: sql`count(*)` }).from(comments).where(eq(comments.status, "pending"))),
    safeCount(db.select({ count: sql`count(*)` }).from(promoApplications).where(eq(promoApplications.status, "pending"))),
    safeCount(db.select({ count: sql`count(*)` }).from(emailLogs).where(and(eq(emailLogs.status, "failed"), gte(emailLogs.createdAt, since24h)))),
    safeCount(db.select({ count: sql`count(*)` }).from(logs).where(and(eq(logs.level, "error"), gte(logs.createdAt, since24h)))),
    safeCount(db.select({ count: sql`count(*)` }).from(paymentFailures).where(gte(paymentFailures.createdAt, since24h))),
    safeCount(db.select({ count: sql`count(*)` }).from(paymentMethods).where(eq(paymentMethods.isActive, true))),
    safeCount(db.select({ count: sql`count(*)` }).from(emailProviders).where(eq(emailProviders.isActive, true))),
    buildLocaleCurrencyQuote(0),
    loadTraffic(),
    loadCachedVisitorTrafficSummary(previousStart, previousEnd).catch(() => ({ pageViews: 0, uniqueVisitors: 0, uniqueIps: 0 })),
    safeRows(db.select({
      visitorId: visitorEvents.visitorId,
      eventName: visitorEvents.eventName,
      createdAt: visitorEvents.createdAt
    }).from(visitorEvents).where(and(
      gte(visitorEvents.createdAt, since15m),
      lte(visitorEvents.createdAt, now),
      inArray(visitorEvents.eventName, ["page_view", "product_view", "begin_checkout", "auth"])
    )).limit(3e3))
  ]);
  const selectFields = {
    id: orders.id,
    amount: orders.amount,
    currency: orders.currency,
    metaData: orders.metaData,
    payStatus: orders.payStatus,
    status: orders.status,
    contactEmail: orders.contactEmail,
    payMethod: orders.payMethod,
    createdAt: orders.createdAt,
    paidAt: orders.paidAt,
    visitorId: orders.visitorId
  };
  const periodCondition = and(gte(orders.createdAt, periodStart), lt(orders.createdAt, now));
  const paidPeriodCondition = and(eq(orders.payStatus, ORDER_PAY_STATUS.PAID), gte(orders.paidAt, periodStart), lt(orders.paidAt, now));
  const [
    paidOrderCount,
    latestPaidOrderRows,
    rawPaidPeriodOrderRows,
    rawPrevPaidOrderRows,
    rawPeriodRefundRows,
    rawPeriodOrderRows,
    pendingFulfillments,
    recentOrdersResult,
    keyProducts,
    recentErrorLogs,
    recentPaymentFailures,
    recentFailedEmails,
    creditFailedTopups
  ] = await Promise.all([
    totalOrdersCount > 0 ? safeCount(db.select({ count: sql`count(*)` }).from(orders).where(eq(orders.payStatus, ORDER_PAY_STATUS.PAID))) : Promise.resolve(0),
    totalOrdersCount > 0 ? safeRows(db.select({ paidAt: orders.paidAt }).from(orders).where(eq(orders.payStatus, ORDER_PAY_STATUS.PAID)).orderBy(desc(orders.paidAt)).limit(1)) : Promise.resolve([]),
    totalOrdersCount > 0 ? safeRows(db.select({ id: orders.id, amount: orders.amount, currency: orders.currency, metaData: orders.metaData, paidAt: orders.paidAt, subscriptionId: orders.subscriptionId }).from(orders).where(paidPeriodCondition)) : Promise.resolve([]),
    totalOrdersCount > 0 ? safeRows(db.select({ id: orders.id, amount: orders.amount, currency: orders.currency, metaData: orders.metaData, paidAt: orders.paidAt }).from(orders).where(and(eq(orders.payStatus, ORDER_PAY_STATUS.PAID), gte(orders.paidAt, previousStart), lt(orders.paidAt, previousEnd)))) : Promise.resolve([]),
    totalOrdersCount > 0 ? safeRows(db.select({
      amount: refunds.amount,
      currency: refunds.currency,
      orderAmount: orders.amount,
      orderCurrency: orders.currency,
      orderMetaData: orders.metaData
    }).from(refunds).innerJoin(orders, eq(orders.id, refunds.orderId)).where(and(
      eq(refunds.status, "succeeded"),
      or(
        and(gte(refunds.succeededAt, periodStart), lt(refunds.succeededAt, now)),
        and(isNull(refunds.succeededAt), gte(refunds.updatedAt, periodStart), lt(refunds.updatedAt, now))
      )
    ))) : Promise.resolve([]),
    totalOrdersCount > 0 ? safeRows(db.select(selectFields).from(orders).where(periodCondition)) : Promise.resolve([]),
    totalOrdersCount > 0 ? safeCount(db.select({ count: sql`count(*)` }).from(orders).where(and(
      eq(orders.payStatus, ORDER_PAY_STATUS.PAID),
      inArray(orders.status, [ORDER_STATUS.NONE, ORDER_STATUS.PROCESSING, ORDER_STATUS.FAILED, "pending"])
    ))) : Promise.resolve(0),
    totalOrdersCount > 0 ? safeRows(db.select(selectFields).from(orders).orderBy(desc(orders.createdAt)).limit(6)) : Promise.resolve([]),
    activeProductsCount > 0 ? safeRows(db.select({ id: products.id, name: products.name }).from(products).where(and(eq(products.type, "key"), eq(products.isActive, true)))) : Promise.resolve([]),
    errorLogs24hCount > 0 ? safeRows(db.select({ id: logs.id, message: logs.message, source: logs.source, createdAt: logs.createdAt }).from(logs).where(and(eq(logs.level, "error"), gte(logs.createdAt, since24h))).orderBy(desc(logs.createdAt)).limit(20)) : Promise.resolve([]),
    paymentFailures24hCount > 0 ? safeRows(db.select({ id: paymentFailures.id, orderId: paymentFailures.orderId, reason: paymentFailures.reason, payMethod: paymentFailures.payMethod, createdAt: paymentFailures.createdAt }).from(paymentFailures).where(gte(paymentFailures.createdAt, since24h)).orderBy(desc(paymentFailures.createdAt)).limit(20)) : Promise.resolve([]),
    failedEmails24hCount > 0 ? safeRows(db.select({ id: emailLogs.id, provider: emailLogs.provider, error: emailLogs.error, createdAt: emailLogs.createdAt }).from(emailLogs).where(and(eq(emailLogs.status, "failed"), gte(emailLogs.createdAt, since24h))).orderBy(desc(emailLogs.createdAt)).limit(15)) : Promise.resolve([]),
    pendingTopups > 0 ? safeRows(db.select({ id: topups.id, orderId: topups.orderId, status: topups.status, lastError: topups.lastError, updatedAt: topups.updatedAt, createdAt: topups.createdAt }).from(topups).where(and(isNull(topups.archivedAt), inArray(topups.status, ["credit_failed", "review_required"]))).orderBy(desc(topups.updatedAt)).limit(10)) : Promise.resolve([])
  ]);
  const baseCurrency = baseQuote.baseCurrency;
  const latestPaidDate = (_a = latestPaidOrderRows[0]) == null ? void 0 : _a.paidAt;
  const latestPaidAtMs = latestPaidDate ? new Date(latestPaidDate).getTime() : 0;
  let totalRevenueByCurrency = [];
  let categoryMix = DEFAULT_CATEGORY_MIX();
  if (paidOrderCount > 0) {
    if (lifetimePaidDigestCache && lifetimePaidDigestCache.expiresAtMs > startedAtMs && lifetimePaidDigestCache.paidOrderCount === paidOrderCount && lifetimePaidDigestCache.latestPaidAtMs === latestPaidAtMs && lifetimePaidDigestCache.baseCurrency === baseCurrency) {
      totalRevenueByCurrency = lifetimePaidDigestCache.totalRevenueByCurrency;
      categoryMix = lifetimePaidDigestCache.categoryMix;
    } else {
      const rawPaidOrderRows = await db.select({ id: orders.id, amount: orders.amount, currency: orders.currency, metaData: orders.metaData, paidAt: orders.paidAt, subscriptionId: orders.subscriptionId }).from(orders).where(eq(orders.payStatus, ORDER_PAY_STATUS.PAID));
      const paidOrders = rawPaidOrderRows;
      totalRevenueByCurrency = aggregateOrderAccountingTotals(paidOrders);
      categoryMix = computeCategoryMix(paidOrders, baseCurrency);
      lifetimePaidDigestCache = {
        expiresAtMs: Date.now() + LIFETIME_DIGEST_TTL_MS,
        paidOrderCount,
        latestPaidAtMs,
        baseCurrency,
        totalRevenueByCurrency,
        categoryMix
      };
    }
  }
  const periodOrderRows = rawPeriodOrderRows;
  const paidPeriodOrders = rawPaidPeriodOrderRows.filter(
    (order) => order.paidAt && order.paidAt >= periodStart && order.paidAt < now && resolveOrderCurrencyAmounts(order).paymentAmount > 0
  );
  const prevPaidPeriodOrders = rawPrevPaidOrderRows.filter(
    (order) => resolveOrderCurrencyAmounts(order).paymentAmount > 0
  );
  const periodRevenueByCurrency = aggregateOrderAccountingTotals(paidPeriodOrders);
  const prevRevenueByCurrency = aggregateOrderAccountingTotals(prevPaidPeriodOrders);
  const periodCategoryMix = computeCategoryMix(paidPeriodOrders, baseCurrency);
  const periodRefundCurrencyMap = /* @__PURE__ */ new Map();
  for (const row of rawPeriodRefundRows) {
    const resolved = resolveOrderCurrencyAmounts({
      amount: row.orderAmount,
      currency: row.orderCurrency,
      metaData: row.orderMetaData
    });
    const rawAmount = Number(row.amount || 0);
    const currency = resolved.hasSnapshot && resolved.paymentAmount > 0 ? resolved.accountingCurrency : normalizeAccountingCurrency(row.currency, baseCurrency);
    const accountingRefund = resolved.hasSnapshot && resolved.paymentAmount > 0 ? Number((resolved.accountingAmount * Math.min(1, Math.max(0, rawAmount / resolved.paymentAmount))).toFixed(2)) : Number(rawAmount.toFixed(2));
    if (accountingRefund > 0) {
      periodRefundCurrencyMap.set(currency, Number(((periodRefundCurrencyMap.get(currency) || 0) + accountingRefund).toFixed(2)));
    }
  }
  const periodRefundedByCurrency = Array.from(periodRefundCurrencyMap, ([currency, amount]) => ({ currency, amount })).sort((a, b) => a.currency.localeCompare(b.currency));
  const periodRefundCount = rawPeriodRefundRows.length;
  const periodRefundedAmount = getCurrencyTotal(periodRefundedByCurrency, baseCurrency);
  const liveActive5m = /* @__PURE__ */ new Set();
  const liveActive15m = /* @__PURE__ */ new Set();
  let liveActive15mPageViews = 0;
  for (const row of livePulseRows) {
    if (!row.visitorId) continue;
    liveActive15m.add(row.visitorId);
    const createdVal = row.createdAt;
    const ts = createdVal instanceof Date ? createdVal.getTime() : Date.parse(String(createdVal || ""));
    if (Number.isFinite(ts) && ts >= since5mMs) liveActive5m.add(row.visitorId);
    if (row.eventName === "page_view") liveActive15mPageViews++;
  }
  const {
    periodVisitors,
    periodVerifiedVisitors,
    periodUnverifiedVisitors,
    periodIps,
    periodPageViews,
    periodPaidVisitors,
    periodRegisterVisitors,
    periodLoginVisitors,
    periodAuthVisitors,
    periodExternalVisitors
  } = traffic;
  const periodNewUsers = Math.max(periodNewUsersCount, periodRegisterVisitors);
  const periodRevenueAmount = getCurrencyTotal(periodRevenueByCurrency, baseCurrency);
  const prevRevenueAmount = getCurrencyTotal(prevRevenueByCurrency, baseCurrency);
  const periodPaidOrdersCount = paidPeriodOrders.length;
  const periodConversionRate = periodVisitors > 0 ? Number((periodPaidVisitors / periodVisitors * 100).toFixed(1)) : 0;
  const periodVerifiedConversionRate = periodVerifiedVisitors > 0 ? Number((periodPaidVisitors / periodVerifiedVisitors * 100).toFixed(1)) : 0;
  const periodAov = periodPaidOrdersCount > 0 ? Number((periodRevenueAmount / periodPaidOrdersCount).toFixed(2)) : 0;
  const dashboardComparisons = {
    revenue: buildStatsMetricComparison(periodRevenueAmount, prevRevenueAmount),
    paidOrders: buildStatsMetricComparison(periodPaidOrdersCount, prevPaidPeriodOrders.length),
    visitors: buildStatsMetricComparison(periodVisitors, previousTraffic.uniqueVisitors),
    newUsers: buildStatsMetricComparison(periodNewUsers, prevNewUsersCount)
  };
  let lowStockCardsCount = 0;
  if (keyProducts.length > 0) {
    const stockRows = await db.select({ productId: cards.productId, count: sql`count(*)` }).from(cards).where(and(inArray(cards.productId, keyProducts.map((kp) => kp.id)), eq(cards.isUsed, false))).groupBy(cards.productId);
    const availableByProduct = new Map(stockRows.map((row) => [row.productId, Number(row.count || 0)]));
    lowStockCardsCount = keyProducts.filter((kp) => {
      var _a2;
      return ((_a2 = availableByProduct.get(kp.id)) != null ? _a2 : 0) <= 3;
    }).length;
  }
  let labels = [];
  let ordersSeries = [];
  let revenueSeries = [];
  let visitorsSeries = [];
  let pageViewsSeries = [];
  if (range === "7d" || range === "30d") {
    const dayCount = range === "7d" ? 7 : 30;
    const dayKeys = [];
    const isoDayKeys = [];
    for (let i = dayCount - 1; i >= 0; i--) {
      const d = shiftZonedDay(new Date(startOfDay.ms), -i, timezone);
      dayKeys.push(getDateKeyInTimezone(d, timezone));
      isoDayKeys.push(toZonedDateKey(d, timezone));
    }
    labels = dayKeys;
    ordersSeries = new Array(dayCount).fill(0);
    revenueSeries = new Array(dayCount).fill(0);
    for (const order of periodOrderRows) {
      const index = dayKeys.indexOf(getDateKeyInTimezone(order.createdAt, timezone));
      if (index !== -1) ordersSeries[index] = (ordersSeries[index] || 0) + 1;
    }
    for (const order of paidPeriodOrders) {
      const index = dayKeys.indexOf(getDateKeyInTimezone(order.paidAt, timezone));
      if (index === -1) continue;
      const amounts = resolveOrderCurrencyAmounts(order);
      if (amounts.accountingCurrency === baseCurrency) {
        revenueSeries[index] = Number(((revenueSeries[index] || 0) + amounts.accountingAmount).toFixed(2));
      }
    }
    visitorsSeries = isoDayKeys.map((key) => traffic.dailyVisitors.get(key) || 0);
    pageViewsSeries = isoDayKeys.map((key) => traffic.dailyPageViews.get(key) || 0);
  } else {
    labels = Array.from({ length: 24 }, (_, index) => `${String(index).padStart(2, "0")}:00`);
    ordersSeries = new Array(24).fill(0);
    revenueSeries = new Array(24).fill(0);
    for (const order of periodOrderRows) {
      const hour = Number(getHourInTimezone(order.createdAt, timezone));
      if (Number.isInteger(hour) && hour >= 0 && hour <= 23) ordersSeries[hour] = (ordersSeries[hour] || 0) + 1;
    }
    for (const order of paidPeriodOrders) {
      const hour = Number(getHourInTimezone(order.paidAt, timezone));
      if (!Number.isInteger(hour) || hour < 0 || hour > 23) continue;
      const amounts = resolveOrderCurrencyAmounts(order);
      if (amounts.accountingCurrency === baseCurrency) {
        revenueSeries[hour] = Number(((revenueSeries[hour] || 0) + amounts.accountingAmount).toFixed(2));
      }
    }
    visitorsSeries = Array.from({ length: 24 }, (_, hour) => traffic.hourlyVisitors[hour] || 0);
    pageViewsSeries = Array.from({ length: 24 }, (_, hour) => traffic.hourlyPageViews[hour] || 0);
    const currentHour = getCurrentHour(timezone);
    for (let hour = currentHour + 1; hour < 24; hour++) {
      ordersSeries[hour] = 0;
      revenueSeries[hour] = 0;
      visitorsSeries[hour] = 0;
      pageViewsSeries[hour] = 0;
    }
  }
  const { sourceTypeCounts, specificSourceCounts, countryCounts, deviceCounts } = traffic;
  const insightTotal = traffic.visitorDays;
  const toPct = (val, total) => total > 0 ? Number((val / total * 100).toFixed(1)) : 0;
  for (const st of ["direct", "search", "ai", "social", "referral", "campaign", "affiliate"]) {
    if (!sourceTypeCounts.has(st)) sourceTypeCounts.set(st, { count: 0, paidVisitors: 0 });
  }
  const trafficSources = [...sourceTypeCounts.entries()].map(([type, val]) => ({ type, count: val.count, paidVisitors: val.paidVisitors, percentage: toPct(val.count, insightTotal) })).sort((a, b) => b.count - a.count || a.type.localeCompare(b.type));
  const topSources = [...specificSourceCounts.entries()].sort((a, b) => b[1].count - a[1].count || a[0].localeCompare(b[0])).slice(0, 6).map(([, item]) => ({ ...item, percentage: toPct(item.count, insightTotal) }));
  const totalTrackedPageViews = traffic.totalTrackedPageViews || periodPageViews;
  const topPages = traffic.pages.map((page) => ({ path: page.path, views: page.views, visitors: page.visitors, percentage: toPct(page.views, totalTrackedPageViews) })).sort((a, b) => b.views - a.views || b.visitors - a.visitors || a.path.localeCompare(b.path)).slice(0, 6);
  const topCountries = [...countryCounts.entries()].map(([country, count]) => ({ country, count, percentage: toPct(count, insightTotal) })).sort((a, b) => b.count - a.count || a.country.localeCompare(b.country)).slice(0, 5);
  const devices = [...deviceCounts.entries()].map(([deviceType, count]) => ({ deviceType, count, percentage: toPct(count, insightTotal) })).sort((a, b) => b.count - a.count || a.deviceType.localeCompare(b.deviceType));
  const isCommerceActive = activeProductsCount > 0 || totalOrdersCount > 0 || activeSubsCount > 0;
  const telemetry = buildApayDashboardTelemetry({
    latencyMs: Date.now() - startedAtMs,
    isCommerceActive,
    activePaymentMethodsCount,
    activeEmailProvidersCount,
    errorLogs24h: errorLogs24hCount,
    paymentFailures24h: paymentFailures24hCount,
    failedEmails24h: failedEmails24hCount,
    pendingTopups,
    pendingFulfillments,
    recentErrorLogs,
    recentPaymentFailures,
    recentFailedEmails,
    creditFailedTopups
  });
  return {
    stats: {
      range,
      periodOrders: periodOrderRows.length,
      periodPaidOrders: periodPaidOrdersCount,
      periodPaidVisitors,
      periodRevenue: periodRevenueAmount,
      periodRevenueByCurrency,
      periodRefundCount,
      periodRefundedAmount,
      periodRefundedByCurrency,
      comparisons: dashboardComparisons,
      periodVisitors,
      periodVerifiedVisitors,
      periodUnverifiedVisitors,
      periodIps,
      periodPageViews,
      periodConversionRate,
      periodVerifiedConversionRate,
      periodAov,
      periodNewUsers,
      periodRegisterVisitors,
      periodLoginVisitors,
      periodAuthVisitors,
      periodExternalVisitors,
      todayOrders: periodOrderRows.length,
      todayPaidOrders: periodPaidOrdersCount,
      todayRevenue: periodRevenueAmount,
      todayRevenueByCurrency: periodRevenueByCurrency,
      todayVisitors: periodVisitors,
      todayVerifiedVisitors: periodVerifiedVisitors,
      todayUnverifiedVisitors: periodUnverifiedVisitors,
      todayIps: periodIps,
      todayPageViews: periodPageViews,
      todayConversionRate: periodConversionRate,
      todayVerifiedConversionRate: periodVerifiedConversionRate,
      todayAov: periodAov,
      totalOrders: totalOrdersCount,
      totalRevenue: getCurrencyTotal(totalRevenueByCurrency, baseCurrency),
      totalRevenueByCurrency,
      totalUsers: totalUsersCount,
      activeProducts: activeProductsCount,
      activeSubscriptions: activeSubsCount,
      activeNewsletterSubscribers: activeNewsletterCount,
      totalPromoInvites: promoInvitesCount,
      isCommerceActive,
      currency: baseCurrency
    },
    actionItems: {
      pendingFulfillments,
      lowStockCards: lowStockCardsCount,
      pendingTopups,
      pendingTickets,
      pendingComments: pendingCommentsCount,
      pendingPromoApplications: pendingPromoAppsCount,
      failedEmails24h: failedEmails24hCount,
      errorLogs24h: errorLogs24hCount,
      paymentFailures24h: paymentFailures24hCount
    },
    telemetry,
    categoryMix,
    periodCategoryMix,
    trafficInsights: {
      sources: trafficSources,
      topSources,
      topPages,
      topCountries,
      devices,
      recentVisitors: traffic.recentVisitors,
      livePulse: {
        active5mVisitors: liveActive5m.size,
        active15mVisitors: liveActive15m.size,
        active15mPageViews: liveActive15mPageViews
      },
      rollup: traffic.rollup
    },
    recentOrders: recentOrdersResult,
    chart: {
      labels,
      orders: ordersSeries,
      revenue: revenueSeries,
      visitors: visitorsSeries,
      pageViews: pageViewsSeries,
      currency: baseCurrency,
      range
    },
    timezone,
    generatedAt: now.toISOString()
  };
});

export { dashboard_get as default };
//# sourceMappingURL=dashboard.get.mjs.map
