import { d as defineEventHandler, eP as getTopupRules, bv as getSiteLocaleConfig, bw as resolveRequestLocale, hC as filterSupportedTopupCurrencies } from '../../../nitro/nitro.mjs';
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

const options_get = defineEventHandler(async (event) => {
  const rules = await getTopupRules();
  if (!rules.enabled) {
    return {
      code: 0,
      data: {
        enabled: false,
        disabledReason: "disabled",
        accountingCurrency: rules.accountingCurrency,
        currencies: []
      }
    };
  }
  const localeConfig = await getSiteLocaleConfig();
  const requestLocale = resolveRequestLocale(event, void 0, localeConfig);
  const optionEntries = Object.entries(rules.options);
  const { hasActiveMethods, supportedCurrencies } = await filterSupportedTopupCurrencies(
    optionEntries.map(([currency]) => currency),
    { locale: requestLocale, localeConfig }
  );
  const currencies = optionEntries.filter(([currency]) => supportedCurrencies.has(currency)).map(([currency, option]) => ({
    currency,
    min: option.min,
    max: option.max,
    presets: option.presets,
    rate: option.rate
  }));
  return {
    code: 0,
    data: {
      enabled: currencies.length > 0,
      ...currencies.length === 0 ? { disabledReason: hasActiveMethods ? "currency_unsupported" : "no_active_payment_methods" } : {},
      accountingCurrency: rules.accountingCurrency,
      currencies
    }
  };
});

export { options_get as default };
//# sourceMappingURL=options.get.mjs.map
