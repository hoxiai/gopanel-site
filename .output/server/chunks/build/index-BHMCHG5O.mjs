import { d as useSettings, u as useI18n, aq as useFetch, bp as resolveStrictLocalizedSetting, bm as useSeoMeta, aj as __nuxt_component_3$2, n as _sfc_main$J } from './server.mjs';
import { defineComponent, reactive, computed, ref, mergeProps, unref, withCtx, createVNode, openBlock, createBlock, toDisplayString, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr } from 'vue/server-renderer';
import { u as useLocaleRouter } from './useLocaleRouter-UBdtSMsn.mjs';
import PanelShowcase from './PanelShowcase-CLcnBL2M.mjs';
import PanelMotionShowcase from './PanelMotionShowcase-DguOoHwh.mjs';
import { F as FEATURED_ECOSYSTEM_APPS } from './showcase-media-CJICZkOz.mjs';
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

const installCommand = "bash <(curl -fsSL https://gopanel.run)";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const failedAppIcons = reactive({});
    const { localePath } = useLocaleRouter();
    const { settings, getSetting } = useSettings();
    const { t, locale } = useI18n();
    const { data: latestVersionData } = useFetch(
      "/api/panel/version",
      {
        key: "panel-latest-version",
        server: false,
        lazy: true,
        default: () => ({ version: null })
      },
      "$q6aaSW_V-o"
      /* nuxt-injected */
    );
    const latestPanelVersion = computed(() => {
      var _a;
      return ((_a = latestVersionData.value) == null ? void 0 : _a.version) || "";
    });
    const isSimplifiedZh = computed(() => String(locale.value || "").toLowerCase() === "zh");
    const siteTitle = computed(() => {
      const strictTitle = resolveStrictLocalizedSetting(settings.value, "site_title", locale.value);
      if (strictTitle) return strictTitle;
      return (isSimplifiedZh.value ? getSetting("zh_site_title") : "") || `${t("panel.home.title")} - GoPanel`;
    });
    const siteDescription = computed(() => {
      const strictDesc = resolveStrictLocalizedSetting(settings.value, "site_description", locale.value);
      if (strictDesc) return strictDesc;
      return (isSimplifiedZh.value ? getSetting("zh_site_description") : "") || t("panel.home.subtitle");
    });
    useSeoMeta({
      title: () => siteTitle.value || "GoPanel",
      description: () => siteDescription.value
    });
    const copied = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_3$2;
      const _component_UIcon = _sfc_main$J;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "relative bg-white selection:bg-blue-100 selection:text-blue-900" }, _attrs))}><section class="relative border-b border-slate-200/80 bg-gradient-to-b from-slate-50/90 via-white to-white"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-12 sm:pb-16 text-center"><div class="mx-auto max-w-3xl"><div class="mb-5 flex justify-center">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/changelog"),
        class: "inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3 py-1 text-xs font-medium text-slate-600 hover:border-slate-300 hover:text-slate-900 transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true"${_scopeId}></span>`);
            if (unref(latestPanelVersion)) {
              _push2(`<span class="font-mono font-semibold text-slate-900"${_scopeId}>v${ssrInterpolate(unref(latestPanelVersion))}</span>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(latestPanelVersion)) {
              _push2(`<span class="text-slate-300" aria-hidden="true"${_scopeId}>\xB7</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("panel.home.badge"))}</span>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:arrow-right-bold",
              class: "w-3 h-3 text-slate-400 shrink-0"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode("span", {
                class: "h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0",
                "aria-hidden": "true"
              }),
              unref(latestPanelVersion) ? (openBlock(), createBlock("span", {
                key: 0,
                class: "font-mono font-semibold text-slate-900"
              }, "v" + toDisplayString(unref(latestPanelVersion)), 1)) : createCommentVNode("", true),
              unref(latestPanelVersion) ? (openBlock(), createBlock("span", {
                key: 1,
                class: "text-slate-300",
                "aria-hidden": "true"
              }, "\xB7")) : createCommentVNode("", true),
              createVNode("span", null, toDisplayString(_ctx.$t("panel.home.badge")), 1),
              createVNode(_component_UIcon, {
                name: "ph:arrow-right-bold",
                class: "w-3 h-3 text-slate-400 shrink-0"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><h1 class="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.15] mb-4">${ssrInterpolate(_ctx.$t("panel.home.title"))}</h1><p class="text-base sm:text-lg leading-relaxed text-slate-600 max-w-2xl mx-auto mb-7">${ssrInterpolate(_ctx.$t("panel.home.subtitle"))}</p><div class="flex flex-col sm:flex-row items-center justify-center gap-3"><button type="button" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer"><span>${ssrInterpolate(_ctx.$t("panel.home.ctaInstall"))}</span>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:arrow-down-bold",
        class: "w-3.5 h-3.5"
      }, null, _parent));
      _push(`</button><button type="button" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 text-sm font-semibold transition-colors cursor-pointer"><span>${ssrInterpolate(_ctx.$t("panel.home.ctaDemo"))}</span>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:arrow-up-right-bold",
        class: "w-3.5 h-3.5 text-slate-400"
      }, null, _parent));
      _push(`</button></div><div class="mt-5 max-w-xl mx-auto"><div class="flex items-center justify-between gap-3 rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-left"><div class="flex items-center gap-2 min-w-0 font-mono text-xs sm:text-[13px] text-slate-200 overflow-x-auto"><span class="text-emerald-400 font-semibold select-none shrink-0">$</span><code class="whitespace-nowrap">${ssrInterpolate(installCommand)}</code></div><button type="button" class="shrink-0 inline-flex items-center gap-1.5 h-7 px-2.5 rounded-md bg-white/10 hover:bg-white/15 text-xs font-medium text-slate-200 transition-colors cursor-pointer">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: unref(copied) ? "ph:check-bold" : "ph:copy-bold",
        class: ["w-3.5 h-3.5", unref(copied) ? "text-emerald-400" : "text-slate-300"]
      }, null, _parent));
      _push(`<span>${ssrInterpolate(unref(copied) ? _ctx.$t("panel.common.copied") : _ctx.$t("panel.common.copy"))}</span></button></div></div></div><div class="mt-10 sm:mt-12 relative">`);
      _push(ssrRenderComponent(PanelShowcase, null, null, _parent));
      _push(`</div></div></section><section class="bg-slate-50/70 py-10 border-b border-slate-200/80"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><dl class="grid grid-cols-2 gap-x-6 gap-y-8 text-center lg:grid-cols-4"><div class="mx-auto flex max-w-xs flex-col gap-y-1"><dt class="text-xs sm:text-sm text-slate-500">${ssrInterpolate(_ctx.$t("panel.home.statsNodes"))}</dt><dd class="order-first font-mono text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Apache-2.0</dd></div><div class="mx-auto flex max-w-xs flex-col gap-y-1"><dt class="text-xs sm:text-sm text-slate-500">${ssrInterpolate(_ctx.$t("panel.home.statsPipelines"))}</dt><dd class="order-first font-mono text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Rootless</dd></div><div class="mx-auto flex max-w-xs flex-col gap-y-1"><dt class="text-xs sm:text-sm text-slate-500">${ssrInterpolate(_ctx.$t("panel.home.statsApps"))}</dt><dd class="order-first font-mono text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">260+</dd></div><div class="mx-auto flex max-w-xs flex-col gap-y-1"><dt class="text-xs sm:text-sm text-slate-500">${ssrInterpolate(_ctx.$t("panel.home.statsCerts"))}</dt><dd class="order-first font-mono text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">ACME</dd></div></dl></div></section><section class="bg-white py-14 sm:py-16 border-b border-slate-200/80"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="grid grid-cols-1 md:grid-cols-2 gap-6"><div class="rounded-2xl border border-slate-200/80 bg-slate-50/40 p-6 sm:p-7"><div class="flex items-start gap-4"><div class="w-10 h-10 rounded-xl bg-white border border-slate-200/90 flex items-center justify-center shrink-0">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:shield-check-duotone",
        class: "w-5 h-5 text-blue-600"
      }, null, _parent));
      _push(`</div><div class="flex-1 min-w-0"><h2 class="text-lg font-bold tracking-tight text-slate-900 mb-1.5">${ssrInterpolate(_ctx.$t("panel.home.card1Title"))}</h2><p class="text-sm text-slate-600 leading-relaxed mb-4">${ssrInterpolate(_ctx.$t("panel.home.card1Desc"))}</p><ul class="space-y-2 text-sm text-slate-700"><li class="flex items-start gap-2">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:check-circle-fill",
        class: "w-4 h-4 text-blue-600 shrink-0 mt-0.5"
      }, null, _parent));
      _push(`<span>${ssrInterpolate(_ctx.$t("panel.home.card1Items[0]"))}</span></li><li class="flex items-start gap-2">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:check-circle-fill",
        class: "w-4 h-4 text-blue-600 shrink-0 mt-0.5"
      }, null, _parent));
      _push(`<span>${ssrInterpolate(_ctx.$t("panel.home.card1Items[1]"))}</span></li><li class="flex items-start gap-2">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:check-circle-fill",
        class: "w-4 h-4 text-blue-600 shrink-0 mt-0.5"
      }, null, _parent));
      _push(`<span>${ssrInterpolate(_ctx.$t("panel.home.card1Items[2]"))}</span></li></ul></div></div></div><div class="rounded-2xl border border-slate-200/80 bg-slate-50/40 p-6 sm:p-7"><div class="flex items-start gap-4"><div class="w-10 h-10 rounded-xl bg-white border border-slate-200/90 flex items-center justify-center shrink-0">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:magic-wand-duotone",
        class: "w-5 h-5 text-blue-600"
      }, null, _parent));
      _push(`</div><div class="flex-1 min-w-0"><h2 class="text-lg font-bold tracking-tight text-slate-900 mb-1.5">${ssrInterpolate(_ctx.$t("panel.home.card2Title"))}</h2><p class="text-sm text-slate-600 leading-relaxed mb-4">${ssrInterpolate(_ctx.$t("panel.home.card2Desc"))}</p><ul class="space-y-2 text-sm text-slate-700"><li class="flex items-start gap-2">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:check-circle-fill",
        class: "w-4 h-4 text-blue-600 shrink-0 mt-0.5"
      }, null, _parent));
      _push(`<span>${ssrInterpolate(_ctx.$t("panel.home.card2Items[0]"))}</span></li><li class="flex items-start gap-2">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:check-circle-fill",
        class: "w-4 h-4 text-blue-600 shrink-0 mt-0.5"
      }, null, _parent));
      _push(`<span>${ssrInterpolate(_ctx.$t("panel.home.card2Items[1]"))}</span></li><li class="flex items-start gap-2">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:check-circle-fill",
        class: "w-4 h-4 text-blue-600 shrink-0 mt-0.5"
      }, null, _parent));
      _push(`<span>${ssrInterpolate(_ctx.$t("panel.home.card2Items[2]"))}</span></li></ul></div></div></div></div></div></section>`);
      _push(ssrRenderComponent(PanelMotionShowcase, null, null, _parent));
      _push(`<section class="bg-white py-14 sm:py-16 border-b border-slate-200/80"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3">${ssrInterpolate(_ctx.$t("panel.home.appStoreTitle"))}</h2><p class="text-sm sm:text-base text-slate-600 mb-10 max-w-2xl mx-auto">${ssrInterpolate(_ctx.$t("panel.home.appStoreDesc"))}</p><div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5"><!--[-->`);
      ssrRenderList(unref(FEATURED_ECOSYSTEM_APPS), (app) => {
        _push(`<div class="bg-slate-50/50 hover:bg-white p-4 rounded-xl border border-slate-200/80 hover:border-slate-300 transition-colors flex flex-col items-center justify-center gap-2.5"><div class="w-10 h-10 bg-white rounded-lg border border-slate-200/80 flex items-center justify-center p-1.5">`);
        if (!unref(failedAppIcons)[app.id]) {
          _push(`<img${ssrRenderAttr("src", app.icon)}${ssrRenderAttr("alt", app.name)} width="24" height="24" loading="lazy" decoding="async" class="w-6 h-6 object-contain">`);
        } else {
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:cube-duotone",
            class: "w-5 h-5 text-slate-400"
          }, null, _parent));
        }
        _push(`</div><div class="space-y-0.5"><div class="font-semibold text-slate-800 text-sm">${ssrInterpolate(app.name)}</div><div class="text-[11px] text-slate-400">${ssrInterpolate(_ctx.$t(`panel.home.appCategories.${app.categoryKey}`))}</div></div></div>`);
      });
      _push(`<!--]--></div></div></section><section id="features" class="bg-slate-50/50 py-14 sm:py-16 border-b border-slate-200/80"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="mx-auto max-w-2xl text-center mb-10 sm:mb-12"><h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3">${ssrInterpolate(_ctx.$t("panel.home.featuresTitle"))}</h2><p class="text-sm sm:text-base text-slate-600 leading-relaxed">${ssrInterpolate(_ctx.$t("panel.home.featuresDesc"))}</p></div><div class="grid grid-cols-1 md:grid-cols-2 gap-5"><div class="flex gap-4 p-6 rounded-2xl bg-white border border-slate-200/80 hover:border-slate-300 transition-colors"><div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 border border-slate-200/80">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:globe-hemisphere-west-duotone",
        class: "w-5 h-5 text-blue-600"
      }, null, _parent));
      _push(`</div><div class="min-w-0"><h3 class="text-base font-bold text-slate-900 mb-1.5">${ssrInterpolate(_ctx.$t("panel.home.f1Title"))}</h3><p class="text-sm text-slate-600 leading-relaxed">${ssrInterpolate(_ctx.$t("panel.home.f1Desc"))}</p></div></div><div class="flex gap-4 p-6 rounded-2xl bg-white border border-slate-200/80 hover:border-slate-300 transition-colors"><div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 border border-slate-200/80">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:storefront-duotone",
        class: "w-5 h-5 text-blue-600"
      }, null, _parent));
      _push(`</div><div class="min-w-0"><h3 class="text-base font-bold text-slate-900 mb-1.5">${ssrInterpolate(_ctx.$t("panel.home.f2Title"))}</h3><p class="text-sm text-slate-600 leading-relaxed">${ssrInterpolate(_ctx.$t("panel.home.f2Desc"))}</p></div></div><div class="flex gap-4 p-6 rounded-2xl bg-white border border-slate-200/80 hover:border-slate-300 transition-colors"><div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 border border-slate-200/80">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:magic-wand-duotone",
        class: "w-5 h-5 text-blue-600"
      }, null, _parent));
      _push(`</div><div class="min-w-0"><h3 class="text-base font-bold text-slate-900 mb-1.5">${ssrInterpolate(_ctx.$t("panel.home.f3Title"))}</h3><p class="text-sm text-slate-600 leading-relaxed">${ssrInterpolate(_ctx.$t("panel.home.f3Desc"))}</p></div></div><div class="flex gap-4 p-6 rounded-2xl bg-white border border-slate-200/80 hover:border-slate-300 transition-colors"><div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 border border-slate-200/80">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:shield-check-duotone",
        class: "w-5 h-5 text-blue-600"
      }, null, _parent));
      _push(`</div><div class="min-w-0"><h3 class="text-base font-bold text-slate-900 mb-1.5">${ssrInterpolate(_ctx.$t("panel.home.f4Title"))}</h3><p class="text-sm text-slate-600 leading-relaxed">${ssrInterpolate(_ctx.$t("panel.home.f4Desc"))}</p></div></div></div></div></section><section id="install" class="bg-white py-14 sm:py-16 scroll-mt-20"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="mx-auto max-w-2xl text-center mb-10 sm:mb-12"><h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3">${ssrInterpolate(_ctx.$t("panel.home.installTitleA"))} <span class="text-blue-600">${ssrInterpolate(_ctx.$t("panel.home.installTitleB"))}</span></h2><p class="text-sm sm:text-base text-slate-600">${ssrInterpolate(_ctx.$t("panel.home.installDesc"))}</p></div><div class="max-w-4xl mx-auto space-y-6"><div class="flex gap-4 sm:gap-5 rounded-2xl border border-slate-200/80 bg-slate-50/40 p-5 sm:p-6"><div class="shrink-0"><div class="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-mono font-bold text-xs">1</div></div><div class="min-w-0"><div class="text-base font-bold text-slate-900 mb-1.5">${ssrInterpolate(_ctx.$t("panel.home.step1Title"))}</div><div class="text-sm text-slate-600 leading-relaxed">${ssrInterpolate(_ctx.$t("panel.home.step1Desc"))}</div><div class="mt-2 text-xs text-slate-500 font-mono">${ssrInterpolate(_ctx.$t("panel.home.step1Note"))}</div></div></div><div class="flex gap-4 sm:gap-5 rounded-2xl border border-slate-200/80 bg-slate-50/40 p-5 sm:p-6"><div class="shrink-0"><div class="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-mono font-bold text-xs">2</div></div><div class="w-full min-w-0"><div class="text-base font-bold text-slate-900 mb-1.5">${ssrInterpolate(_ctx.$t("panel.home.step2Title"))}</div><div class="text-sm text-slate-600 leading-relaxed mb-4">${ssrInterpolate(_ctx.$t("panel.home.step2Desc"))}</div><div class="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden"><div class="bg-slate-900/90 px-4 py-2.5 flex items-center gap-2 border-b border-slate-800"><div class="w-2.5 h-2.5 rounded-full bg-slate-600"></div><div class="w-2.5 h-2.5 rounded-full bg-slate-600"></div><div class="w-2.5 h-2.5 rounded-full bg-slate-600"></div><span class="ml-2 text-xs text-slate-400 font-mono">bash</span><div class="ml-auto flex items-center gap-2"><button type="button" class="text-xs text-slate-300 hover:text-white transition-colors flex items-center gap-1 px-2 py-1 rounded-md hover:bg-white/10 cursor-pointer">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: unref(copied) ? "ph:check-bold" : "ph:copy-bold",
        class: "w-3.5 h-3.5"
      }, null, _parent));
      _push(` ${ssrInterpolate(unref(copied) ? _ctx.$t("panel.common.copied") : _ctx.$t("panel.common.copy"))}</button></div></div><div class="px-4 py-4 font-mono text-xs sm:text-sm text-slate-200 overflow-x-auto"><span class="text-emerald-400 font-bold select-none mr-2">$</span>${ssrInterpolate(installCommand)}</div></div><div class="mt-3 text-xs text-slate-500">${ssrInterpolate(_ctx.$t("panel.home.step2Note"))}</div></div></div><div class="flex gap-4 sm:gap-5 rounded-2xl border border-slate-200/80 bg-slate-50/40 p-5 sm:p-6"><div class="shrink-0"><div class="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-mono font-bold text-xs">3</div></div><div class="min-w-0"><div class="text-base font-bold text-slate-900 mb-1.5">${ssrInterpolate(_ctx.$t("panel.home.step3Title"))}</div><div class="text-sm text-slate-600 leading-relaxed">${ssrInterpolate(_ctx.$t("panel.home.step3Desc"))}</div></div></div><div class="pt-2 text-center">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/docs/install"),
        class: "inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("panel.home.ctaMore"))}</span>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:arrow-right-bold",
              class: "w-3.5 h-3.5"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode("span", null, toDisplayString(_ctx.$t("panel.home.ctaMore")), 1),
              createVNode(_component_UIcon, {
                name: "ph:arrow-right-bold",
                class: "w-3.5 h-3.5"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/panel/pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-BHMCHG5O.mjs.map
