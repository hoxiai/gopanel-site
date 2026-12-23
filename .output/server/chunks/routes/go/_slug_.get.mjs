import { d as defineEventHandler, bl as setHeader, f as getRouterParam, aK as normalizeShortLinkSlug, aL as isValidShortLinkSlug, e as createError, i3 as resolveShortLinkBySlug, i4 as resolveShortLinkEffectiveStatus, aM as validateShortLinkTargetUrl, i5 as getSafeRequestSearch, i6 as buildShortLinkDestinationUrl, aN as normalizeShortLinkRedirectCode, aO as normalizeShortLinkReferrerPolicy, i7 as recordShortLinkClick, fn as sendRedirect } from '../../nitro/nitro.mjs';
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

const _slug__get = defineEventHandler(async (event) => {
  setHeader(event, "Cache-Control", "no-store, no-cache, must-revalidate, private");
  setHeader(event, "X-Robots-Tag", "noindex, nofollow");
  const rawSlug = getRouterParam(event, "slug") || "";
  const slug = normalizeShortLinkSlug(rawSlug);
  if (!isValidShortLinkSlug(slug)) {
    throw createError({ statusCode: 404, statusMessage: "Short link not found" });
  }
  const link = await resolveShortLinkBySlug(slug);
  if (!link) {
    throw createError({ statusCode: 404, statusMessage: "Short link not found" });
  }
  const status = resolveShortLinkEffectiveStatus({
    isActive: Boolean(link.isActive),
    expiresAt: link.expiresAt
  });
  if (status === "inactive") {
    throw createError({ statusCode: 404, statusMessage: "Short link is inactive" });
  }
  if (status === "expired") {
    throw createError({ statusCode: 410, statusMessage: "Short link has expired" });
  }
  const targetCheck = validateShortLinkTargetUrl(link.targetUrl);
  if (!targetCheck.ok) {
    throw createError({ statusCode: 500, statusMessage: "Short link destination is invalid" });
  }
  const incomingSearch = getSafeRequestSearch(event);
  const destination = buildShortLinkDestinationUrl(targetCheck.url, incomingSearch, Boolean(link.passQuery));
  const redirectCode = normalizeShortLinkRedirectCode(link.redirectCode);
  const referrerPolicy = normalizeShortLinkReferrerPolicy(link.referrerPolicy);
  setHeader(event, "Referrer-Policy", referrerPolicy);
  if (event.method !== "HEAD") {
    await recordShortLinkClick(event, link, incomingSearch);
  }
  return sendRedirect(event, destination, redirectCode);
});

export { _slug__get as default };
//# sourceMappingURL=_slug_.get.mjs.map
