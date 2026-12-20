import { d as defineEventHandler, ay as flushShortLinkWrites, c as getRequestLocale, r as readBody, e as createError, b as db, az as shortLinks, aC as shortLinkClicks, aA as invalidateShortLinkCache, s as setAuditMeta } from '../../../../nitro/nitro.mjs';
import { eq, lt } from 'drizzle-orm';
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

const cleanup_post = defineEventHandler(async (event) => {
  var _a;
  await flushShortLinkWrites();
  const locale = getRequestLocale(event);
  const body = await readBody(event) || {};
  if (body.linkId !== void 0 && body.linkId !== null && String(body.linkId).trim() !== "") {
    const linkId = Number.parseInt(String(body.linkId), 10);
    if (!Number.isFinite(linkId) || linkId <= 0) {
      throw createError({
        statusCode: 400,
        statusMessage: locale === "zh" ? "\u65E0\u6548\u7684\u94FE\u63A5 ID" : "Invalid link ID"
      });
    }
    const existing = await db.select({ id: shortLinks.id, slug: shortLinks.slug }).from(shortLinks).where(eq(shortLinks.id, linkId)).limit(1);
    if (!existing[0]) {
      throw createError({
        statusCode: 404,
        statusMessage: locale === "zh" ? "\u77ED\u94FE\u4E0D\u5B58\u5728" : "Short link not found"
      });
    }
    await db.delete(shortLinkClicks).where(eq(shortLinkClicks.linkId, linkId));
    if (body.resetCounters === true) {
      await db.update(shortLinks).set({ totalClicks: 0, validClicks: 0, lastClickedAt: null, updatedAt: /* @__PURE__ */ new Date() }).where(eq(shortLinks.id, linkId));
      invalidateShortLinkCache(existing[0].slug);
    }
    setAuditMeta(event, {
      action: "cleanup",
      resource: "links",
      resourceId: linkId,
      summary: `Cleared click logs for /go/${existing[0].slug}${body.resetCounters === true ? " (reset counters)" : ""}`
    });
    return { success: true };
  }
  const retentionDays = Number.parseInt(String((_a = body.retentionDays) != null ? _a : "90"), 10);
  if (!Number.isFinite(retentionDays) || retentionDays < 7 || retentionDays > 3650) {
    throw createError({
      statusCode: 400,
      statusMessage: locale === "zh" ? "\u4FDD\u7559\u5929\u6570\u5FC5\u987B\u5728 7 \u5230 3650 \u4E4B\u95F4" : "retentionDays must be between 7 and 3650"
    });
  }
  const cutoff = new Date(Date.now() - retentionDays * 864e5);
  await db.delete(shortLinkClicks).where(lt(shortLinkClicks.createdAt, cutoff));
  setAuditMeta(event, {
    action: "cleanup",
    resource: "links",
    summary: `Cleaned short link click logs older than ${retentionDays} days (before ${cutoff.toISOString()})`
  });
  return {
    success: true,
    cutoff: cutoff.toISOString(),
    retentionDays
  };
});

export { cleanup_post as default };
//# sourceMappingURL=cleanup.post.mjs.map
