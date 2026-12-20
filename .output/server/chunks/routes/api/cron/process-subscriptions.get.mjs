import { d as defineEventHandler, c as getRequestLocale, f8 as useRuntimeConfig, dR as getHeader, eZ as logger, e as createError, fJ as metadataRoot, X as subscriptions, fK as orderMetaPathText, b as db, fL as commitSubscriptionWrites, aZ as orderMetaPathUpdate, Q as orders, a8 as ORDER_STATUS, a7 as ORDER_PAY_STATUS, dM as syncWalletTierFromRemaining, b9 as emitEvent, bm as orderMetaPathRemove, aY as getAffectedRows } from '../../../nitro/nitro.mjs';
import { or, eq, and, lte, exists } from 'drizzle-orm';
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

const EXPIRY_LEASE_MS = 5 * 6e4;
const processSubscriptions_get = defineEventHandler(async (event) => {
  const locale = getRequestLocale(event);
  const config = useRuntimeConfig();
  const authHeader = getHeader(event, "Authorization");
  const cronSecret = String(config.cronSecret || process.env.CRON_SECRET || "").trim();
  if ((!cronSecret || authHeader !== `Bearer ${cronSecret}`)) {
    await logger.warn("[Cron] Unauthorized attempt to trigger subscriptions cron");
    throw createError({ statusCode: 401, message: locale === "zh" ? "\u672A\u6388\u6743" : "Unauthorized" });
  }
  await logger.info("[Cron] Starting to process subscriptions...");
  const now = /* @__PURE__ */ new Date();
  let expiredCount = 0;
  let errorCount = 0;
  try {
    const root = metadataRoot(subscriptions.metaData);
    const available = or(eq(subscriptions.status, "active"), and(
      eq(subscriptions.status, "expired"),
      lte(orderMetaPathText(["apayExpiry", "until"], root), now.toISOString())
    ));
    const dueSubscriptions = await db.select({
      id: subscriptions.id,
      userId: subscriptions.userId,
      productId: subscriptions.productId,
      cancelAtPeriodEnd: subscriptions.cancelAtPeriodEnd,
      currentPeriodEnd: subscriptions.currentPeriodEnd
    }).from(subscriptions).where(and(available, lte(subscriptions.currentPeriodEnd, now)));
    for (const sub of dueSubscriptions) {
      const token = crypto.randomUUID();
      const samePeriod = and(eq(subscriptions.id, sub.id), eq(subscriptions.currentPeriodEnd, sub.currentPeriodEnd));
      const owned = and(
        samePeriod,
        eq(subscriptions.status, "expired"),
        eq(orderMetaPathText(["apayExpiry", "token"], root), token)
      );
      const ownerQuery = db.select({ id: subscriptions.id }).from(subscriptions).where(owned);
      const ownsClaim = exists(ownerQuery);
      let claimed = false;
      try {
        const until = new Date(Date.now() + EXPIRY_LEASE_MS).toISOString();
        claimed = await commitSubscriptionWrites(
          (writer) => writer.update(subscriptions).set({
            status: "expired",
            updatedAt: now,
            metaData: orderMetaPathUpdate(["apayExpiry"], { token, until }, root)
          }).where(and(samePeriod, available, lte(subscriptions.currentPeriodEnd, now))),
          (writer, guard) => [writer.update(orders).set({ status: ORDER_STATUS.EXPIRED }).where(and(
            eq(orders.subscriptionId, sub.id),
            eq(orders.status, ORDER_STATUS.ACTIVE),
            eq(orders.payStatus, ORDER_PAY_STATUS.PAID),
            guard
          ))],
          ownsClaim
        );
        if (!claimed) continue;
        if (sub.userId) {
          await syncWalletTierFromRemaining(Number(sub.userId), /* @__PURE__ */ new Date(), ownsClaim);
          if (!(await ownerQuery).length) continue;
          await emitEvent("subscription.revoked", {
            id: sub.id,
            eventId: `subscription-expired:${sub.id}:${sub.currentPeriodEnd.getTime()}`,
            expiredPeriodEnd: sub.currentPeriodEnd.toISOString(),
            userId: Number(sub.userId),
            productId: Number(sub.productId || 0) || 0,
            subscriptionId: sub.id,
            reason: sub.cancelAtPeriodEnd ? "subscription_expired_period_ended" : "subscription_expired_unpaid"
          }, { waitForAsync: true });
        }
        const completed = await db.update(subscriptions).set({
          metaData: orderMetaPathRemove(["apayExpiry"], root)
        }).where(owned);
        if (!getAffectedRows(completed)) continue;
        await logger.info(`[Cron] Subscription ${sub.id} expired.`);
        expiredCount++;
      } catch (err) {
        errorCount++;
        if (claimed) {
          await db.update(subscriptions).set({
            metaData: orderMetaPathUpdate(["apayExpiry", "until"], now.toISOString(), root)
          }).where(owned).catch((error) => console.error("[Cron] Expiry lease release failed", error));
        }
        await logger.error(`[Cron] Error processing subscription ${sub.id}`, { source: "cron", details: { error: err instanceof Error ? err.message : String(err) } });
      }
    }
    await logger.info("[Cron] Subscriptions processing completed", {
      source: "cron",
      details: {
        processed: dueSubscriptions.length,
        expired: expiredCount,
        errors: errorCount
      }
    });
    return {
      code: 0,
      message: locale === "zh" ? "\u6210\u529F" : "Success",
      data: {
        processed: dueSubscriptions.length,
        expired: expiredCount,
        errors: errorCount,
        timestamp: now.toISOString()
      }
    };
  } catch (error) {
    await logger.error("[Cron] Fatal error in process-subscriptions", { source: "cron", details: { error: error.message } });
    throw createError({ statusCode: 500, message: locale === "zh" ? "\u670D\u52A1\u5668\u5185\u90E8\u9519\u8BEF" : "Internal Server Error" });
  }
});

export { processSubscriptions_get as default };
//# sourceMappingURL=process-subscriptions.get.mjs.map
