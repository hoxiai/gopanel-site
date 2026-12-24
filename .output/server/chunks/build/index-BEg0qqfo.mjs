import { u as useI18n, $ as useLocalePath, az as useHead, aq as useFetch, n as _sfc_main$J, aj as __nuxt_component_3$2 } from './server.mjs';
import { _ as __nuxt_component_3 } from './ProductPrice-eWiFuHLn.mjs';
import { defineComponent, computed, withAsyncContext, resolveDirective, mergeProps, unref, withCtx, createVNode, openBlock, createBlock, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrGetDirectiveProps, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderAttr } from 'vue/server-renderer';
import { u as useLocalizedProduct } from './useLocalizedProduct-u9BYFs_G.mjs';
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
    const { t } = useI18n();
    const localePath = useLocalePath();
    const seoTitle = computed(() => `${t("site.products.title")} ${t("site.products.titleHighlight")}`.trim());
    const seoDescription = computed(() => t("site.products.titleTips"));
    useHead(() => ({
      title: seoTitle.value,
      meta: [
        {
          name: "description",
          content: seoDescription.value
        }
      ]
    }));
    const { getLocalizedProduct } = useLocalizedProduct();
    const { data: productsData, status } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      "/api/products",
      "$YBDH_o94tM"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    const pending = computed(() => status.value === "pending");
    const products = computed(() => {
      var _a;
      if (!((_a = productsData.value) == null ? void 0 : _a.data)) return [];
      return productsData.value.data.filter((p) => {
        var _a2;
        return !((_a2 = p.metaData) == null ? void 0 : _a2.is_pricing_plan);
      }).map(getLocalizedProduct);
    });
    useCollectionPageJsonLd("core-products-list", {
      path: "/products",
      name: () => seoTitle.value,
      description: () => seoDescription.value,
      items: products
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UIcon = _sfc_main$J;
      const _component_NuxtLink = __nuxt_component_3$2;
      const _component_ProductPrice = __nuxt_component_3;
      const _directive_motion_fade_visible_once = resolveDirective("motion-fade-visible-once");
      const _directive_motion_slide_visible_once_bottom = resolveDirective("motion-slide-visible-once-bottom");
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-gray-50 dark:bg-[#09090b] pt-24 pb-16" }, _attrs))}><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div${ssrRenderAttrs(mergeProps({ class: "text-center max-w-3xl mx-auto mb-16" }, ssrGetDirectiveProps(_ctx, _directive_motion_fade_visible_once)))}><h1 class="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4">${ssrInterpolate(_ctx.$t("site.products.title"))} <span class="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">${ssrInterpolate(_ctx.$t("site.products.titleHighlight"))}</span></h1><p class="text-lg text-gray-600 dark:text-gray-400">${ssrInterpolate(_ctx.$t("site.products.titleTips"))}</p></div>`);
      if (pending.value) {
        _push(`<div class="flex justify-center items-center py-20">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:spinner-gap-bold",
          class: "w-10 h-10 text-purple-500 animate-spin"
        }, null, _parent));
        _push(`</div>`);
      } else if (products.value && products.value.length > 0) {
        _push(`<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"><!--[-->`);
        ssrRenderList(products.value, (product, index) => {
          _push(ssrRenderComponent(_component_NuxtLink, mergeProps({
            key: product.id,
            to: unref(localePath)(`/products/${product.slug || product.id}`),
            class: "group bg-white dark:bg-[#121214] border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] transition-all duration-300 flex flex-col h-full shadow-sm dark:shadow-none"
          }, ssrGetDirectiveProps(_ctx, _directive_motion_slide_visible_once_bottom, { delay: Number(index) * 100 })), {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<div class="aspect-w-16 aspect-h-10 w-full overflow-hidden bg-gray-100 dark:bg-gray-900 relative"${_scopeId}>`);
                if (product.imageUrl) {
                  _push2(`<img${ssrRenderAttr("src", product.imageUrl)}${ssrRenderAttr("alt", product.name)} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"${_scopeId}>`);
                } else {
                  _push2(`<div class="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600"${_scopeId}>`);
                  _push2(ssrRenderComponent(_component_UIcon, {
                    name: "ph:image",
                    class: "w-12 h-12"
                  }, null, _parent2, _scopeId));
                  _push2(`</div>`);
                }
                _push2(`</div><div class="p-6 flex flex-col flex-grow"${_scopeId}><div class="flex justify-between items-start mb-2"${_scopeId}><h2 class="text-xl font-bold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors line-clamp-1"${ssrRenderAttr("title", product.name)}${_scopeId}>${ssrInterpolate(product.name)}</h2></div><p class="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2 flex-grow"${_scopeId}>${ssrInterpolate(product.description || _ctx.$t("site.products.noDescription"))}</p><div class="flex items-center justify-between mt-auto pt-4 border-t border-gray-100 dark:border-gray-800/50"${_scopeId}><span class="text-2xl font-bold text-gray-900 dark:text-white flex items-center"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_ProductPrice, { product }, null, _parent2, _scopeId));
                _push2(`</span><div class="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-500 transition-colors"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:arrow-right-bold",
                  class: "w-5 h-5 text-purple-600 dark:text-purple-500 group-hover:text-white transition-colors"
                }, null, _parent2, _scopeId));
                _push2(`</div></div></div>`);
              } else {
                return [
                  createVNode("div", { class: "aspect-w-16 aspect-h-10 w-full overflow-hidden bg-gray-100 dark:bg-gray-900 relative" }, [
                    product.imageUrl ? (openBlock(), createBlock("img", {
                      key: 0,
                      src: product.imageUrl,
                      alt: product.name,
                      class: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    }, null, 8, ["src", "alt"])) : (openBlock(), createBlock("div", {
                      key: 1,
                      class: "w-full h-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600"
                    }, [
                      createVNode(_component_UIcon, {
                        name: "ph:image",
                        class: "w-12 h-12"
                      })
                    ]))
                  ]),
                  createVNode("div", { class: "p-6 flex flex-col flex-grow" }, [
                    createVNode("div", { class: "flex justify-between items-start mb-2" }, [
                      createVNode("h2", {
                        class: "text-xl font-bold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors line-clamp-1",
                        title: product.name
                      }, toDisplayString(product.name), 9, ["title"])
                    ]),
                    createVNode("p", { class: "text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2 flex-grow" }, toDisplayString(product.description || _ctx.$t("site.products.noDescription")), 1),
                    createVNode("div", { class: "flex items-center justify-between mt-auto pt-4 border-t border-gray-100 dark:border-gray-800/50" }, [
                      createVNode("span", { class: "text-2xl font-bold text-gray-900 dark:text-white flex items-center" }, [
                        createVNode(_component_ProductPrice, { product }, null, 8, ["product"])
                      ]),
                      createVNode("div", { class: "w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-500 transition-colors" }, [
                        createVNode(_component_UIcon, {
                          name: "ph:arrow-right-bold",
                          class: "w-5 h-5 text-purple-600 dark:text-purple-500 group-hover:text-white transition-colors"
                        })
                      ])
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
        _push(`<div class="text-center py-20 bg-white dark:bg-[#121214] rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm dark:shadow-none">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:package",
          class: "w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto mb-4"
        }, null, _parent));
        _push(`<h2 class="text-xl font-bold text-gray-900 dark:text-white mb-2">${ssrInterpolate(_ctx.$t("site.products.emptyTitle"))}</h2><p class="text-gray-600 dark:text-gray-400">${ssrInterpolate(_ctx.$t("site.products.emptyDesc"))}</p></div>`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("core/pages/products/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-BEg0qqfo.mjs.map
