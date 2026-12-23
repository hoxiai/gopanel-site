import { d as defineEventHandler, c as getRequestLocale, r as readBody, e as createError, eS as isFunnelFrictionAction, eT as isDropoffFeedbackAction, eU as isConversionGoalAction, eV as isTrackableVisitorPath, eW as isBotRequest, aR as resolveClientIp, aS as checkIpRateLimit, bm as getUserSession, eX as getCookie, eY as VISITOR_ID_PATTERN, eZ as verifyVisitorTicket, e_ as trackVisitorEvent, e$ as isBlockingFrictionAction, f0 as checkAndEmitFrictionSpikeAlert, dF as FUNNEL_FRICTION_EVENT, dG as DROPOFF_FEEDBACK_EVENT, f1 as CONVERSION_GOAL_EVENT, f2 as VISITOR_ID_COOKIE, f3 as VISITOR_SIG_COOKIE, e4 as getHeader, H as getRequestURL } from '../../../nitro/nitro.mjs';
import 'drizzle-orm';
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

const allowedEvents = /* @__PURE__ */ new Set([
  "page_view",
  "product_view",
  FUNNEL_FRICTION_EVENT,
  DROPOFF_FEEDBACK_EVENT,
  CONVERSION_GOAL_EVENT
]);
const isCrossOriginBeacon = (event) => {
  var _a;
  try {
    const origin = ((_a = getHeader(event, "origin")) == null ? void 0 : _a.trim()) || "";
    if (!origin) return false;
    const originHost = new URL(origin).host.toLowerCase();
    const requestHost = getRequestURL(event).host.toLowerCase();
    return Boolean(originHost && requestHost && originHost !== requestHost);
  } catch {
    return true;
  }
};
const track_post = defineEventHandler(async (event) => {
  var _a, _b, _c, _d, _e;
  const locale = getRequestLocale(event);
  const body = await readBody(event);
  if (!body || typeof body !== "object") {
    throw createError({ statusCode: 400, statusMessage: "Invalid analytics payload" });
  }
  const payload = Object.fromEntries(Object.entries(body));
  const eventName = typeof payload.eventName === "string" ? payload.eventName : "";
  const eventAction = typeof payload.eventAction === "string" ? payload.eventAction.trim() : null;
  const path = typeof payload.path === "string" ? payload.path : "";
  const isFrictionEvent = eventName === FUNNEL_FRICTION_EVENT;
  const isFeedbackEvent = eventName === DROPOFF_FEEDBACK_EVENT;
  const isGoalEvent = eventName === CONVERSION_GOAL_EVENT;
  const invalidAction = isFrictionEvent && !isFunnelFrictionAction(eventAction) || isFeedbackEvent && !isDropoffFeedbackAction(eventAction) || isGoalEvent && !isConversionGoalAction(eventAction);
  if (!allowedEvents.has(eventName) || !isTrackableVisitorPath(path) || invalidAction) {
    throw createError({
      statusCode: 400,
      statusMessage: locale === "zh" ? "\u65E0\u6548\u7684\u57CB\u70B9\u4E8B\u4EF6\u6216\u9875\u9762\u8DEF\u5F84" : "Invalid analytics event or page path"
    });
  }
  if (isBotRequest(event) || isCrossOriginBeacon(event)) {
    return { success: false };
  }
  const clientIp = resolveClientIp(event);
  if (clientIp && clientIp !== "unknown" && clientIp !== "127.0.0.1" && clientIp !== "::1") {
    const rate = checkIpRateLimit(`analytics:track:${clientIp}`, { max: 120, windowMs: 6e4 });
    if (!rate.ok) return { success: false };
  }
  const session = await getUserSession(event);
  const sessionUserId = session.user && "id" in session.user ? session.user.id : null;
  const cookieVisitorId = ((_a = getCookie(event, VISITOR_ID_COOKIE)) == null ? void 0 : _a.trim()) || "";
  const cookieVisitorSig = ((_b = getCookie(event, VISITOR_SIG_COOKIE)) == null ? void 0 : _b.trim()) || "";
  if (!sessionUserId) {
    if (!cookieVisitorId || !VISITOR_ID_PATTERN.test(cookieVisitorId)) {
      return { success: false };
    }
    if (cookieVisitorSig && !verifyVisitorTicket(cookieVisitorId, cookieVisitorSig)) {
      return { success: false };
    }
    if (process.env.APAY_REQUIRE_VISITOR_TICKET === "1" && !cookieVisitorSig) {
      return { success: false };
    }
  }
  const hasValidTicket = Boolean(
    cookieVisitorId && cookieVisitorSig && verifyVisitorTicket(cookieVisitorId, cookieVisitorSig)
  );
  const verified = Boolean(sessionUserId) || hasValidTicket && payload.verified === true;
  const isNavigationTrack = eventName === "page_view" || eventName === "product_view";
  const success = await trackVisitorEvent(event, {
    visitorId: cookieVisitorId && VISITOR_ID_PATTERN.test(cookieVisitorId) ? cookieVisitorId : void 0,
    eventName,
    eventAction: isNavigationTrack ? void 0 : eventAction,
    verified,
    hasValidTicket,
    productId: typeof payload.productId === "number" && Number.isSafeInteger(payload.productId) && payload.productId > 0 ? payload.productId : null,
    path,
    // Explicit null means no document referrer; the POST's Referer is the current page.
    referrer: typeof payload.referrer === "string" ? payload.referrer : null,
    userId: typeof sessionUserId === "number" ? sessionUserId : null
  }, {
    // 浏览事件攒批写入,见 server/utils/visitorAnalytics.ts。低频卡点/流失反馈即时落库,
    // 便于后台立即可见且降低离页前丢失概率;Cloudflare 环境保持逐条写入。
    deferred: isNavigationTrack && !(((_c = event.context) == null ? void 0 : _c.cloudflare) || ((_e = (_d = event.context) == null ? void 0 : _d._platform) == null ? void 0 : _e.cloudflare))
  });
  if (success && isFrictionEvent && isBlockingFrictionAction(eventAction)) {
    const alertTask = checkAndEmitFrictionSpikeAlert({ action: eventAction, path }).catch(() => {
    });
    if (typeof event.waitUntil === "function") {
      event.waitUntil(alertTask);
    }
  }
  return { success };
});

export { track_post as default };
//# sourceMappingURL=track.post.mjs.map
