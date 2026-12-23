import { d as defineEventHandler, c as getRequestLocale, r as readBody, e as createError, H as getRequestURL, av as resolveEmailBrandContext, aw as makeTableWrapper, ax as brand, ay as makeHeader, az as escapeEmailHtml, aA as makeFooter, as as deliverEmail, I as sendEmail } from '../../../../nitro/nitro.mjs';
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

const test_post = defineEventHandler(async (event) => {
  const requestLocale = getRequestLocale(event);
  const body = await readBody(event);
  const { to, templateCode, locale, templates, emailLogo } = body;
  if (!to) {
    throw createError({ statusCode: 400, message: requestLocale === "zh" ? "\u6536\u4EF6\u90AE\u7BB1\u4E0D\u80FD\u4E3A\u7A7A" : "recipient email is required" });
  }
  const templateLocale = String(locale || requestLocale);
  const requestOrigin = (() => {
    try {
      return getRequestURL(event).origin;
    } catch {
      return "";
    }
  })();
  const brandContext = await resolveEmailBrandContext({
    locale: templateLocale,
    fallbackSiteUrl: requestOrigin,
    emailLogo: typeof emailLogo === "string" ? emailLogo : void 0
  });
  const effectiveSiteUrl = brandContext.siteUrl;
  const siteName = brandContext.siteName;
  if (!templateCode) {
    const isZh = templateLocale.toLowerCase().startsWith("zh");
    const subject = isZh ? `\u3010${siteName}\u3011\u6D4B\u8BD5\u90AE\u4EF6` : `[${siteName}] Test Email`;
    const timestamp = (/* @__PURE__ */ new Date()).toISOString();
    const rawHtml = makeTableWrapper(`
      ${makeHeader(isZh ? "\u90AE\u4EF6\u914D\u7F6E\u6D4B\u8BD5\u6210\u529F" : "Email Delivery Test")}
      <tr>
        <td style="padding:36px 36px 28px">
          <p style="margin:0 0 16px;font-size:16px;color:${brand.textPrimary};line-height:1.7">${isZh ? "\u8FD9\u662F\u4E00\u5C01\u6765\u81EA\u540E\u53F0\u7684\u6D4B\u8BD5\u90AE\u4EF6\u3002" : "This is a test email sent from your admin panel."}</p>
          <p style="margin:0 0 16px;font-size:15px;color:${brand.textSecondary};line-height:1.7">${isZh ? "\u6536\u5230\u8FD9\u5C01\u90AE\u4EF6\u8BF4\u660E\u53D1\u4FE1\u670D\u52A1\u5546\u914D\u7F6E\u6B63\u5E38\u5DE5\u4F5C\uFF0C\u60A8\u4E5F\u53EF\u4EE5\u76F4\u63A5\u6838\u5BF9\u4E0A\u65B9\u54C1\u724C\u6807\u8BC6\u5728\u5F53\u524D\u90AE\u7BB1\u5BA2\u6237\u7AEF\u7684\u663E\u793A\u6548\u679C\u3002" : "Receiving this message confirms that your email provider is working and lets you verify how your brand logo renders in this mail client."}</p>
          <p style="margin:0;color:${brand.textMuted};font-size:12px">${escapeEmailHtml(timestamp)}</p>
        </td>
      </tr>
      ${makeFooter("{{site_name}}")}
    `);
    const html = rawHtml.replaceAll("{{brand_mark}}", brandContext.brandMark).replaceAll("{{site_name}}", escapeEmailHtml(siteName)).replaceAll("{{site_url}}", escapeEmailHtml(effectiveSiteUrl));
    return await deliverEmail({
      to,
      subject,
      html,
      templateCode: "test"
    });
  }
  const previewBaseUrl = effectiveSiteUrl || "https://example.com";
  const result = await sendEmail({
    to,
    templateCode,
    locale: templateLocale,
    templates,
    emailLogo: typeof emailLogo === "string" ? emailLogo : void 0,
    variables: {
      nickname: "Test User",
      site_name: siteName,
      site_url: effectiveSiteUrl,
      verify_link: `${previewBaseUrl}/api/auth/verify-email?token=test`,
      payment_link: `${previewBaseUrl}/payment/TEST-001`,
      ticket_no: "TK-TEST-001",
      ticket_title: templateLocale.toLowerCase().startsWith("zh") ? "\u6D4B\u8BD5\u54A8\u8BE2\u4E3B\u9898" : "Sample Inquiry Subject",
      reply_content: templateLocale.toLowerCase().startsWith("zh") ? "\u8FD9\u662F\u4E00\u6761\u7528\u4E8E\u9884\u89C8\u5DE5\u5355\u90AE\u4EF6\u56DE\u590D\u6548\u679C\u7684\u793A\u4F8B\u5185\u5BB9\u3002" : "This is a sample reply previewing your inquiry email layout.",
      ticket_url: `${previewBaseUrl}/user/tickets`,
      order_id: "TEST-001",
      amount: "99.00",
      product_name: "Test Product",
      expire_date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
      plan_name: "Pro Plan"
    }
  });
  return result;
});

export { test_post as default };
//# sourceMappingURL=test.post.mjs.map
