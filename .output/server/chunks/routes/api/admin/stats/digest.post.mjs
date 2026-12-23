import { d as defineEventHandler, r as readBody, dC as saveStatsDigestRecipientEmail, dD as isValidDigestEmail, e as createError, c as getRequestLocale, T as getConfiguredTimezone, a6 as buildLocaleCurrencyQuote, W as getRequestHost, dE as dispatchStatsDigest } from '../../../../nitro/nitro.mjs';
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

const digest_post = defineEventHandler(async (event) => {
  const rawBody = await readBody(event).catch(() => null);
  const body = rawBody && typeof rawBody === "object" ? rawBody : {};
  if (body.action === "save_recipient") {
    const email = typeof body.recipientEmail === "string" ? body.recipientEmail.trim() : "";
    const saved = await saveStatsDigestRecipientEmail(email);
    return {
      success: true,
      ...saved
    };
  }
  const period = String(body.period || "daily").trim().toLowerCase() === "weekly" ? "weekly" : "daily";
  const recipientEmail = typeof body.recipientEmail === "string" && body.recipientEmail.trim() ? body.recipientEmail.trim() : null;
  if (recipientEmail && !isValidDigestEmail(recipientEmail)) {
    throw createError({ statusCode: 400, statusMessage: "Invalid email address" });
  }
  const locale = getRequestLocale(event);
  const [timezone, quote] = await Promise.all([
    getConfiguredTimezone(),
    buildLocaleCurrencyQuote(0)
  ]);
  const host = getRequestHost(event, { xForwardedHost: true });
  return dispatchStatsDigest({
    period,
    force: true,
    recipientEmail,
    timezone,
    baseCurrency: quote.baseCurrency,
    host,
    locale
  });
});

export { digest_post as default };
//# sourceMappingURL=digest.post.mjs.map
