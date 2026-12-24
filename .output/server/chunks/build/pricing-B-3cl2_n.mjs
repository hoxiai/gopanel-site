import { u as useI18n, $ as useLocalePath, bn as useSupportChat, az as useHead, aq as useFetch, n as _sfc_main$J, b8 as __nuxt_component_0$2, e as _sfc_main$E } from './server.mjs';
import { _ as __nuxt_component_3 } from './ProductPrice-eWiFuHLn.mjs';
import { defineComponent, computed, withAsyncContext, mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderClass } from 'vue/server-renderer';
import { u as useFaqPageJsonLd } from './useJsonLd-CxANjFRi.mjs';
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
import './useProductPricing-zZlkxtKu.mjs';
import './useCurrencyFormat-Gk700AhJ.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "pricing",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    const localePath = useLocalePath();
    const { open: openSupport } = useSupportChat();
    useHead(() => ({
      title: t("site.core.pricing.title"),
      meta: [
        {
          name: "description",
          content: t("site.core.pricing.subtitle")
        }
      ]
    }));
    useFaqPageJsonLd("core-pricing-faq", computed(() => [
      { question: t("site.core.pricing.q1"), answer: t("site.core.pricing.a1") },
      { question: t("site.core.pricing.q2"), answer: t("site.core.pricing.a2") }
    ]));
    const { data: plansData, pending } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      "/api/products",
      {
        query: { limit: 100 }
      },
      "$aX-Js4G2c7"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    const plans = computed(() => {
      var _a;
      if (!((_a = plansData.value) == null ? void 0 : _a.data)) return [];
      return plansData.value.data.filter((p) => {
        var _a2;
        return (_a2 = p.metaData) == null ? void 0 : _a2.is_pricing_plan;
      });
    });
    const getFeatures = (jsonStr) => {
      if (!jsonStr) return [];
      try {
        return JSON.parse(jsonStr);
      } catch {
        return [];
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UIcon = _sfc_main$J;
      const _component_Icon = __nuxt_component_0$2;
      const _component_ProductPrice = __nuxt_component_3;
      const _component_UButton = _sfc_main$E;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-[#09090b]" }, _attrs))}><div class="max-w-[1440px] mx-auto w-full"><div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 overflow-hidden"><div class="absolute inset-0 pointer-events-none"><div class="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] opacity-50"></div></div><div class="relative z-10 text-center mb-16"><h1 class="text-4xl md:text-5xl font-sans font-bold mb-4"><span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">${ssrInterpolate(_ctx.$t("site.core.pricing.title"))}</span></h1><p class="text-gray-400 text-lg max-w-2xl mx-auto mt-6">${ssrInterpolate(_ctx.$t("site.core.pricing.subtitle"))}</p></div></div><div class="max-w-[1200px] mx-auto px-6 pb-32 relative z-10">`);
      if (unref(pending)) {
        _push(`<div class="flex justify-center py-20">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:spinner-gap-bold",
          class: "w-10 h-10 animate-spin text-purple-500"
        }, null, _parent));
        _push(`</div>`);
      } else if (!unref(plans) || unref(plans).length === 0) {
        _push(`<div class="text-center py-20">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "ph:package-light",
          class: "w-16 h-16 text-gray-700 mx-auto mb-4"
        }, null, _parent));
        _push(`<h2 class="text-xl font-medium text-white mb-2">${ssrInterpolate(_ctx.$t("site.core.pricing.noPlans"))}</h2><p class="text-gray-400">${ssrInterpolate(_ctx.$t("site.core.pricing.noPlansDesc"))}</p></div>`);
      } else {
        _push(`<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"><!--[-->`);
        ssrRenderList(unref(plans), (plan, index) => {
          _push(`<div class="relative group h-full">`);
          if (index === 1) {
            _push(`<div class="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-500 rounded-3xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<div class="${ssrRenderClass([
            "bg-[#121214]/90 backdrop-blur-xl rounded-3xl p-8 relative flex flex-col h-full z-10 transition-transform duration-300",
            index === 1 ? "border border-gray-800/50 md:-translate-y-4" : "border border-gray-800 hover:border-gray-700"
          ])}">`);
          if (index === 1) {
            _push(`<div class="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold tracking-wider uppercase shadow-[0_0_15px_rgba(168,85,247,0.4)]">${ssrInterpolate(_ctx.$t("site.core.pricing.mostPopular"))}</div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<div class="mb-8"><h2 class="text-2xl font-bold text-white mb-4">${ssrInterpolate(plan.name)}</h2><div class="flex items-baseline gap-1 mb-4"><span class="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">`);
          _push(ssrRenderComponent(_component_ProductPrice, { product: plan }, null, _parent));
          _push(`</span><span class="text-gray-500 font-medium">${ssrInterpolate(_ctx.$t("site.core.pricing.forever"))}</span></div><p class="text-gray-400 text-sm min-h-[40px]">${ssrInterpolate(plan.description || _ctx.$t("site.core.pricing.defaultDesc"))}</p></div><div class="space-y-4 flex-grow mb-10"><!--[-->`);
          ssrRenderList(getFeatures(plan.featuresJson), (feature, i) => {
            _push(`<div class="flex items-start gap-3"><div class="mt-1 w-5 h-5 rounded-full bg-purple-500/10 flex items-center justify-center shrink-0">`);
            _push(ssrRenderComponent(_component_Icon, {
              name: "ph:check-bold",
              class: "w-3 h-3 text-purple-400"
            }, null, _parent));
            _push(`</div><span class="text-gray-300 text-sm">${ssrInterpolate(feature)}</span></div>`);
          });
          _push(`<!--]--></div>`);
          _push(ssrRenderComponent(_component_UButton, {
            color: index === 1 ? "primary" : "neutral",
            variant: index === 1 ? "solid" : "outline",
            size: "xl",
            block: "",
            class: ["font-bold tracking-wider uppercase text-sm mt-auto transition-all duration-300", index === 1 ? "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 border-none shadow-[0_0_20px_rgba(168,85,247,0.3)]" : "border-gray-700 hover:border-purple-500 hover:bg-purple-500/10 text-gray-300 hover:text-white"],
            to: unref(localePath)(`/products/${plan.slug || plan.id}`)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(_ctx.$t("site.core.pricing.getStarted"))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(_ctx.$t("site.core.pricing.getStarted")), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</div></div>`);
        });
        _push(`<!--]--></div>`);
      }
      _push(`<div class="mt-32 max-w-3xl mx-auto"><h2 class="text-3xl font-bold text-center text-white mb-12">${ssrInterpolate(_ctx.$t("site.core.pricing.faqTitle"))}</h2><div class="space-y-6"><div class="bg-[#121214] border border-gray-800 rounded-2xl p-6"><h3 class="text-lg font-bold text-white mb-2 flex items-center gap-2">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "ph:question-fill",
        class: "text-purple-500"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("site.core.pricing.q1"))}</h3><p class="text-gray-400 text-sm leading-relaxed ml-7">${ssrInterpolate(_ctx.$t("site.core.pricing.a1"))}</p></div><div class="bg-[#121214] border border-gray-800 rounded-2xl p-6"><h3 class="text-lg font-bold text-white mb-2 flex items-center gap-2">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "ph:question-fill",
        class: "text-purple-500"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("site.core.pricing.q2"))}</h3><p class="text-gray-400 text-sm leading-relaxed ml-7">${ssrInterpolate(_ctx.$t("site.core.pricing.a2"))}</p></div></div><div class="mt-10 bg-gradient-to-r from-purple-950/40 via-[#121214] to-blue-950/40 border border-purple-500/20 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4"><div class="text-center sm:text-left"><h3 class="text-base font-bold text-white">Need custom enterprise deployment or volume pricing?</h3><p class="text-xs text-gray-400 mt-1">Chat directly with our specialist for tailored plans and SLA support.</p></div>`);
      _push(ssrRenderComponent(_component_UButton, {
        color: "primary",
        variant: "soft",
        icon: "ph:chats-teardrop-bold",
        class: "shrink-0",
        onClick: ($event) => unref(openSupport)({ category: "cooperation", title: "Enterprise & Pricing Inquiry", context: { scene: "pricing_faq" } })
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Talk to Support `);
          } else {
            return [
              createTextVNode(" Talk to Support ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("core/pages/pricing.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=pricing-B-3cl2_n.mjs.map
