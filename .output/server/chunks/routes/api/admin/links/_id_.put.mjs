import { d as defineEventHandler, c as getRequestLocale, f as getRouterParam, e as createError, b as db, az as shortLinks, r as readBody, aF as normalizeShortLinkSlug, aG as isValidShortLinkSlug, aH as validateShortLinkTargetUrl, aI as normalizeShortLinkRedirectCode, aJ as normalizeShortLinkReferrerPolicy, T as getConfiguredTimezone, aK as parseDateTimeInTimezone, aA as invalidateShortLinkCache, s as setAuditMeta, aE as serializeShortLink } from '../../../../nitro/nitro.mjs';
import { eq, and, ne } from 'drizzle-orm';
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

const _id__put = defineEventHandler(async (event) => {
  var _a, _b, _c;
  const locale = getRequestLocale(event);
  const id = Number.parseInt(String(getRouterParam(event, "id") || ""), 10);
  if (!Number.isFinite(id) || id <= 0) {
    throw createError({
      statusCode: 400,
      statusMessage: locale === "zh" ? "\u65E0\u6548\u7684\u77ED\u94FE ID" : "Invalid short link ID"
    });
  }
  const existingRows = await db.select().from(shortLinks).where(eq(shortLinks.id, id)).limit(1);
  const existing = existingRows[0];
  if (!existing) {
    throw createError({
      statusCode: 404,
      statusMessage: locale === "zh" ? "\u77ED\u94FE\u4E0D\u5B58\u5728" : "Short link not found"
    });
  }
  const body = await readBody(event) || {};
  const updates = {
    updatedAt: /* @__PURE__ */ new Date()
  };
  let nextSlug = existing.slug;
  if (body.slug !== void 0) {
    nextSlug = normalizeShortLinkSlug(body.slug);
    if (!isValidShortLinkSlug(nextSlug)) {
      throw createError({
        statusCode: 400,
        statusMessage: locale === "zh" ? "\u81EA\u5B9A\u4E49\u6807\u8BC6\u4EC5\u652F\u6301 2-64 \u4F4D\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u8FDE\u5B57\u7B26(-)\u548C\u4E0B\u5212\u7EBF(_)\uFF0C\u4E14\u987B\u4EE5\u5B57\u6BCD\u6216\u6570\u5B57\u5F00\u5934" : "Slug must be 2-64 chars (a-z, 0-9, -, _), starting with a letter or digit"
      });
    }
    if (nextSlug !== existing.slug) {
      const conflict = await db.select({ id: shortLinks.id }).from(shortLinks).where(and(eq(shortLinks.slug, nextSlug), ne(shortLinks.id, id))).limit(1);
      if (conflict.length > 0) {
        throw createError({
          statusCode: 409,
          statusMessage: locale === "zh" ? `\u77ED\u94FE\u6807\u8BC6 "/go/${nextSlug}" \u5DF2\u5B58\u5728\uFF0C\u8BF7\u6362\u4E00\u4E2A` : `Short link "/go/${nextSlug}" already exists`
        });
      }
      updates.slug = nextSlug;
    }
  }
  if (body.targetUrl !== void 0) {
    const targetCheck = validateShortLinkTargetUrl(body.targetUrl);
    if (!targetCheck.ok) {
      throw createError({
        statusCode: 400,
        statusMessage: locale === "zh" ? "\u76EE\u6807\u7F51\u5740\u65E0\u6548\uFF0C\u4EC5\u652F\u6301 http:// \u6216 https:// \u5408\u6CD5\u94FE\u63A5" : targetCheck.error
      });
    }
    updates.targetUrl = targetCheck.url;
  }
  if (body.title !== void 0) {
    updates.title = String((_a = body.title) != null ? _a : "").trim().slice(0, 191);
  }
  if (body.groupName !== void 0) {
    updates.groupName = String((_b = body.groupName) != null ? _b : "").trim().slice(0, 64);
  }
  if (body.description !== void 0) {
    updates.description = String((_c = body.description) != null ? _c : "").trim().slice(0, 1e3) || null;
  }
  if (body.redirectCode !== void 0) {
    updates.redirectCode = normalizeShortLinkRedirectCode(body.redirectCode);
  }
  if (body.passQuery !== void 0) {
    updates.passQuery = Boolean(body.passQuery);
  }
  if (body.referrerPolicy !== void 0) {
    updates.referrerPolicy = normalizeShortLinkReferrerPolicy(body.referrerPolicy);
  }
  if (body.isActive !== void 0) {
    updates.isActive = Boolean(body.isActive);
  }
  if (body.expiresAt !== void 0) {
    if (body.expiresAt === null || String(body.expiresAt).trim() === "") {
      updates.expiresAt = null;
    } else {
      const timezone = await getConfiguredTimezone();
      const parsed = parseDateTimeInTimezone(body.expiresAt, timezone);
      if (!parsed) {
        throw createError({
          statusCode: 400,
          statusMessage: locale === "zh" ? "\u8FC7\u671F\u65F6\u95F4\u683C\u5F0F\u65E0\u6548" : "Invalid expiration datetime"
        });
      }
      updates.expiresAt = parsed;
    }
  }
  await db.update(shortLinks).set(updates).where(eq(shortLinks.id, id));
  invalidateShortLinkCache(existing.slug);
  if (nextSlug !== existing.slug) {
    invalidateShortLinkCache(nextSlug);
  }
  const updatedRows = await db.select().from(shortLinks).where(eq(shortLinks.id, id)).limit(1);
  const updated = updatedRows[0];
  if (!updated) {
    throw createError({ statusCode: 404, statusMessage: "Short link not found after update" });
  }
  setAuditMeta(event, {
    action: "update",
    resource: "links",
    resourceId: id,
    summary: `Updated short link /go/${updated.slug}`
  });
  return {
    success: true,
    link: serializeShortLink(updated)
  };
});

export { _id__put as default };
//# sourceMappingURL=_id_.put.mjs.map
