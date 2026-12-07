import { D as useLocaleRouter, u as useI18n$1, bA as useSeoMeta, k as useFormatTime, x as useFetch, d as _sfc_main$X, i as _sfc_main$10 } from './server.mjs';
import { defineComponent, computed, ref, mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderAttr } from 'vue/server-renderer';
import '../nitro/nitro.mjs';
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
import 'vue-router';
import '@iconify/vue';
import '@iconify/utils/lib/css/icon';
import 'perfect-debounce';
import 'tailwind-variants';
import '@vue/shared';
import 'embla-carousel-vue';
import 'aria-hidden';
import '@floating-ui/vue';
import '@tanstack/vue-table';
import '@tanstack/vue-virtual';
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
  __name: "changelog",
  __ssrInlineRender: true,
  setup(__props) {
    const { localePath } = useLocaleRouter();
    const { t, locale } = useI18n$1();
    useSeoMeta({
      title: () => t("panel.changelog.metaTitle"),
      description: () => t("panel.changelog.metaDesc")
    });
    const { formatDateTime } = useFormatTime();
    const { data, pending, error, refresh } = useFetch(
      "/api/panel/changelog",
      {
        query: { lang: locale }
      },
      "$-m3V3KPRO7"
      /* nuxt-injected */
    );
    const items = computed(() => {
      var _a;
      return (_a = data.value) != null ? _a : [];
    });
    const errorMessage = computed(() => error.value ? t("panel.changelog.loadFailed") : "");
    const openId = ref(null);
    const copied = ref(false);
    const copyText = async (text) => {
      return;
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UButton = _sfc_main$X;
      const _component_UIcon = _sfc_main$10;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-white selection:bg-blue-100" }, _attrs))}><section class="max-w-[1400px] mx-auto px-6 pt-16 pb-10 lg:pb-16"><div class="mx-auto max-w-4xl text-center"><div class="mb-8 flex justify-center"><div class="relative rounded-full px-4 py-1.5 text-sm font-medium leading-6 text-blue-600 bg-blue-50 ring-1 ring-blue-500/20 hover:bg-blue-100 transition-colors flex items-center gap-2">${ssrInterpolate(_ctx.$t("panel.changelog.badge"))}</div></div><h1 class="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-6xl mb-6 leading-[1.1]">${ssrInterpolate(_ctx.$t("panel.changelog.title"))}</h1><p class="text-lg text-gray-600 leading-relaxed">${ssrInterpolate(_ctx.$t("panel.changelog.subtitle"))}</p></div></section><section class="bg-gray-50 border-y border-gray-100"><div class="max-w-[1400px] mx-auto px-6 py-16"><div class="grid grid-cols-1 lg:grid-cols-12 gap-10"><aside class="lg:col-span-4"><div class="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 sticky top-24"><div class="text-lg font-bold text-gray-900 mb-2">${ssrInterpolate(_ctx.$t("panel.changelog.noteTitle"))}</div><div class="text-sm text-gray-600 leading-relaxed">${ssrInterpolate(_ctx.$t("panel.changelog.notePrefix"))} ${ssrInterpolate(_ctx.$t("panel.changelog.noteSuffix"))}</div><div class="mt-8 pt-6 border-t border-gray-100"><div class="text-sm font-bold text-gray-900 mb-3">${ssrInterpolate(_ctx.$t("panel.changelog.shortcuts"))}</div><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">`);
      _push(ssrRenderComponent(_component_UButton, {
        to: unref(localePath)("/docs"),
        size: "lg",
        class: "rounded-xl bg-white text-blue-600 border border-blue-600 hover:bg-blue-700 hover:text-white transition-all font-bold justify-center"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("panel.changelog.docsBtn"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("panel.changelog.docsBtn")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UButton, {
        to: unref(localePath)("/licenses"),
        size: "lg",
        class: "rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20 transition-all font-bold justify-center"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("panel.changelog.licensesBtn"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("panel.changelog.licensesBtn")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div></aside><main class="lg:col-span-8"><div class="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 sm:p-10"><div class="flex items-center justify-between gap-4 mb-8"><div><div class="text-xl font-extrabold text-gray-900">${ssrInterpolate(_ctx.$t("panel.changelog.versionList"))}</div><div class="text-sm text-gray-500 mt-1">${ssrInterpolate(_ctx.$t("panel.changelog.recentCount", { count: unref(items).length }))}</div></div>`);
      _push(ssrRenderComponent(_component_UButton, {
        variant: "outline",
        size: "lg",
        class: "rounded-xl border-gray-200 bg-white hover:bg-gray-50 font-semibold",
        loading: unref(pending),
        onClick: ($event) => unref(refresh)()
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("panel.changelog.refresh"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("panel.changelog.refresh")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      if (unref(errorMessage)) {
        _push(`<div class="mb-6 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl p-4">${ssrInterpolate(unref(errorMessage))}</div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(pending) && unref(items).length === 0) {
        _push(`<div class="space-y-4"><!--[-->`);
        ssrRenderList(5, (i) => {
          _push(`<div class="h-24 rounded-2xl bg-gray-50 border border-gray-100 animate-pulse"></div>`);
        });
        _push(`<!--]--></div>`);
      } else if (!unref(error)) {
        _push(`<div class="space-y-4"><!--[-->`);
        ssrRenderList(unref(items), (release) => {
          _push(`<div class="rounded-2xl border border-gray-100 bg-gray-50 hover:bg-blue-50/40 transition-colors overflow-hidden"><button type="button" class="w-full text-left p-6 flex items-start justify-between gap-6"${ssrRenderAttr("aria-expanded", unref(openId) === release.id)}><div class="min-w-0"><div class="flex items-center gap-2 mb-2"><span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-white border border-gray-100 text-gray-600">${ssrInterpolate(unref(formatDateTime)(release.releasedAt))}</span><span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-600/10 text-blue-700 border border-blue-600/10"> v${ssrInterpolate(release.version)}</span></div><div class="text-lg font-extrabold text-gray-900 truncate">${ssrInterpolate(release.title || _ctx.$t("panel.changelog.defaultTitle"))}</div>`);
          if (release.summary) {
            _push(`<div class="text-sm text-gray-600 mt-2 line-clamp-2">${ssrInterpolate(release.summary)}</div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div><div class="shrink-0 text-gray-400 mt-1">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:caret-down-bold",
            class: ["w-5 h-5 transition-transform", unref(openId) === release.id ? "rotate-180" : ""]
          }, null, _parent));
          _push(`</div></button>`);
          if (unref(openId) === release.id) {
            _push(`<div class="px-6 pb-6"><div class="bg-white border border-gray-100 rounded-2xl p-6 text-sm text-gray-700 whitespace-pre-wrap break-words">${ssrInterpolate(release.content || _ctx.$t("panel.changelog.noDetail"))}</div><div class="mt-4 flex items-center justify-end gap-4"><div class="flex items-center gap-2">`);
            if (release.content) {
              _push(ssrRenderComponent(_component_UButton, {
                size: "sm",
                variant: "outline",
                class: "rounded-lg border-gray-200 bg-white hover:bg-gray-50 font-semibold",
                onClick: ($event) => copyText(release.content)
              }, {
                default: withCtx((_, _push2, _parent2, _scopeId) => {
                  if (_push2) {
                    _push2(`${ssrInterpolate(_ctx.$t("panel.changelog.copyDetail"))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(_ctx.$t("panel.changelog.copyDetail")), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent));
            } else {
              _push(`<!---->`);
            }
            _push(`</div></div>`);
            if (unref(copied)) {
              _push(`<div class="mt-2 text-xs text-emerald-600 font-semibold">${ssrInterpolate(_ctx.$t("panel.common.copied"))}</div>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        });
        _push(`<!--]-->`);
        if (unref(items).length === 0) {
          _push(`<div class="text-center py-16">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:note-pencil-duotone",
            class: "w-14 h-14 text-gray-300 mx-auto mb-4"
          }, null, _parent));
          _push(`<div class="text-xl font-bold text-gray-900 mb-2">${ssrInterpolate(_ctx.$t("panel.changelog.emptyTitle"))}</div><div class="text-gray-500">${ssrInterpolate(_ctx.$t("panel.changelog.emptyDesc"))}</div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></main></div></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/panel/pages/changelog.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=changelog-BNihc7id.mjs.map
