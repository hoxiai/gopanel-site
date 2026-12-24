import { av as useRoute, aq as useFetch, bm as useSeoMeta, ba as useRequestEvent, aB as setResponseStatus, az as useHead, aM as __nuxt_component_0, aj as __nuxt_component_3$2, n as _sfc_main$J, _ as _sfc_main$z, e as _sfc_main$E } from './server.mjs';
import { _ as __nuxt_component_3 } from './ProductPrice-eWiFuHLn.mjs';
import { _ as __nuxt_component_5 } from './PaymentModal-D-LVCt9_.mjs';
import { defineComponent, ref, computed, withAsyncContext, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrIncludeBooleanAttr, ssrLooseContain } from 'vue/server-renderer';
import { u as useLocalizedProduct } from './useLocalizedProduct-u9BYFs_G.mjs';
import { u as useLocaleRouter } from './useLocaleRouter-UBdtSMsn.mjs';
import { u as useProductPricing } from './useProductPricing-zZlkxtKu.mjs';
import { u as usePageResourceState } from './usePageResourceState-D-JSWunS.mjs';
import { a as useProductJsonLd } from './useJsonLd-CxANjFRi.mjs';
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
import './useCurrencyFormat-Gk700AhJ.mjs';
import './PaymentWorkspace-ULzyszQt.mjs';
import './qrcodeSvg-BjzdfNLt.mjs';
import './_plugin-vue_export-helper-1tPrXgE0.mjs';
import './usePageFailureLog-CCJ-2hvv.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[slug]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { productAmount } = useProductPricing();
    const route = useRoute();
    const { localePath } = useLocaleRouter();
    const { getLocalizedProduct } = useLocalizedProduct();
    const agreedCheckoutTerms = ref(false);
    const slug = computed(() => {
      const slugParam = route.params.slug;
      return Array.isArray(slugParam) ? String(slugParam.filter(Boolean).at(-1) || "") : String(slugParam || "");
    });
    const productFetch = useFetch(
      computed(() => `/api/products/${encodeURIComponent(slug.value)}`),
      "$Ato-NJksPI"
      /* nuxt-injected */
    );
    const { data, status, error, refresh } = productFetch;
    const { pending, requestFailed } = usePageResourceState(data, status, error);
    const product = computed(() => getLocalizedProduct(data.value));
    useProductJsonLd("panel-product", product);
    const getProductIcon = (type) => {
      switch (type) {
        case "subscription":
          return "ph:infinity-duotone";
        case "key":
          return "ph:key-duotone";
        case "service":
          return "ph:headset-duotone";
        default:
          return "ph:cube-duotone";
      }
    };
    const getProductBadgeColor = (type) => {
      switch (type) {
        case "subscription":
          return "primary";
        case "key":
          return "warning";
        default:
          return "info";
      }
    };
    useSeoMeta({
      title: () => {
        var _a;
        return ((_a = product.value) == null ? void 0 : _a.name) ? `${product.value.name} - GoPanel` : "GoPanel";
      },
      description: () => {
        var _a;
        return String(((_a = product.value) == null ? void 0 : _a.description) || "");
      }
    });
    [__temp, __restore] = withAsyncContext(() => productFetch), await __temp, __restore();
    const productNotFound = computed(() => !pending.value && !requestFailed.value && !product.value);
    if (productNotFound.value) {
      const reqEvent = useRequestEvent();
      if (reqEvent) setResponseStatus(reqEvent, 404);
    }
    useHead(() => productNotFound.value ? { meta: [{ name: "robots", content: "noindex,follow" }] } : {});
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c;
      const _component_PageRequestError = __nuxt_component_0;
      const _component_NuxtLink = __nuxt_component_3$2;
      const _component_UIcon = _sfc_main$J;
      const _component_UBadge = _sfc_main$z;
      const _component_ProductPrice = __nuxt_component_3;
      const _component_PaymentModal = __nuxt_component_5;
      const _component_UButton = _sfc_main$E;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-slate-50/40 py-10 relative" }, _attrs))}><div class="max-w-6xl mx-auto px-4 sm:px-6">`);
      if (unref(pending)) {
        _push(`<div class="animate-pulse flex flex-col lg:flex-row gap-8"><div class="lg:col-span-2 flex-1 space-y-6"><div class="h-8 w-32 bg-slate-200 rounded-lg"></div><div class="h-64 bg-white rounded-2xl border border-slate-200/80"></div><div class="h-48 bg-white rounded-2xl border border-slate-200/80"></div></div><div class="lg:col-span-1 w-full lg:w-96 shrink-0 h-96 bg-white rounded-2xl border border-slate-200/80"></div></div>`);
      } else if (unref(requestFailed)) {
        _push(ssrRenderComponent(_component_PageRequestError, { retry: unref(refresh) }, null, _parent));
      } else if (unref(product)) {
        _push(`<div class="flex flex-col lg:flex-row gap-10"><div class="flex-1 space-y-8">`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/products"),
          class: "inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:arrow-left-bold",
                class: "w-4 h-4"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(_ctx.$t("panel.product.back"))}`);
            } else {
              return [
                createVNode(_component_UIcon, {
                  name: "ph:arrow-left-bold",
                  class: "w-4 h-4"
                }),
                createTextVNode(" " + toDisplayString(_ctx.$t("panel.product.back")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<div><div class="flex items-start justify-between gap-4"><h1 class="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">${ssrInterpolate(unref(product).name)}</h1><div class="w-11 h-11 rounded-xl bg-white text-blue-600 flex items-center justify-center shrink-0 border border-slate-200/80">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: getProductIcon(unref(product).type),
          class: "w-5 h-5"
        }, null, _parent));
        _push(`</div></div><div class="mt-6 flex gap-3">`);
        _push(ssrRenderComponent(_component_UBadge, {
          color: getProductBadgeColor(unref(product).type),
          variant: "subtle",
          size: "md",
          class: "uppercase tracking-widest font-bold px-3 py-1"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(product).type.replace("_", " "))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(product).type.replace("_", " ")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div>`);
        if ((_b = (_a = unref(product).metaData) == null ? void 0 : _a.plan_features) == null ? void 0 : _b.length) {
          _push(`<div class="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7"><h2 class="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:list-checks-duotone",
            class: "w-6 h-6 text-blue-500"
          }, null, _parent));
          _push(` ${ssrInterpolate(_ctx.$t("panel.product.features"))}</h2><ul class="grid grid-cols-1 sm:grid-cols-2 gap-4"><!--[-->`);
          ssrRenderList(unref(product).metaData.plan_features, (feature, index) => {
            _push(`<li class="flex items-start gap-3">`);
            _push(ssrRenderComponent(_component_UIcon, {
              name: feature.included ? "ph:check-circle-fill" : "ph:x-circle-fill",
              class: ["w-5 h-5 shrink-0", feature.included ? "text-blue-500" : "text-gray-300"]
            }, null, _parent));
            _push(`<span class="${ssrRenderClass([feature.included ? "text-gray-700 font-medium" : "text-gray-400 line-through", "text-sm"])}">${ssrInterpolate(feature.name)}</span></li>`);
          });
          _push(`<!--]--></ul></div>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(product).content) {
          _push(`<div class="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7"><h2 class="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:info-duotone",
            class: "w-6 h-6 text-blue-500"
          }, null, _parent));
          _push(` ${ssrInterpolate(_ctx.$t("panel.product.detail"))}</h2><div class="text-gray-600 leading-relaxed whitespace-pre-wrap prose prose-blue max-w-none">${ssrInterpolate(unref(product).content)}</div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="w-full lg:w-96 shrink-0"><div class="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-sm sticky top-20"><div class="text-center mb-8"><p class="text-sm text-gray-500 font-medium uppercase tracking-wider mb-2">${ssrInterpolate(_ctx.$t("panel.product.price"))}</p><div class="flex items-baseline justify-center gap-1"><span class="text-5xl font-extrabold text-gray-900">`);
        _push(ssrRenderComponent(_component_ProductPrice, { product: unref(product) }, null, _parent));
        _push(`</span></div>`);
        if (unref(product).type === "subscription") {
          _push(`<p class="text-xs text-gray-500 mt-3 font-medium">${ssrInterpolate(((_c = unref(product).metaData) == null ? void 0 : _c.interval) === "year" ? _ctx.$t("panel.product.perYear") : _ctx.$t("panel.product.perMonth"))}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="space-y-4 mb-8 pt-6 border-t border-gray-100"><div class="flex items-center gap-3 text-sm font-medium text-gray-700">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:lightning-duotone",
          class: "w-5 h-5 text-blue-500"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("panel.product.instant"))}</div><div class="flex items-center gap-3 text-sm font-medium text-gray-700">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:shield-check-duotone",
          class: "w-5 h-5 text-emerald-500"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("panel.product.securePay"))}</div></div><div class="mb-5 rounded-xl border border-gray-100 bg-gray-50 p-3.5 space-y-2"><p class="text-xs text-gray-500 leading-relaxed">${ssrInterpolate(_ctx.$t("panel.product.digitalGoodsNotice"))}</p><label class="flex items-start gap-2 text-xs text-gray-700 cursor-pointer select-none"><input${ssrIncludeBooleanAttr(Array.isArray(unref(agreedCheckoutTerms)) ? ssrLooseContain(unref(agreedCheckoutTerms), null) : unref(agreedCheckoutTerms)) ? " checked" : ""} type="checkbox" class="mt-0.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"><span class="leading-relaxed">${ssrInterpolate(_ctx.$t("panel.product.agreeCheckoutPrefix"))} `);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/licenses"),
          class: "text-blue-600 hover:underline"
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
        _push(` ${ssrInterpolate(_ctx.$t("panel.product.agreeCheckoutMid"))} `);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/refund"),
          class: "text-blue-600 hover:underline"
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
        _push(` ${ssrInterpolate(_ctx.$t("panel.product.agreeCheckoutEnd"))} `);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/terms"),
          class: "text-blue-600 hover:underline"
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
        _push(`</span></label></div>`);
        _push(ssrRenderComponent(_component_PaymentModal, {
          "product-id": unref(product).id,
          quantity: 1,
          amount: unref(productAmount)(unref(product))
        }, {
          trigger: withCtx(({ loading, open }, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_UButton, {
                onClick: open,
                loading,
                disabled: !unref(agreedCheckoutTerms),
                block: "",
                size: "lg",
                class: "rounded-lg font-semibold text-sm h-11 bg-blue-600 hover:bg-blue-700 text-white transition-colors disabled:opacity-50"
              }, {
                default: withCtx((_, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(_ctx.$t("panel.product.buy"))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(_ctx.$t("panel.product.buy")), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_UButton, {
                  onClick: open,
                  loading,
                  disabled: !unref(agreedCheckoutTerms),
                  block: "",
                  size: "lg",
                  class: "rounded-lg font-semibold text-sm h-11 bg-blue-600 hover:bg-blue-700 text-white transition-colors disabled:opacity-50"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(_ctx.$t("panel.product.buy")), 1)
                  ]),
                  _: 1
                }, 8, ["onClick", "loading", "disabled"])
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<p class="text-center text-xs text-gray-400 mt-6 flex items-center justify-center gap-1 font-medium">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:lock-key-duotone",
          class: "w-4 h-4"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("panel.product.sslNote"))}</p></div></div></div>`);
      } else {
        _push(`<div class="text-center py-16 bg-white rounded-2xl border border-slate-200/80">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:magnifying-glass-duotone",
          class: "w-12 h-12 text-slate-300 mx-auto mb-3.5"
        }, null, _parent));
        _push(`<h3 class="text-xl font-bold text-gray-900 mb-2">${ssrInterpolate(_ctx.$t("panel.product.notFoundTitle"))}</h3><p class="text-gray-500 mb-6">${ssrInterpolate(_ctx.$t("panel.product.notFoundDesc"))}</p>`);
        _push(ssrRenderComponent(_component_UButton, {
          to: unref(localePath)("/products"),
          variant: "soft"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("panel.product.back"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("panel.product.back")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/panel/pages/products/[slug].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_slug_-DFvc0OqB.mjs.map
