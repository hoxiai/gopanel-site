import { d as useSettings, bi as useEffectiveTheme, u as useI18n, $ as useLocalePath, bj as resolveSiteBrandName, az as useHead, bl as hasFixedThemeBrand, bk as resolveSiteBrandDescription, bp as resolveStrictLocalizedSetting, bq as resolveSiteFallbackTitle, aq as useFetch, b8 as __nuxt_component_0$2, aj as __nuxt_component_3$2, e as _sfc_main$E, n as _sfc_main$J } from './server.mjs';
import { _ as __nuxt_component_3 } from './ProductPrice-eWiFuHLn.mjs';
import { defineComponent, computed, withAsyncContext, resolveDirective, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrGetDirectiveProps, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr } from 'vue/server-renderer';
import { u as useLocalizedProduct } from './useLocalizedProduct-u9BYFs_G.mjs';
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
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { settings } = useSettings();
    const effectiveTheme = useEffectiveTheme();
    const { locale, t } = useI18n();
    const localePath = useLocalePath();
    const { getLocalizedProduct } = useLocalizedProduct();
    const brandName = computed(() => resolveSiteBrandName(settings.value, locale.value, effectiveTheme.value, "APay"));
    useHead(() => ({
      title: resolveSiteFallbackTitle(settings.value, locale.value, effectiveTheme.value, "APay"),
      meta: [
        {
          name: "description",
          content: (hasFixedThemeBrand(effectiveTheme.value) ? resolveSiteBrandDescription(settings.value, locale.value, effectiveTheme.value) : resolveStrictLocalizedSetting(settings.value, "site_description", locale.value)) || t("site.core.home.subtitle")
        }
      ]
    }));
    const { data: productsData, status } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      "/api/products",
      {
        key: "homepage-products"
      },
      "$4dgFQntf6Z"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    const products = computed(() => {
      var _a;
      if (!((_a = productsData.value) == null ? void 0 : _a.data)) return [];
      return productsData.value.data.filter((p) => {
        var _a2;
        return !((_a2 = p.metaData) == null ? void 0 : _a2.is_pricing_plan);
      }).slice(0, 6).map(getLocalizedProduct);
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$2;
      const _component_NuxtLink = __nuxt_component_3$2;
      const _component_UButton = _sfc_main$E;
      const _component_UIcon = _sfc_main$J;
      const _component_ProductPrice = __nuxt_component_3;
      const _directive_motion_fade_visible_once = resolveDirective("motion-fade-visible-once");
      const _directive_motion_slide_visible_once_bottom = resolveDirective("motion-slide-visible-once-bottom");
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-[#09090b]" }, _attrs))}><div class="relative overflow-hidden pt-32 pb-20 lg:pt-48 lg:pb-32"><div class="absolute inset-0 bg-[url(&#39;https://res.cloudinary.com/djp1xxy6f/image/upload/v1711626002/grid_y6fxgw.svg&#39;)] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div><div class="relative max-w-[1400px] w-full px-6 lg:px-12 mx-auto text-center"><div${ssrRenderAttrs(mergeProps({ class: "flex flex-col items-center text-center space-y-8 mb-24" }, ssrGetDirectiveProps(_ctx, _directive_motion_fade_visible_once)))}><div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 text-xs font-medium text-purple-300">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "heroicons:sparkles",
        class: "w-4 h-4"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("site.core.home.badge"))}</div><h1 class="text-5xl md:text-7xl font-bold tracking-tight text-white relative"><div class="absolute -inset-4 bg-purple-500/20 blur-3xl -z-10 rounded-full"></div> ${ssrInterpolate(_ctx.$t("site.core.home.title1"))} <br><span class="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-400">${ssrInterpolate(_ctx.$t("site.core.home.title2"))}</span></h1><p class="text-gray-400 max-w-2xl text-lg leading-relaxed">${ssrInterpolate(_ctx.$t("site.core.home.subtitle"))}</p><div class="flex flex-col sm:flex-row gap-4 pt-4">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/products")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UButton, {
              color: "primary",
              class: "bg-purple-600 hover:bg-purple-500 text-white rounded-full px-8 shadow-[0_0_20px_rgba(168,85,247,0.4)]",
              size: "xl"
            }, {
              leading: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "ph:play",
                    class: "w-5 h-5"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_Icon, {
                      name: "ph:play",
                      class: "w-5 h-5"
                    })
                  ];
                }
              }),
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` ${ssrInterpolate(_ctx.$t("site.core.home.exploreProducts"))}`);
                } else {
                  return [
                    createTextVNode(" " + toDisplayString(_ctx.$t("site.core.home.exploreProducts")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UButton, {
                color: "primary",
                class: "bg-purple-600 hover:bg-purple-500 text-white rounded-full px-8 shadow-[0_0_20px_rgba(168,85,247,0.4)]",
                size: "xl"
              }, {
                leading: withCtx(() => [
                  createVNode(_component_Icon, {
                    name: "ph:play",
                    class: "w-5 h-5"
                  })
                ]),
                default: withCtx(() => [
                  createTextVNode(" " + toDisplayString(_ctx.$t("site.core.home.exploreProducts")), 1)
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UButton, {
        color: "neutral",
        variant: "ghost",
        size: "xl",
        class: "rounded-full px-8 ring-1 ring-gray-700 hover:ring-purple-500 transition-all"
      }, {
        trailing: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "ph:arrow-right",
              class: "w-4 h-4"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_Icon, {
                name: "ph:arrow-right",
                class: "w-4 h-4"
              })
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("site.core.home.learnMore"))} `);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("site.core.home.learnMore")) + " ", 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div${ssrRenderAttrs(mergeProps({ class: "relative w-full aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden border border-gray-800 shadow-2xl group" }, ssrGetDirectiveProps(_ctx, _directive_motion_slide_visible_once_bottom)))}><img src="https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&amp;w=2059&amp;auto=format&amp;fit=crop" alt="Featured" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"><div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div><div class="absolute bottom-0 left-0 right-0 p-8 flex items-end"><div class="flex items-center gap-4 bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-white/10">`);
      _push(ssrRenderComponent(_component_UButton, {
        color: "neutral",
        variant: "solid",
        class: "rounded-full w-12 h-12 flex items-center justify-center bg-white text-black hover:bg-gray-200"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "ph:play-fill",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_Icon, {
                name: "ph:play-fill",
                class: "w-5 h-5"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="text-left"><h3 class="font-bold text-white">${ssrInterpolate(_ctx.$t("site.core.home.watchShowreel"))}</h3><p class="text-sm text-gray-300">${ssrInterpolate(_ctx.$t("site.core.home.showreelDesc"))}</p></div></div></div></div><div id="products" class="mt-32"><div${ssrRenderAttrs(mergeProps({ class: "text-center mb-16" }, ssrGetDirectiveProps(_ctx, _directive_motion_fade_visible_once)))}><h2 class="text-3xl font-bold mb-4">${ssrInterpolate(_ctx.$t("site.core.home.latestReleases"))}</h2><p class="text-gray-400">${ssrInterpolate(_ctx.$t("site.core.home.latestReleasesDesc"))}</p></div>`);
      if (unref(status) === "pending") {
        _push(`<div class="flex justify-center py-20">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:spinner-gap-bold",
          class: "w-8 h-8 animate-spin text-purple-500"
        }, null, _parent));
        _push(`</div>`);
      } else if (products.value.length > 0) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left" }, ssrGetDirectiveProps(_ctx, _directive_motion_fade_visible_once)))}><!--[-->`);
        ssrRenderList(products.value, (product) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: product.id,
            to: unref(localePath)(`/products/${product.slug || product.id}`),
            class: "group block h-full"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<div class="bg-[#121214] rounded-2xl overflow-hidden border border-gray-800 hover:border-purple-500/50 transition-colors shadow-lg h-full flex flex-col"${_scopeId}><div class="aspect-video overflow-hidden relative bg-gray-900"${_scopeId}>`);
                if (product.imageUrl) {
                  _push2(`<img${ssrRenderAttr("src", String(product.imageUrl))}${ssrRenderAttr("alt", String(product.name))} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"${_scopeId}>`);
                } else {
                  _push2(`<div class="w-full h-full flex items-center justify-center"${_scopeId}>`);
                  _push2(ssrRenderComponent(_component_UIcon, {
                    name: "ph:image",
                    class: "w-12 h-12 text-gray-700"
                  }, null, _parent2, _scopeId));
                  _push2(`</div>`);
                }
                _push2(`</div><div class="p-6 flex flex-col flex-grow"${_scopeId}><div class="flex justify-between items-start mb-2"${_scopeId}><h3 class="text-lg font-bold text-white group-hover:text-purple-400 transition-colors line-clamp-1"${_scopeId}>${ssrInterpolate(product.name)}</h3><span class="text-purple-400 font-medium whitespace-nowrap ml-2"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_ProductPrice, { product }, null, _parent2, _scopeId));
                _push2(`</span></div><p class="text-gray-400 text-sm line-clamp-2 mt-auto"${_scopeId}>${ssrInterpolate(product.description || _ctx.$t("site.core.home.noDescription"))}</p></div></div>`);
              } else {
                return [
                  createVNode("div", { class: "bg-[#121214] rounded-2xl overflow-hidden border border-gray-800 hover:border-purple-500/50 transition-colors shadow-lg h-full flex flex-col" }, [
                    createVNode("div", { class: "aspect-video overflow-hidden relative bg-gray-900" }, [
                      product.imageUrl ? (openBlock(), createBlock("img", {
                        key: 0,
                        src: String(product.imageUrl),
                        alt: String(product.name),
                        class: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      }, null, 8, ["src", "alt"])) : (openBlock(), createBlock("div", {
                        key: 1,
                        class: "w-full h-full flex items-center justify-center"
                      }, [
                        createVNode(_component_UIcon, {
                          name: "ph:image",
                          class: "w-12 h-12 text-gray-700"
                        })
                      ]))
                    ]),
                    createVNode("div", { class: "p-6 flex flex-col flex-grow" }, [
                      createVNode("div", { class: "flex justify-between items-start mb-2" }, [
                        createVNode("h3", { class: "text-lg font-bold text-white group-hover:text-purple-400 transition-colors line-clamp-1" }, toDisplayString(product.name), 1),
                        createVNode("span", { class: "text-purple-400 font-medium whitespace-nowrap ml-2" }, [
                          createVNode(_component_ProductPrice, { product }, null, 8, ["product"])
                        ])
                      ]),
                      createVNode("p", { class: "text-gray-400 text-sm line-clamp-2 mt-auto" }, toDisplayString(product.description || _ctx.$t("site.core.home.noDescription")), 1)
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
        _push(`<div class="text-center py-20 text-gray-500">${ssrInterpolate(_ctx.$t("site.core.home.noProducts"))}</div>`);
      }
      if (products.value.length > 0) {
        _push(`<div class="text-center mt-12">`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/products")
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_UButton, {
                color: "neutral",
                variant: "outline",
                size: "lg",
                class: "rounded-full px-8 ring-1 ring-gray-700 hover:ring-purple-500 hover:text-purple-400 transition-all"
              }, {
                trailing: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(_component_Icon, {
                      name: "ph:arrow-right",
                      class: "w-4 h-4"
                    }, null, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(_component_Icon, {
                        name: "ph:arrow-right",
                        class: "w-4 h-4"
                      })
                    ];
                  }
                }),
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(_ctx.$t("site.core.home.viewAll"))} `);
                  } else {
                    return [
                      createTextVNode(toDisplayString(_ctx.$t("site.core.home.viewAll")) + " ", 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_UButton, {
                  color: "neutral",
                  variant: "outline",
                  size: "lg",
                  class: "rounded-full px-8 ring-1 ring-gray-700 hover:ring-purple-500 hover:text-purple-400 transition-all"
                }, {
                  trailing: withCtx(() => [
                    createVNode(_component_Icon, {
                      name: "ph:arrow-right",
                      class: "w-4 h-4"
                    })
                  ]),
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(_ctx.$t("site.core.home.viewAll")) + " ", 1)
                  ]),
                  _: 1
                })
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="mt-32 py-20 border-t border-gray-800/50 relative"><div class="absolute inset-0 bg-gradient-to-b from-purple-900/5 to-transparent pointer-events-none"></div><div${ssrRenderAttrs(mergeProps({ class: "text-center mb-16 relative z-10" }, ssrGetDirectiveProps(_ctx, _directive_motion_fade_visible_once)))}><h2 class="text-3xl font-bold mb-4">${ssrInterpolate(_ctx.$t("site.core.home.whyChoose", { siteName: brandName.value }))}</h2><p class="text-gray-400 max-w-2xl mx-auto">${ssrInterpolate(_ctx.$t("site.core.home.whyChooseDesc"))}</p></div><div class="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10"><div${ssrRenderAttrs(mergeProps({ class: "bg-[#121214]/80 backdrop-blur-sm p-8 rounded-3xl border border-gray-800 hover:border-purple-500/30 transition-colors group" }, ssrGetDirectiveProps(_ctx, _directive_motion_slide_visible_once_bottom)))}><div class="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "ph:magic-wand-fill",
        class: "w-7 h-7 text-purple-400"
      }, null, _parent));
      _push(`</div><h3 class="text-xl font-bold text-white mb-3">${ssrInterpolate(_ctx.$t("site.core.home.feature1Title"))}</h3><p class="text-gray-400 leading-relaxed">${ssrInterpolate(_ctx.$t("site.core.home.feature1Desc"))}</p></div><div${ssrRenderAttrs(mergeProps({
        class: "bg-[#121214]/80 backdrop-blur-sm p-8 rounded-3xl border border-gray-800 hover:border-blue-500/30 transition-colors group",
        delay: 100
      }, ssrGetDirectiveProps(_ctx, _directive_motion_slide_visible_once_bottom)))}><div class="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "ph:lightning-fill",
        class: "w-7 h-7 text-blue-400"
      }, null, _parent));
      _push(`</div><h3 class="text-xl font-bold text-white mb-3">${ssrInterpolate(_ctx.$t("site.core.home.feature2Title"))}</h3><p class="text-gray-400 leading-relaxed">${ssrInterpolate(_ctx.$t("site.core.home.feature2Desc"))}</p></div><div${ssrRenderAttrs(mergeProps({
        class: "bg-[#121214]/80 backdrop-blur-sm p-8 rounded-3xl border border-gray-800 hover:border-pink-500/30 transition-colors group",
        delay: 200
      }, ssrGetDirectiveProps(_ctx, _directive_motion_slide_visible_once_bottom)))}><div class="w-14 h-14 rounded-2xl bg-pink-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "ph:device-mobile-camera-fill",
        class: "w-7 h-7 text-pink-400"
      }, null, _parent));
      _push(`</div><h3 class="text-xl font-bold text-white mb-3">${ssrInterpolate(_ctx.$t("site.core.home.feature3Title"))}</h3><p class="text-gray-400 leading-relaxed">${ssrInterpolate(_ctx.$t("site.core.home.feature3Desc"))}</p></div></div></div><div${ssrRenderAttrs(mergeProps({ class: "mt-16 mb-20 relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-900/40 to-blue-900/40 border border-purple-500/20 p-12 text-center" }, ssrGetDirectiveProps(_ctx, _directive_motion_fade_visible_once)))}><div class="absolute inset-0 bg-[url(&#39;https://res.cloudinary.com/djp1xxy6f/image/upload/v1711626002/grid_y6fxgw.svg&#39;)] bg-center opacity-20"></div><div class="relative z-10"><h2 class="text-3xl md:text-4xl font-bold text-white mb-6">${ssrInterpolate(_ctx.$t("site.core.home.ctaTitle"))}</h2><p class="text-gray-300 mb-8 max-w-2xl mx-auto">${ssrInterpolate(_ctx.$t("site.core.home.ctaDesc"))}</p>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/products")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UButton, {
              color: "primary",
              size: "xl",
              class: "rounded-full px-10 font-bold bg-white text-purple-900 hover:bg-gray-100 shadow-[0_0_30px_rgba(255,255,255,0.3)]"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(_ctx.$t("site.core.home.browseCatalog"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(_ctx.$t("site.core.home.browseCatalog")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UButton, {
                color: "primary",
                size: "xl",
                class: "rounded-full px-10 font-bold bg-white text-purple-900 hover:bg-gray-100 shadow-[0_0_30px_rgba(255,255,255,0.3)]"
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(_ctx.$t("site.core.home.browseCatalog")), 1)
                ]),
                _: 1
              })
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("core/pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-Ccfu6I5x.mjs.map
