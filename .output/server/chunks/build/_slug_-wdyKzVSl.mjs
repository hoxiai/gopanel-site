import { u as useI18n, av as useRoute, aq as useFetch, ba as useRequestEvent, aB as setResponseStatus, bm as useSeoMeta, az as useHead, aj as __nuxt_component_3$2, n as _sfc_main$J } from './server.mjs';
import { defineComponent, computed, withAsyncContext, ref, watch, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
import { u as useLocaleRouter } from './useLocaleRouter-UBdtSMsn.mjs';
import { u as useFormatTime } from './useFormatTime-BCbC7BD0.mjs';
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
import './useJsonLd-CxANjFRi.mjs';
import './useProductPricing-zZlkxtKu.mjs';
import './useCurrencyFormat-Gk700AhJ.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[slug]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { localePath } = useLocaleRouter();
    const { t } = useI18n();
    const { formatDate } = useFormatTime();
    const route = useRoute();
    const slug = computed(() => {
      const raw = route.params.slug;
      const parts = (Array.isArray(raw) ? raw : [raw]).filter(Boolean);
      return String(parts.at(-1) || "").trim();
    });
    const { data: categoriesRes, error: categoriesError } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      "/api/post-categories",
      {
        key: "panel-blog-categories",
        default: () => ({ data: [] })
      },
      "$H5kXs8IJbA"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    const categories = computed(() => {
      var _a;
      return Array.isArray((_a = categoriesRes.value) == null ? void 0 : _a.data) ? categoriesRes.value.data : [];
    });
    const currentCategory = computed(() => categories.value.find((c) => c.slug === slug.value) || null);
    const categoryNotFound = computed(() => !slug.value || !categoriesError.value && currentCategory.value === null);
    const categoryName = computed(() => {
      var _a;
      return ((_a = currentCategory.value) == null ? void 0 : _a.name) || "";
    });
    const categoryDescription = computed(() => {
      var _a;
      return ((_a = currentCategory.value) == null ? void 0 : _a.description) || "";
    });
    if (categoryNotFound.value) {
      const reqEvent = useRequestEvent();
      if (reqEvent) setResponseStatus(reqEvent, 404);
    }
    const items = ref([]);
    const { data, pending } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      computed(() => `/api/posts?type=blog&category=${encodeURIComponent(slug.value)}&page=1&pageSize=50`),
      { immediate: !categoryNotFound.value },
      "$te_K6XsCQt"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    watch(data, () => {
      var _a;
      items.value = Array.isArray((_a = data.value) == null ? void 0 : _a.data) ? data.value.data : [];
    }, { immediate: true });
    const metaOf = (post) => {
      let meta = post == null ? void 0 : post.metaData;
      if (typeof meta === "string") {
        try {
          meta = JSON.parse(meta);
        } catch {
          meta = {};
        }
      }
      return meta && typeof meta === "object" ? meta : {};
    };
    const tldrOf = (post) => String(metaOf(post).tldr || "");
    useCollectionPageJsonLd("panel-blog-category", {
      path: () => `/blog/category/${slug.value}`,
      itemPath: "/blog",
      name: () => categoryName.value || t("panel.blog.title"),
      description: () => categoryDescription.value || t("panel.blog.metaDesc"),
      items: computed(() => items.value.map((p) => ({ title: p.title, url: `/blog/${p.slug}` })))
    });
    useSeoMeta({
      title: () => categoryNotFound.value ? `${t("panel.blog.categoryEmpty")} - ${t("panel.blog.title")}` : `${categoryName.value} - ${t("panel.blog.title")}`,
      description: () => categoryDescription.value || t("panel.blog.metaDesc")
    });
    useHead(() => categoryNotFound.value ? { meta: [{ name: "robots", content: "noindex,follow" }] } : {});
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_3$2;
      const _component_UIcon = _sfc_main$J;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-white selection:bg-blue-100 selection:text-blue-900" }, _attrs))}><section class="bg-slate-50/60 border-b border-slate-200/80"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 sm:pt-12 sm:pb-10"><div class="mx-auto max-w-3xl text-center">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/blog"),
        class: "mb-4 inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white px-3 py-1 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:arrow-left",
              class: "h-3.5 w-3.5"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(_ctx.$t("panel.blog.title"))}`);
          } else {
            return [
              createVNode(_component_UIcon, {
                name: "ph:arrow-left",
                class: "h-3.5 w-3.5"
              }),
              createTextVNode(" " + toDisplayString(_ctx.$t("panel.blog.title")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<h1 class="mb-3 text-3xl font-bold leading-[1.2] tracking-tight text-slate-900 sm:text-4xl">${ssrInterpolate(unref(categoryName) || _ctx.$t("panel.blog.categoryEmpty"))}</h1>`);
      if (unref(categoryDescription)) {
        _push(`<p class="text-sm sm:text-base leading-relaxed text-slate-600">${ssrInterpolate(unref(categoryDescription))}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></section><section class="bg-slate-50/40"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">`);
      if (unref(pending) && unref(items).length === 0) {
        _push(`<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
        ssrRenderList(6, (i) => {
          _push(`<div class="h-64 rounded-2xl border border-slate-200/80 bg-white animate-pulse"></div>`);
        });
        _push(`<!--]--></div>`);
      } else if (unref(items).length > 0) {
        _push(`<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
        ssrRenderList(unref(items), (post) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: post.slug,
            to: unref(localePath)(`/blog/${post.slug}`),
            class: "group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-all hover:border-slate-300 hover:shadow-sm"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<div class="flex flex-grow flex-col p-6"${_scopeId}><div class="mb-4 flex items-center gap-2"${_scopeId}>`);
                if (post.createdAt) {
                  _push2(`<span class="text-xs font-medium text-gray-400"${_scopeId}>${ssrInterpolate(unref(formatDate)(post.createdAt))}</span>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div><h2 class="mb-3 text-xl font-extrabold leading-snug text-gray-900 transition-colors group-hover:text-blue-700"${_scopeId}>${ssrInterpolate(post.title)}</h2><p class="line-clamp-3 flex-grow text-sm leading-relaxed text-gray-600"${_scopeId}>${ssrInterpolate(tldrOf(post) || post.description)}</p><div class="mt-6 flex items-center gap-2 text-sm font-bold text-blue-600"${_scopeId}>${ssrInterpolate(_ctx.$t("panel.blog.readMore"))} `);
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:arrow-right-bold",
                  class: "h-4 w-4 transition-transform group-hover:translate-x-1"
                }, null, _parent2, _scopeId));
                _push2(`</div></div>`);
              } else {
                return [
                  createVNode("div", { class: "flex flex-grow flex-col p-6" }, [
                    createVNode("div", { class: "mb-4 flex items-center gap-2" }, [
                      post.createdAt ? (openBlock(), createBlock("span", {
                        key: 0,
                        class: "text-xs font-medium text-gray-400"
                      }, toDisplayString(unref(formatDate)(post.createdAt)), 1)) : createCommentVNode("", true)
                    ]),
                    createVNode("h2", { class: "mb-3 text-xl font-extrabold leading-snug text-gray-900 transition-colors group-hover:text-blue-700" }, toDisplayString(post.title), 1),
                    createVNode("p", { class: "line-clamp-3 flex-grow text-sm leading-relaxed text-gray-600" }, toDisplayString(tldrOf(post) || post.description), 1),
                    createVNode("div", { class: "mt-6 flex items-center gap-2 text-sm font-bold text-blue-600" }, [
                      createTextVNode(toDisplayString(_ctx.$t("panel.blog.readMore")) + " ", 1),
                      createVNode(_component_UIcon, {
                        name: "ph:arrow-right-bold",
                        class: "h-4 w-4 transition-transform group-hover:translate-x-1"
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
        _push(`<div class="rounded-2xl border border-slate-200/80 bg-white py-16 text-center">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:folder-open-duotone",
          class: "mx-auto mb-3.5 h-12 w-12 text-slate-300"
        }, null, _parent));
        _push(`<div class="mb-2 text-xl font-bold text-gray-900">${ssrInterpolate(_ctx.$t("panel.blog.categoryEmpty"))}</div>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/blog"),
          class: "text-blue-600 hover:text-blue-700"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("panel.blog.backToList"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("panel.blog.backToList")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      }
      _push(`</div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/panel/pages/blog/category/[slug].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_slug_-wdyKzVSl.mjs.map
