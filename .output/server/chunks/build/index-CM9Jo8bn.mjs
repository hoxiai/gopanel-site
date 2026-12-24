import { u as useI18n, bm as useSeoMeta, aq as useFetch, az as useHead, aj as __nuxt_component_3$2, n as _sfc_main$J, _ as _sfc_main$z } from './server.mjs';
import { _ as __nuxt_component_3 } from './ProductPrice-eWiFuHLn.mjs';
import { defineComponent, computed, withAsyncContext, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderClass } from 'vue/server-renderer';
import { u as useLocalizedProduct } from './useLocalizedProduct-u9BYFs_G.mjs';
import { u as useLocaleRouter } from './useLocaleRouter-UBdtSMsn.mjs';
import { u as useCollectionPageJsonLd } from './useCollectionPageJsonLd-D5q59jRF.mjs';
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
import './useJsonLd-CxANjFRi.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { localePath } = useLocaleRouter();
    const { t } = useI18n();
    useSeoMeta({
      title: () => t("panel.products.metaTitle"),
      description: () => t("panel.products.metaDesc")
    });
    const { getLocalizedProduct } = useLocalizedProduct();
    const productsFetch = useFetch(
      "/api/products?page=1&pageSize=30",
      "$loMfbj-9YG"
      /* nuxt-injected */
    );
    const { data, status } = productsFetch;
    const pending = computed(() => status.value === "pending");
    const products = computed(() => {
      var _a;
      if (!((_a = data.value) == null ? void 0 : _a.data)) return [];
      return data.value.data.map(getLocalizedProduct);
    });
    useCollectionPageJsonLd("panel-products-list", {
      path: "/products",
      name: () => t("panel.products.metaTitle"),
      description: () => t("panel.products.metaDesc"),
      items: products
    });
    [__temp, __restore] = withAsyncContext(() => productsFetch), await __temp, __restore();
    useHead(() => !pending.value && products.value.length === 0 ? { meta: [{ name: "robots", content: "noindex,follow" }] } : {});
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
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_3$2;
      const _component_UIcon = _sfc_main$J;
      const _component_UBadge = _sfc_main$z;
      const _component_ProductPrice = __nuxt_component_3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-slate-50/40 py-10 sm:py-12 relative" }, _attrs))}><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"><div class="mb-10 text-center"><h1 class="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3">${ssrInterpolate(_ctx.$t("panel.products.title"))}</h1><p class="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">${ssrInterpolate(_ctx.$t("panel.products.subtitle"))}</p><div class="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/licenses"),
        class: "inline-flex items-center justify-center h-9 px-4 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 transition-colors text-sm font-semibold"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("panel.products.ctaLicenses"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("panel.products.ctaLicenses")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
      if (unref(pending)) {
        _push(`<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"><!--[-->`);
        ssrRenderList(6, (i) => {
          _push(`<div class="h-72 rounded-2xl bg-white border border-slate-200/80 animate-pulse"></div>`);
        });
        _push(`<!--]--></div>`);
      } else if (unref(products).length) {
        _push(`<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"><!--[-->`);
        ssrRenderList(unref(products), (item) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: item.id,
            to: unref(localePath)(`/products/${item.slug}`),
            class: "group bg-white rounded-2xl p-6 border border-slate-200/80 hover:border-slate-300 hover:shadow-md transition-all flex flex-col relative overflow-hidden"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              var _a, _b, _c, _d;
              if (_push2) {
                _push2(`<div class="flex items-center justify-between mb-5 relative z-10"${_scopeId}><div class="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/80 text-blue-600 flex items-center justify-center"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: getProductIcon(item.type),
                  class: "w-5 h-5"
                }, null, _parent2, _scopeId));
                _push2(`</div>`);
                _push2(ssrRenderComponent(_component_UBadge, {
                  color: getProductBadgeColor(item.type),
                  variant: "subtle",
                  size: "sm",
                  class: "uppercase tracking-wider font-bold"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(item.type.replace("_", " "))}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(item.type.replace("_", " ")), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</div><div class="flex-1 relative z-10"${_scopeId}><h3 class="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors"${_scopeId}>${ssrInterpolate(item.name)}</h3><p class="text-gray-600 text-sm leading-relaxed line-clamp-2 mb-6"${_scopeId}>${ssrInterpolate(item.description)}</p>`);
                if ((_b = (_a = item.metaData) == null ? void 0 : _a.plan_features) == null ? void 0 : _b.length) {
                  _push2(`<ul class="space-y-3"${_scopeId}><!--[-->`);
                  ssrRenderList(item.metaData.plan_features.slice(0, 4), (feature, fIdx) => {
                    _push2(`<li class="flex items-start gap-2 text-sm text-gray-600"${_scopeId}>`);
                    _push2(ssrRenderComponent(_component_UIcon, {
                      name: feature.included ? "ph:check-circle-fill" : "ph:x-circle-fill",
                      class: ["w-5 h-5 shrink-0", feature.included ? "text-blue-500" : "text-gray-300"]
                    }, null, _parent2, _scopeId));
                    _push2(`<span class="${ssrRenderClass(feature.included ? "" : "text-gray-400 line-through")}"${_scopeId}>${ssrInterpolate(feature.name)}</span></li>`);
                  });
                  _push2(`<!--]--></ul>`);
                } else {
                  _push2(`<ul class="space-y-3"${_scopeId}><li class="flex items-start gap-2 text-sm text-gray-600"${_scopeId}>`);
                  _push2(ssrRenderComponent(_component_UIcon, {
                    name: "ph:check-circle-fill",
                    class: "w-5 h-5 text-blue-500 shrink-0"
                  }, null, _parent2, _scopeId));
                  _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("panel.products.buyOnce"))}</span></li></ul>`);
                }
                _push2(`</div><div class="mt-8 pt-6 border-t border-gray-100 flex items-end justify-between relative z-10"${_scopeId}><div${_scopeId}><p class="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1"${_scopeId}>${ssrInterpolate(_ctx.$t("panel.products.price"))}</p><div class="flex items-baseline gap-1"${_scopeId}><span class="text-4xl font-extrabold text-gray-900"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_ProductPrice, { product: item }, null, _parent2, _scopeId));
                _push2(`</span></div></div><div class="w-9 h-9 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white transition-colors"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:arrow-right-bold",
                  class: "w-4 h-4"
                }, null, _parent2, _scopeId));
                _push2(`</div></div>`);
              } else {
                return [
                  createVNode("div", { class: "flex items-center justify-between mb-5 relative z-10" }, [
                    createVNode("div", { class: "w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/80 text-blue-600 flex items-center justify-center" }, [
                      createVNode(_component_UIcon, {
                        name: getProductIcon(item.type),
                        class: "w-5 h-5"
                      }, null, 8, ["name"])
                    ]),
                    createVNode(_component_UBadge, {
                      color: getProductBadgeColor(item.type),
                      variant: "subtle",
                      size: "sm",
                      class: "uppercase tracking-wider font-bold"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(item.type.replace("_", " ")), 1)
                      ]),
                      _: 2
                    }, 1032, ["color"])
                  ]),
                  createVNode("div", { class: "flex-1 relative z-10" }, [
                    createVNode("h3", { class: "text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors" }, toDisplayString(item.name), 1),
                    createVNode("p", { class: "text-gray-600 text-sm leading-relaxed line-clamp-2 mb-6" }, toDisplayString(item.description), 1),
                    ((_d = (_c = item.metaData) == null ? void 0 : _c.plan_features) == null ? void 0 : _d.length) ? (openBlock(), createBlock("ul", {
                      key: 0,
                      class: "space-y-3"
                    }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(item.metaData.plan_features.slice(0, 4), (feature, fIdx) => {
                        return openBlock(), createBlock("li", {
                          key: fIdx,
                          class: "flex items-start gap-2 text-sm text-gray-600"
                        }, [
                          createVNode(_component_UIcon, {
                            name: feature.included ? "ph:check-circle-fill" : "ph:x-circle-fill",
                            class: ["w-5 h-5 shrink-0", feature.included ? "text-blue-500" : "text-gray-300"]
                          }, null, 8, ["name", "class"]),
                          createVNode("span", {
                            class: feature.included ? "" : "text-gray-400 line-through"
                          }, toDisplayString(feature.name), 3)
                        ]);
                      }), 128))
                    ])) : (openBlock(), createBlock("ul", {
                      key: 1,
                      class: "space-y-3"
                    }, [
                      createVNode("li", { class: "flex items-start gap-2 text-sm text-gray-600" }, [
                        createVNode(_component_UIcon, {
                          name: "ph:check-circle-fill",
                          class: "w-5 h-5 text-blue-500 shrink-0"
                        }),
                        createVNode("span", null, toDisplayString(_ctx.$t("panel.products.buyOnce")), 1)
                      ])
                    ]))
                  ]),
                  createVNode("div", { class: "mt-8 pt-6 border-t border-gray-100 flex items-end justify-between relative z-10" }, [
                    createVNode("div", null, [
                      createVNode("p", { class: "text-xs text-gray-500 font-medium uppercase tracking-wider mb-1" }, toDisplayString(_ctx.$t("panel.products.price")), 1),
                      createVNode("div", { class: "flex items-baseline gap-1" }, [
                        createVNode("span", { class: "text-4xl font-extrabold text-gray-900" }, [
                          createVNode(_component_ProductPrice, { product: item }, null, 8, ["product"])
                        ])
                      ])
                    ]),
                    createVNode("div", { class: "w-9 h-9 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white transition-colors" }, [
                      createVNode(_component_UIcon, {
                        name: "ph:arrow-right-bold",
                        class: "w-4 h-4"
                      })
                    ])
                  ])
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<div class="text-center py-16 px-6 bg-white rounded-2xl border border-slate-200/80">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:package-duotone",
          class: "w-12 h-12 text-slate-300 mx-auto mb-3.5"
        }, null, _parent));
        _push(`<h3 class="text-xl font-bold text-gray-900 mb-2">${ssrInterpolate(_ctx.$t("panel.products.emptyTitle"))}</h3><p class="text-gray-500 max-w-xl mx-auto">${ssrInterpolate(_ctx.$t("panel.products.emptyDesc"))}</p><div class="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/docs/install"),
          class: "inline-flex items-center justify-center h-10 px-5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors text-sm font-semibold"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("panel.features.ctaInstall"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("panel.features.ctaInstall")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/licenses"),
          class: "inline-flex items-center justify-center h-10 px-5 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 bg-white transition-colors text-sm font-semibold"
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
        _push(`</div></div>`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/panel/pages/products/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-CM9Jo8bn.mjs.map
