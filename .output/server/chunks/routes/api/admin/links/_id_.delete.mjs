import { d as defineEventHandler, aD as flushShortLinkWrites, c as getRequestLocale, f as getRouterParam, e as createError, b as db, aE as shortLinks, aF as invalidateShortLinkCache, s as setAuditMeta } from '../../../../nitro/nitro.mjs';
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

const _id__delete = defineEventHandler(async (event) => {
  await flushShortLinkWrites();
  const locale = getRequestLocale(event);
  const id = Number.parseInt(String(getRouterParam(event, "id") || ""), 10);
  if (!Number.isFinite(id) || id <= 0) {
    throw createError({
      statusCode: 400,
      statusMessage: locale === "zh" ? "\u65E0\u6548\u7684\u77ED\u94FE ID" : "Invalid short link ID"
    });
  }
  const existingRows = await db.select({ id: shortLinks.id, slug: shortLinks.slug, targetUrl: shortLinks.targetUrl }).from(shortLinks).where(eq(shortLinks.id, id)).limit(1);
  const existing = existingRows[0];
  if (!existing) {
    throw createError({
      statusCode: 404,
      statusMessage: locale === "zh" ? "\u77ED\u94FE\u4E0D\u5B58\u5728" : "Short link not found"
    });
  }
  await db.delete(shortLinks).where(eq(shortLinks.id, id));
  invalidateShortLinkCache(existing.slug);
  setAuditMeta(event, {
    action: "delete",
    resource: "links",
    resourceId: id,
    summary: `Deleted short link /go/${existing.slug} (${existing.targetUrl})`
  });
  return { success: true };
});

export { _id__delete as default };
//# sourceMappingURL=_id_.delete.mjs.map
