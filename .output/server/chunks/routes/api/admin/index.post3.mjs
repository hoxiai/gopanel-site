import { d as defineEventHandler, c as getRequestLocale, r as readBody, aM as validateShortLinkTargetUrl, e as createError, aK as normalizeShortLinkSlug, aL as isValidShortLinkSlug, b as db, aE as shortLinks, aQ as generateRandomShortLinkSlug, T as getConfiguredTimezone, aP as parseDateTimeInTimezone, aN as normalizeShortLinkRedirectCode, aO as normalizeShortLinkReferrerPolicy, aF as invalidateShortLinkCache, s as setAuditMeta, aJ as serializeShortLink } from '../../../nitro/nitro.mjs';
import { eq } from 'drizzle-orm';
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

const index_post = defineEventHandler(async (event) => {
  var _a, _b, _c, _d, _e;
  const locale = getRequestLocale(event);
  const body = await readBody(event) || {};
  const targetCheck = validateShortLinkTargetUrl(body.targetUrl);
  if (!targetCheck.ok) {
    throw createError({
      statusCode: 400,
      statusMessage: locale === "zh" ? "\u76EE\u6807\u7F51\u5740\u65E0\u6548\uFF0C\u4EC5\u652F\u6301 http:// \u6216 https:// \u5408\u6CD5\u94FE\u63A5" : targetCheck.error
    });
  }
  const rawSlug = String((_a = body.slug) != null ? _a : "").trim();
  let slug = "";
  if (rawSlug) {
    slug = normalizeShortLinkSlug(rawSlug);
    if (!isValidShortLinkSlug(slug)) {
      throw createError({
        statusCode: 400,
        statusMessage: locale === "zh" ? "\u81EA\u5B9A\u4E49\u6807\u8BC6\u4EC5\u652F\u6301 2-64 \u4F4D\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u8FDE\u5B57\u7B26(-)\u548C\u4E0B\u5212\u7EBF(_)\uFF0C\u4E14\u987B\u4EE5\u5B57\u6BCD\u6216\u6570\u5B57\u5F00\u5934" : "Slug must be 2-64 chars (a-z, 0-9, -, _), starting with a letter or digit"
      });
    }
    const existing = await db.select({ id: shortLinks.id }).from(shortLinks).where(eq(shortLinks.slug, slug)).limit(1);
    if (existing.length > 0) {
      throw createError({
        statusCode: 409,
        statusMessage: locale === "zh" ? `\u77ED\u94FE\u6807\u8BC6 "/go/${slug}" \u5DF2\u5B58\u5728\uFF0C\u8BF7\u6362\u4E00\u4E2A` : `Short link "/go/${slug}" already exists`
      });
    }
  } else {
    for (let attempt = 0; attempt < 10; attempt++) {
      const candidate = generateRandomShortLinkSlug(6);
      const existing = await db.select({ id: shortLinks.id }).from(shortLinks).where(eq(shortLinks.slug, candidate)).limit(1);
      if (existing.length === 0) {
        slug = candidate;
        break;
      }
    }
    if (!slug) {
      throw createError({
        statusCode: 500,
        statusMessage: locale === "zh" ? "\u751F\u6210\u968F\u673A\u6807\u8BC6\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u6216\u624B\u52A8\u8F93\u5165" : "Failed to generate unique slug"
      });
    }
  }
  const timezone = await getConfiguredTimezone();
  let expiresAt = null;
  if (body.expiresAt !== void 0 && body.expiresAt !== null && String(body.expiresAt).trim() !== "") {
    expiresAt = parseDateTimeInTimezone(body.expiresAt, timezone);
    if (!expiresAt) {
      throw createError({
        statusCode: 400,
        statusMessage: locale === "zh" ? "\u8FC7\u671F\u65F6\u95F4\u683C\u5F0F\u65E0\u6548" : "Invalid expiration datetime"
      });
    }
  }
  const title = String((_b = body.title) != null ? _b : "").trim().slice(0, 191);
  const groupName = String((_c = body.groupName) != null ? _c : "").trim().slice(0, 64);
  const description = String((_d = body.description) != null ? _d : "").trim().slice(0, 1e3) || null;
  const redirectCode = normalizeShortLinkRedirectCode(body.redirectCode);
  const passQuery = Boolean(body.passQuery);
  const referrerPolicy = normalizeShortLinkReferrerPolicy(body.referrerPolicy);
  const isActive = body.isActive === void 0 ? true : Boolean(body.isActive);
  const admin = (_e = event.context) == null ? void 0 : _e.admin;
  const now = /* @__PURE__ */ new Date();
  await db.insert(shortLinks).values({
    slug,
    title,
    targetUrl: targetCheck.url,
    groupName,
    description,
    redirectCode,
    passQuery,
    referrerPolicy,
    isActive,
    expiresAt,
    createdByAdminId: typeof (admin == null ? void 0 : admin.id) === "number" ? admin.id : null,
    createdAt: now,
    updatedAt: now
  });
  const createdRows = await db.select().from(shortLinks).where(eq(shortLinks.slug, slug)).limit(1);
  const created = createdRows[0];
  if (!created) {
    throw createError({ statusCode: 500, statusMessage: "Failed to load created short link" });
  }
  invalidateShortLinkCache(slug);
  setAuditMeta(event, {
    action: "create",
    resource: "links",
    resourceId: created.id,
    summary: `Created short link /go/${slug} -> ${targetCheck.url}`
  });
  return {
    success: true,
    link: serializeShortLink(created, now)
  };
});

export { index_post as default };
//# sourceMappingURL=index.post3.mjs.map
