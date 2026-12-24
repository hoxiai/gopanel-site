import { defineComponent, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
import { d as useSettings, u as useI18n, bi as useEffectiveTheme, bj as resolveSiteBrandName, bk as resolveSiteBrandDescription, bl as hasFixedThemeBrand, bm as useSeoMeta } from './server.mjs';
import { u as useLocalizedSettings } from './useLocalizedSettings-coAQHJG8.mjs';
import '../nitro/nitro.mjs';
import 'drizzle-orm';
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
import 'vue-router';
import 'tailwind-variants';
import '@iconify/vue';
import '@iconify/utils/lib/css/icon';
import 'perfect-debounce';
import '@floating-ui/vue';
import 'aria-hidden';
import '@tanstack/vue-table';
import '@tanstack/vue-virtual';
import '@vue/shared';
import 'framesync';
import 'popmotion';
import 'style-value-types';
import 'tailwindcss/colors';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/plugins';
import 'unhead/utils';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "about",
  __ssrInlineRender: true,
  setup(__props) {
    const { settings } = useSettings();
    const { getLocalizedSetting } = useLocalizedSettings();
    const { t, locale } = useI18n();
    const theme = useEffectiveTheme();
    const brand = computed(() => resolveSiteBrandName(settings.value, locale.value, theme.value));
    const description = computed(() => resolveSiteBrandDescription(settings.value, locale.value, theme.value));
    const pageTitle = computed(() => [t("site.core.about.title"), brand.value].filter(Boolean).join(" \xB7 "));
    const details = computed(() => {
      if (hasFixedThemeBrand(theme.value)) return [];
      return [
        { label: t("site.core.about.company"), value: getLocalizedSetting("company_name") },
        { label: t("site.core.about.location"), value: getLocalizedSetting("company_address") },
        { label: t("site.core.about.support"), value: getLocalizedSetting("support_email") },
        { label: t("site.core.about.phone"), value: getLocalizedSetting("company_phone") }
      ].filter((entry) => entry.value);
    });
    useSeoMeta({ title: pageTitle, description });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<main${ssrRenderAttrs(mergeProps({ class: "mx-auto max-w-4xl px-6 py-20" }, _attrs))}><h1 class="text-4xl font-bold tracking-tight">${ssrInterpolate(unref(pageTitle))}</h1>`);
      if (unref(description)) {
        _push(`<p class="mt-6 text-lg leading-relaxed">${ssrInterpolate(unref(description))}</p>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(details).length) {
        _push(`<dl class="mt-12 grid gap-6 border-t border-gray-200 pt-8 sm:grid-cols-2 dark:border-gray-800"><!--[-->`);
        ssrRenderList(unref(details), (detail) => {
          _push(`<div><dt class="text-sm text-gray-500">${ssrInterpolate(detail.label)}</dt><dd class="mt-1 font-medium">${ssrInterpolate(detail.value)}</dd></div>`);
        });
        _push(`<!--]--></dl>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</main>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("core/pages/about.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=about-D843w5sq.mjs.map
