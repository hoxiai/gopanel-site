import { v as useLocaleRouter, u as useI18n, bs as useSeoMeta, af as useFormatTime, av as useFetch, n as _sfc_main$11, e as _sfc_main$Y } from './server.mjs';
import { defineComponent, withAsyncContext, computed, ref, watch, mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderAttr } from 'vue/server-renderer';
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

const CHANGE_CATEGORY_ORDER = [
  "feat",
  "fix",
  "perf",
  "ui",
  "security",
  "breaking",
  "ops",
  "other"
];
function countReleaseCategories(entries) {
  const counts = {
    all: entries.length,
    feat: 0,
    fix: 0,
    perf: 0,
    ui: 0,
    ops: 0,
    security: 0,
    breaking: 0,
    other: 0
  };
  for (const entry of entries) {
    for (const item of entry.items) {
      counts[item.type] += 1;
    }
  }
  return counts;
}
function filterPanelReleases(entries, options) {
  const byApp = options.app === "all" ? entries : entries.filter((entry) => entry.appKey === options.app);
  if (options.category === "all") {
    return byApp.map((entry) => ({
      ...entry,
      filteredItems: entry.items
    }));
  }
  return byApp.map((entry) => ({
    ...entry,
    filteredItems: entry.items.filter((item) => item.type === options.category)
  })).filter((entry) => entry.filteredItems.length > 0);
}
const PAGE_SIZE = 12;
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "changelog",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { localePath } = useLocaleRouter();
    const { t, locale } = useI18n();
    useSeoMeta({
      title: () => t("panel.changelog.metaTitle"),
      description: () => t("panel.changelog.metaDesc")
    });
    const { formatDateTime } = useFormatTime();
    const { data, pending, error, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      "/api/panel/changelog",
      {
        query: { lang: locale }
      },
      "$EJsud34_sb"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    const allReleases = computed(() => {
      var _a;
      return (_a = data.value) != null ? _a : [];
    });
    const errorMessage = computed(() => error.value ? t("panel.changelog.loadFailed") : "");
    const activeApp = ref("all");
    const activeCategory = ref("all");
    const visibleLimit = ref(PAGE_SIZE);
    watch([activeApp, activeCategory, locale], () => {
      visibleLimit.value = PAGE_SIZE;
    });
    watch(activeApp, () => {
      if (activeCategory.value !== "all" && categoryCounts.value[activeCategory.value] === 0) {
        activeCategory.value = "all";
      }
    });
    const latestPanel = computed(() => {
      var _a;
      return (_a = allReleases.value.find((r) => r.appKey === "gopanel")) != null ? _a : null;
    });
    const latestAgent = computed(() => {
      var _a;
      return (_a = allReleases.value.find((r) => r.appKey === "gp-agent")) != null ? _a : null;
    });
    const panelCount = computed(() => allReleases.value.filter((r) => r.appKey === "gopanel").length);
    const agentCount = computed(() => allReleases.value.filter((r) => r.appKey === "gp-agent").length);
    const appLabel = (appKey) => appKey === "gp-agent" ? t("panel.changelog.appAgent") : t("panel.changelog.appPanel");
    const categoryLabel = (category) => {
      switch (category) {
        case "feat":
          return t("panel.changelog.types.feat");
        case "fix":
          return t("panel.changelog.types.fix");
        case "perf":
          return t("panel.changelog.types.perf");
        case "ui":
          return t("panel.changelog.types.ui");
        case "security":
          return t("panel.changelog.types.security");
        case "breaking":
          return t("panel.changelog.types.breaking");
        case "ops":
          return t("panel.changelog.types.ops");
        default:
          return t("panel.changelog.types.other");
      }
    };
    const categoryBadgeClass = (category) => {
      switch (category) {
        case "feat":
          return "bg-emerald-100 text-emerald-800";
        case "fix":
          return "bg-sky-100 text-sky-800";
        case "perf":
          return "bg-amber-100 text-amber-800";
        case "ui":
          return "bg-purple-100 text-purple-800";
        case "security":
          return "bg-rose-100 text-rose-800";
        case "breaking":
          return "bg-red-100 text-red-800";
        case "ops":
          return "bg-slate-200/80 text-slate-700";
        default:
          return "bg-gray-200/80 text-gray-700";
      }
    };
    const appTabs = computed(() => [
      { key: "all", label: t("panel.changelog.filterAllApps"), count: allReleases.value.length },
      { key: "gopanel", label: t("panel.changelog.appPanel"), count: panelCount.value },
      { key: "gp-agent", label: t("panel.changelog.appAgent"), count: agentCount.value }
    ]);
    const appScopedReleases = computed(
      () => activeApp.value === "all" ? allReleases.value : allReleases.value.filter((r) => r.appKey === activeApp.value)
    );
    const categoryCounts = computed(() => countReleaseCategories(appScopedReleases.value));
    const categoryTabs = computed(() => {
      const tabs = [
        { key: "all", label: t("panel.changelog.filterAllTypes"), count: categoryCounts.value.all }
      ];
      for (const cat of CHANGE_CATEGORY_ORDER) {
        if (categoryCounts.value[cat] > 0) {
          tabs.push({ key: cat, label: categoryLabel(cat), count: categoryCounts.value[cat] });
        }
      }
      return tabs;
    });
    const filteredReleases = computed(
      () => filterPanelReleases(allReleases.value, {
        app: activeApp.value,
        category: activeCategory.value
      })
    );
    const visibleReleases = computed(() => filteredReleases.value.slice(0, visibleLimit.value));
    const hasMore = computed(() => visibleReleases.value.length < filteredReleases.value.length);
    const hasActiveFilters = computed(() => activeApp.value !== "all" || activeCategory.value !== "all");
    const resetFilters = () => {
      activeApp.value = "all";
      activeCategory.value = "all";
    };
    const copiedId = ref(null);
    const copyRelease = async (release) => {
      return;
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UIcon = _sfc_main$11;
      const _component_UButton = _sfc_main$Y;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-white selection:bg-blue-100" }, _attrs))}><section class="relative overflow-hidden border-b border-gray-100"><div class="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-blue-50/70 via-white to-white"></div><div class="max-w-[1400px] mx-auto px-6 pt-16 pb-12 lg:pb-16"><div class="mx-auto max-w-4xl text-center"><div class="mb-6 flex justify-center"><div class="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold leading-6 text-blue-700 bg-blue-50 ring-1 ring-blue-500/20">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:clock-counter-clockwise-duotone",
        class: "w-4 h-4 text-blue-600"
      }, null, _parent));
      _push(`<span>${ssrInterpolate(_ctx.$t("panel.changelog.badge"))}</span></div></div><h1 class="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-6xl mb-6 leading-[1.1]">${ssrInterpolate(_ctx.$t("panel.changelog.title"))}</h1><p class="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">${ssrInterpolate(_ctx.$t("panel.changelog.subtitle"))}</p>`);
      if (unref(allReleases).length > 0) {
        _push(`<div class="mt-8 flex flex-wrap items-center justify-center gap-2.5">`);
        if (unref(latestPanel)) {
          _push(`<span class="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/90 px-4 py-1.5 text-xs font-semibold text-blue-800"><span class="relative flex h-2 w-2"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span></span><span class="text-blue-600">${ssrInterpolate(_ctx.$t("panel.changelog.latestPanelLabel"))}</span><span class="font-mono font-extrabold text-blue-900">${ssrInterpolate(unref(latestPanel).tagName)}</span></span>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(latestAgent)) {
          _push(`<span class="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-4 py-1.5 text-xs font-semibold text-indigo-800">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:cpu-duotone",
            class: "w-3.5 h-3.5 text-indigo-600"
          }, null, _parent));
          _push(`<span class="text-indigo-600">${ssrInterpolate(_ctx.$t("panel.changelog.latestAgentLabel"))}</span><span class="font-mono font-extrabold text-indigo-900">${ssrInterpolate(unref(latestAgent).tagName)}</span></span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<span class="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-4 py-1.5 text-xs font-semibold text-gray-600">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:package-duotone",
          class: "w-3.5 h-3.5 text-gray-400"
        }, null, _parent));
        _push(`<span>${ssrInterpolate(_ctx.$t("panel.changelog.recentCount", { count: unref(allReleases).length }))}</span></span></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></section><section class="bg-gray-50/80"><div class="max-w-[1400px] mx-auto px-6 py-14 lg:py-16"><div class="grid grid-cols-1 lg:grid-cols-12 gap-10"><aside class="lg:col-span-4"><div class="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 sticky top-24 space-y-6"><div><div class="text-lg font-bold text-gray-900 mb-2">${ssrInterpolate(_ctx.$t("panel.changelog.noteTitle"))}</div><p class="text-sm text-gray-600 leading-relaxed">${ssrInterpolate(_ctx.$t("panel.changelog.notePrefix"))} ${ssrInterpolate(_ctx.$t("panel.changelog.noteSuffix"))}</p></div><div class="grid grid-cols-2 gap-3"><div class="rounded-2xl bg-gray-50 border border-gray-100 p-4"><div class="text-[11px] font-semibold text-gray-500">${ssrInterpolate(_ctx.$t("panel.changelog.latestPanelLabel"))}</div><div class="mt-1 font-mono text-base font-extrabold text-gray-900 truncate">${ssrInterpolate(unref(latestPanel) ? unref(latestPanel).tagName : "-")}</div></div><div class="rounded-2xl bg-gray-50 border border-gray-100 p-4"><div class="text-[11px] font-semibold text-gray-500">${ssrInterpolate(unref(latestAgent) ? _ctx.$t("panel.changelog.latestAgentLabel") : _ctx.$t("panel.changelog.totalReleasesLabel"))}</div><div class="mt-1 font-mono text-base font-extrabold text-gray-900 truncate">${ssrInterpolate(unref(latestAgent) ? unref(latestAgent).tagName : unref(allReleases).length)}</div></div></div><div class="pt-6 border-t border-gray-100"><div class="text-sm font-bold text-gray-900 mb-3">${ssrInterpolate(_ctx.$t("panel.changelog.shortcuts"))}</div><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">`);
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
      _push(`<a href="https://github.com/hoxiai/gopanel/releases" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:border-gray-300 hover:bg-white transition-colors">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:github-logo-bold",
        class: "w-4 h-4"
      }, null, _parent));
      _push(`<span>${ssrInterpolate(_ctx.$t("panel.changelog.githubReleasesBtn"))}</span>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:arrow-square-out-bold",
        class: "w-3.5 h-3.5 text-gray-400"
      }, null, _parent));
      _push(`</a></div></div></div></aside><div class="lg:col-span-8"><div class="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8 lg:p-10"><div class="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-gray-100"><div><div class="text-xl font-extrabold text-gray-900">${ssrInterpolate(_ctx.$t("panel.changelog.versionList"))}</div><div class="text-sm text-gray-500 mt-1">${ssrInterpolate(_ctx.$t("panel.changelog.recentCount", { count: unref(filteredReleases).length }))}</div></div>`);
      _push(ssrRenderComponent(_component_UButton, {
        variant: "outline",
        size: "md",
        icon: "ph:arrows-clockwise-bold",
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
      if (unref(allReleases).length > 0) {
        _push(`<div class="mt-6 space-y-3">`);
        if (unref(panelCount) > 0 && unref(agentCount) > 0) {
          _push(`<div class="flex flex-wrap items-center gap-2"><!--[-->`);
          ssrRenderList(unref(appTabs), (tab) => {
            _push(`<button type="button" class="${ssrRenderClass([unref(activeApp) === tab.key ? "bg-gray-900 text-white shadow-sm" : "bg-gray-100 text-gray-600 hover:bg-gray-200/80", "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer"])}"><span>${ssrInterpolate(tab.label)}</span><span class="${ssrRenderClass([unref(activeApp) === tab.key ? "bg-white/20 text-white" : "bg-white text-gray-600", "rounded-full px-1.5 py-0.5 text-[10px] font-mono"])}">${ssrInterpolate(tab.count)}</span></button>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(categoryTabs).length > 1) {
          _push(`<div class="flex flex-wrap items-center gap-2"><!--[-->`);
          ssrRenderList(unref(categoryTabs), (chip) => {
            _push(`<button type="button" class="${ssrRenderClass([unref(activeCategory) === chip.key ? "border-blue-600 bg-blue-600 text-white shadow-sm" : "border-gray-200 bg-white text-gray-600 hover:border-blue-200 hover:bg-blue-50/50 hover:text-blue-700", "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer"])}"><span>${ssrInterpolate(chip.label)}</span><span class="${ssrRenderClass([unref(activeCategory) === chip.key ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500", "rounded-md px-1.5 py-0.5 text-[10px] font-mono"])}">${ssrInterpolate(chip.count)}</span></button>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(errorMessage)) {
        _push(`<div class="mt-6 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl p-4">${ssrInterpolate(unref(errorMessage))}</div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(pending) && unref(allReleases).length === 0) {
        _push(`<div class="mt-8 space-y-5"><!--[-->`);
        ssrRenderList(4, (i) => {
          _push(`<div class="h-36 rounded-2xl bg-gray-50 border border-gray-100 animate-pulse"></div>`);
        });
        _push(`<!--]--></div>`);
      } else if (!unref(error) && unref(visibleReleases).length > 0) {
        _push(`<div class="mt-8 space-y-5"><!--[-->`);
        ssrRenderList(unref(visibleReleases), (release, index) => {
          _push(`<article class="${ssrRenderClass([index === 0 && !unref(hasActiveFilters) ? "border-blue-200 bg-blue-50/25 shadow-sm" : "border-gray-100 bg-gray-50/70 hover:border-gray-200 hover:bg-white hover:shadow-sm", "rounded-2xl border p-6 transition-all"])}"><div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-100"><div class="flex flex-wrap items-center gap-2"><span class="${ssrRenderClass([release.appKey === "gp-agent" ? "bg-indigo-600 text-white" : "bg-blue-600 text-white", "inline-flex items-center rounded-lg px-2.5 py-1 font-mono text-xs font-extrabold"])}">${ssrInterpolate(release.tagName)}</span><span class="${ssrRenderClass([release.appKey === "gp-agent" ? "bg-indigo-50 text-indigo-700 border-indigo-200/80" : "bg-blue-50 text-blue-700 border-blue-200/80", "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold border"])}">${ssrInterpolate(appLabel(release.appKey))}</span>`);
          if (release.isLatestForApp) {
            _push(`<span class="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-bold text-emerald-700"><span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span> ${ssrInterpolate(_ctx.$t("panel.changelog.latestBadge"))}</span>`);
          } else {
            _push(`<!---->`);
          }
          if (release.commit) {
            _push(`<span class="inline-flex items-center gap-1 rounded-md bg-white border border-gray-200 px-2 py-0.5 font-mono text-[11px] font-medium text-gray-500">`);
            _push(ssrRenderComponent(_component_UIcon, {
              name: "ph:git-commit-bold",
              class: "w-3 h-3 text-gray-400"
            }, null, _parent));
            _push(` #${ssrInterpolate(release.commit)}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div><div class="flex flex-wrap items-center gap-3 text-xs text-gray-500">`);
          if (release.releasedAt) {
            _push(`<time${ssrRenderAttr("datetime", release.releasedAt)} class="tabular-nums">${ssrInterpolate(unref(formatDateTime)(release.releasedAt))}</time>`);
          } else {
            _push(`<!---->`);
          }
          if (release.htmlUrl) {
            _push(`<a${ssrRenderAttr("href", release.htmlUrl)} target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-700 hover:underline"><span>${ssrInterpolate(_ctx.$t("panel.changelog.githubReleaseLink"))}</span>`);
            _push(ssrRenderComponent(_component_UIcon, {
              name: "ph:arrow-square-out-bold",
              class: "w-3.5 h-3.5"
            }, null, _parent));
            _push(`</a>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div></div><h2 class="mt-4 text-lg font-extrabold text-gray-900">${ssrInterpolate(release.title || _ctx.$t("panel.changelog.defaultTitle"))}</h2>`);
          if (release.summary) {
            _push(`<p class="mt-1.5 text-sm text-gray-600 leading-relaxed">${ssrInterpolate(release.summary)}</p>`);
          } else {
            _push(`<!---->`);
          }
          if (release.filteredItems.length > 0) {
            _push(`<ul class="mt-4 space-y-2"><!--[-->`);
            ssrRenderList(release.filteredItems, (item, itemIdx) => {
              _push(`<li class="flex items-start gap-2.5 rounded-xl bg-white border border-gray-100 px-3.5 py-2.5 text-sm text-gray-700"><span class="${ssrRenderClass([categoryBadgeClass(item.type), "mt-0.5 shrink-0 rounded-md px-2 py-0.5 text-[11px] font-bold tracking-tight"])}">${ssrInterpolate(categoryLabel(item.type))}</span><div class="min-w-0 leading-relaxed break-words">`);
              if (item.scope) {
                _push(`<span class="mr-1.5 inline-block rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-gray-600">${ssrInterpolate(item.scope)}</span>`);
              } else {
                _push(`<!---->`);
              }
              _push(`<span>${ssrInterpolate(item.text)}</span></div></li>`);
            });
            _push(`<!--]--></ul>`);
          } else if (release.content && release.content.trim() !== release.summary.trim()) {
            _push(`<div class="mt-4 bg-white border border-gray-100 rounded-xl p-4 text-sm text-gray-700 whitespace-pre-wrap break-words leading-relaxed">${ssrInterpolate(release.content)}</div>`);
          } else if (!release.summary) {
            _push(`<div class="mt-4 text-sm text-gray-400">${ssrInterpolate(_ctx.$t("panel.changelog.noDetail"))}</div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<div class="mt-4 pt-3 border-t border-gray-100 flex items-center justify-end gap-3">`);
          if (unref(copiedId) === release.id) {
            _push(`<span class="text-xs text-emerald-600 font-semibold">${ssrInterpolate(_ctx.$t("panel.common.copied"))}</span>`);
          } else {
            _push(`<!---->`);
          }
          if (release.filteredItems.length > 0 || release.content) {
            _push(ssrRenderComponent(_component_UButton, {
              size: "xs",
              variant: "outline",
              icon: "ph:copy-duotone",
              class: "rounded-lg border-gray-200 bg-white hover:bg-gray-50 font-semibold",
              onClick: ($event) => copyRelease()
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
          _push(`</div></article>`);
        });
        _push(`<!--]-->`);
        if (unref(hasMore)) {
          _push(`<div class="pt-4 flex justify-center">`);
          _push(ssrRenderComponent(_component_UButton, {
            variant: "outline",
            size: "lg",
            class: "rounded-xl border-gray-200 bg-white hover:bg-gray-50 font-semibold px-8",
            onClick: ($event) => visibleLimit.value += PAGE_SIZE
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(_ctx.$t("panel.changelog.loadMore"))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(_ctx.$t("panel.changelog.loadMore")), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div>`);
        } else if (unref(filteredReleases).length > PAGE_SIZE) {
          _push(`<div class="pt-2 text-center text-xs text-gray-400">${ssrInterpolate(_ctx.$t("panel.changelog.noMore"))}</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else if (!unref(error) && unref(allReleases).length > 0 && unref(filteredReleases).length === 0) {
        _push(`<div class="text-center py-16">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:funnel-simple-duotone",
          class: "w-12 h-12 text-gray-300 mx-auto mb-4"
        }, null, _parent));
        _push(`<div class="text-lg font-bold text-gray-900 mb-2">${ssrInterpolate(_ctx.$t("panel.changelog.filteredEmptyTitle"))}</div><p class="text-sm text-gray-500 mb-6">${ssrInterpolate(_ctx.$t("panel.changelog.filteredEmptyDesc"))}</p>`);
        _push(ssrRenderComponent(_component_UButton, {
          variant: "outline",
          size: "md",
          class: "rounded-xl border-gray-200 bg-white hover:bg-gray-50 font-semibold",
          onClick: resetFilters
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("panel.changelog.resetFilters"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("panel.changelog.resetFilters")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else if (!unref(error)) {
        _push(`<div class="text-center py-16">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:note-pencil-duotone",
          class: "w-14 h-14 text-gray-300 mx-auto mb-4"
        }, null, _parent));
        _push(`<div class="text-xl font-bold text-gray-900 mb-2">${ssrInterpolate(_ctx.$t("panel.changelog.emptyTitle"))}</div><div class="text-gray-500">${ssrInterpolate(_ctx.$t("panel.changelog.emptyDesc"))}</div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></div></div></section></div>`);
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
//# sourceMappingURL=changelog-BdoIG2_1.mjs.map
