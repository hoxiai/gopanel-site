import { d as useSettings, u as useI18n, bm as useSeoMeta, aj as __nuxt_component_3$2 } from './server.mjs';
import { defineComponent, computed, mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderAttr, ssrRenderList, ssrRenderComponent } from 'vue/server-renderer';
import { u as useLocaleRouter } from './useLocaleRouter-UBdtSMsn.mjs';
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
  __name: "privacy",
  __ssrInlineRender: true,
  setup(__props) {
    const { getSetting } = useSettings();
    const { localePath } = useLocaleRouter();
    const { t } = useI18n();
    const legalEntity = computed(() => getSetting("legal_entity") || getSetting("site_name") || "GoPanel");
    const contactEmail = computed(() => String(getSetting("contact_email") || "gopanel@fastixltd.com").trim());
    const effectiveDate = computed(() => getSetting("license_effective_date") || "2026-04-01");
    useSeoMeta({
      title: () => t("panel.legal.privacy.metaTitle"),
      description: () => t("panel.legal.privacy.metaDesc")
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_3$2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-white selection:bg-blue-100 selection:text-blue-900" }, _attrs))}><section class="max-w-4xl mx-auto px-4 sm:px-6 py-10 lg:py-12"><div class="mb-4 inline-flex items-center rounded-full px-3 py-1 text-xs font-medium text-slate-600 bg-slate-50 border border-slate-200/90">${ssrInterpolate(_ctx.$t("panel.legal.privacy.badge"))}</div><h1 class="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-3">${ssrInterpolate(_ctx.$t("panel.legal.privacy.title"))}</h1><p class="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">${ssrInterpolate(_ctx.$t("panel.legal.privacy.subtitle"))}</p><div class="flex flex-wrap items-center gap-4 text-xs text-slate-500 pb-6 border-b border-slate-200/80"><span>${ssrInterpolate(_ctx.$t("panel.legal.effectiveDate", { date: unref(effectiveDate) }))}</span><span>${ssrInterpolate(_ctx.$t("panel.legal.operatorLabel"))}: ${ssrInterpolate(unref(legalEntity))}</span>`);
      if (unref(contactEmail)) {
        _push(`<span>${ssrInterpolate(_ctx.$t("panel.legal.contactLabel"))}: <a${ssrRenderAttr("href", `mailto:${unref(contactEmail)}`)} class="text-blue-600 hover:underline">${ssrInterpolate(unref(contactEmail))}</a></span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="mt-10 space-y-8"><!--[-->`);
      ssrRenderList(6, (n) => {
        _push(`<section class="rounded-2xl border border-gray-100 bg-gray-50/70 p-6 sm:p-8"><h2 class="text-lg font-bold text-gray-900 mb-3">${ssrInterpolate(_ctx.$t(`panel.legal.privacy.s${n}Title`))}</h2><p class="text-sm text-gray-600 leading-7 whitespace-pre-line">${ssrInterpolate(_ctx.$t(`panel.legal.privacy.s${n}Body`))}</p></section>`);
      });
      _push(`<!--]--></div><div class="mt-10 pt-6 border-t border-gray-100 flex flex-wrap gap-4 text-sm">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/terms"),
        class: "text-blue-600 hover:underline font-medium"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("panel.footer.terms"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("panel.footer.terms")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/refund"),
        class: "text-blue-600 hover:underline font-medium"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("panel.footer.refund"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("panel.footer.refund")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/licenses"),
        class: "text-blue-600 hover:underline font-medium"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("panel.footer.proLicense"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("panel.footer.proLicense")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/panel/pages/privacy.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=privacy-CmPazqbw.mjs.map
