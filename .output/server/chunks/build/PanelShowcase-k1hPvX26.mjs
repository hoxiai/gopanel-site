import { u as useI18n, n as _sfc_main$11 } from './server.mjs';
import { defineComponent, ref, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderList, ssrRenderClass, ssrRenderComponent, ssrInterpolate, ssrRenderTeleport } from 'vue/server-renderer';
import { S as SHOWCASE_SCENES, r as resolveShowcaseImageUrl } from './showcase-media-CJICZkOz.mjs';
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
  __name: "PanelShowcase",
  __ssrInlineRender: true,
  props: {
    initialScene: { default: "dashboard" }
  },
  setup(__props) {
    const props = __props;
    const { t, tm, rt, locale } = useI18n();
    const activeSceneId = ref(props.initialScene);
    const lightboxOpen = ref(false);
    const resolveText = (val) => {
      if (typeof val === "string") return val;
      if (val == null) return "";
      try {
        return String(rt(val));
      } catch {
        return String(val);
      }
    };
    const activeScene = computed(
      () => SHOWCASE_SCENES.find((s) => s.id === activeSceneId.value) || SHOWCASE_SCENES[0]
    );
    const activeImageUrl = computed(() => resolveShowcaseImageUrl(activeSceneId.value, locale.value));
    const sceneLabel = (id) => t(`panel.showcase.scenes.${id}.tab`);
    const activeSceneTitle = computed(() => t(`panel.showcase.scenes.${activeSceneId.value}.title`));
    const activeSceneDesc = computed(() => t(`panel.showcase.scenes.${activeSceneId.value}.desc`));
    const activeSceneTags = computed(() => {
      const raw = tm(`panel.showcase.scenes.${activeSceneId.value}.tags`);
      return Array.isArray(raw) ? raw.map(resolveText).filter(Boolean) : [];
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UIcon = _sfc_main$11;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-full" }, _attrs))}><div class="flex flex-wrap items-center justify-center gap-1.5 mb-5" role="tablist"${ssrRenderAttr("aria-label", _ctx.$t("panel.showcase.tablistLabel"))}><!--[-->`);
      ssrRenderList(unref(SHOWCASE_SCENES), (scene) => {
        _push(`<button type="button" role="tab"${ssrRenderAttr("aria-selected", unref(activeSceneId) === scene.id)} class="${ssrRenderClass([unref(activeSceneId) === scene.id ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-600 border-slate-200/90 hover:border-slate-300 hover:text-slate-900", "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-[13px] font-medium transition-colors border cursor-pointer"])}">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: scene.icon,
          class: ["w-3.5 h-3.5 shrink-0", unref(activeSceneId) === scene.id ? "text-blue-300" : "text-slate-400"]
        }, null, _parent));
        _push(`<span>${ssrInterpolate(sceneLabel(scene.id))}</span>`);
        if (scene.pro) {
          _push(`<span class="${ssrRenderClass([unref(activeSceneId) === scene.id ? "bg-white/15 text-slate-200" : "bg-slate-100 text-slate-600", "text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded"])}">${ssrInterpolate(_ctx.$t("panel.showcase.proBadge"))}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</button>`);
      });
      _push(`<!--]--></div><div class="relative mx-auto max-w-7xl"><div class="relative rounded-2xl bg-white border border-slate-200/90 shadow-lg shadow-slate-900/5 overflow-hidden"><div class="flex items-center justify-between gap-4 px-4 py-2.5 bg-slate-50/90 border-b border-slate-200/80"><div class="flex items-center gap-1.5 shrink-0"><span class="w-2.5 h-2.5 rounded-full bg-slate-300"></span><span class="w-2.5 h-2.5 rounded-full bg-slate-300"></span><span class="w-2.5 h-2.5 rounded-full bg-slate-300"></span></div><div class="hidden sm:flex items-center gap-2 px-3 py-1 rounded-md bg-white border border-slate-200/80 text-xs text-slate-500 font-mono">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:lock-simple-fill",
        class: "w-3 h-3 text-emerald-600 shrink-0"
      }, null, _parent));
      _push(`<span>panel.acme.dev/${ssrInterpolate(unref(activeSceneId))}</span></div><div class="flex items-center gap-1.5"><button type="button" class="w-7 h-7 rounded-md border border-slate-200 bg-white hover:bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer"${ssrRenderAttr("aria-label", _ctx.$t("panel.showcase.prevScene"))}>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:caret-left-bold",
        class: "w-3.5 h-3.5"
      }, null, _parent));
      _push(`</button><button type="button" class="w-7 h-7 rounded-md border border-slate-200 bg-white hover:bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer"${ssrRenderAttr("aria-label", _ctx.$t("panel.showcase.nextScene"))}>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:caret-right-bold",
        class: "w-3.5 h-3.5"
      }, null, _parent));
      _push(`</button><button type="button" class="inline-flex items-center gap-1.5 px-2.5 h-7 rounded-md border border-slate-200 bg-white hover:bg-slate-100 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"${ssrRenderAttr("aria-label", _ctx.$t("panel.showcase.zoomHint"))}>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:magnifying-glass-plus-bold",
        class: "w-3.5 h-3.5"
      }, null, _parent));
      _push(`<span class="hidden md:inline">${ssrInterpolate(_ctx.$t("panel.showcase.zoomLabel"))}</span></button></div></div><div class="relative aspect-[16/10] bg-slate-50 overflow-hidden cursor-zoom-in group"><img${ssrRenderAttr("src", unref(activeImageUrl))}${ssrRenderAttr("alt", unref(activeSceneTitle))}${ssrRenderAttr("width", unref(activeScene).width)}${ssrRenderAttr("height", unref(activeScene).height)}${ssrRenderAttr("fetchpriority", unref(activeSceneId) === "dashboard" ? "high" : "auto")} decoding="async" class="w-full h-full object-cover object-top"><div class="pointer-events-none absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity"><span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/85 text-white text-xs font-medium backdrop-blur-sm">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:arrows-out-bold",
        class: "w-3.5 h-3.5"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("panel.showcase.zoomHint"))}</span></div></div><div class="px-5 py-4 bg-white border-t border-slate-200/80 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 text-left"><div class="space-y-1 max-w-2xl"><div class="flex items-center gap-2"><h3 class="text-sm sm:text-base font-bold text-slate-900">${ssrInterpolate(unref(activeSceneTitle))}</h3>`);
      if (unref(activeScene).pro) {
        _push(`<span class="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200"> GoPanel Pro </span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${ssrInterpolate(unref(activeSceneDesc))}</p></div><div class="flex flex-wrap items-center gap-1.5 shrink-0"><!--[-->`);
      ssrRenderList(unref(activeSceneTags), (tag) => {
        _push(`<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-slate-50 text-slate-600 border border-slate-200/80">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:check-circle-fill",
          class: "w-3.5 h-3.5 text-blue-600 shrink-0"
        }, null, _parent));
        _push(` ${ssrInterpolate(tag)}</span>`);
      });
      _push(`<!--]--></div></div></div></div>`);
      ssrRenderTeleport(_push, (_push2) => {
        if (unref(lightboxOpen)) {
          _push2(`<div class="fixed inset-0 z-[100] bg-gray-950/88 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8" role="dialog" aria-modal="true"${ssrRenderAttr("aria-label", unref(activeSceneTitle))}><div class="w-full max-w-[1440px] flex items-center justify-between gap-4 mb-4 text-white"><div class="flex items-center gap-3 min-w-0">`);
          _push2(ssrRenderComponent(_component_UIcon, {
            name: unref(activeScene).icon,
            class: "w-5 h-5 text-blue-400 shrink-0"
          }, null, _parent));
          _push2(`<div class="truncate"><span class="font-bold text-base">${ssrInterpolate(unref(activeSceneTitle))}</span><span class="hidden md:inline text-sm text-gray-300 ml-3">${ssrInterpolate(unref(activeSceneDesc))}</span></div></div><div class="flex items-center gap-2 shrink-0"><button type="button" class="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"${ssrRenderAttr("aria-label", _ctx.$t("panel.showcase.prevScene"))}>`);
          _push2(ssrRenderComponent(_component_UIcon, {
            name: "ph:caret-left-bold",
            class: "w-4 h-4"
          }, null, _parent));
          _push2(`</button><button type="button" class="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"${ssrRenderAttr("aria-label", _ctx.$t("panel.showcase.nextScene"))}>`);
          _push2(ssrRenderComponent(_component_UIcon, {
            name: "ph:caret-right-bold",
            class: "w-4 h-4"
          }, null, _parent));
          _push2(`</button><button type="button" class="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white text-sm font-medium transition-colors cursor-pointer">`);
          _push2(ssrRenderComponent(_component_UIcon, {
            name: "ph:x-bold",
            class: "w-4 h-4"
          }, null, _parent));
          _push2(`<span>${ssrInterpolate(_ctx.$t("panel.showcase.close"))}</span></button></div></div><div class="w-full max-w-[1440px] max-h-[82vh] rounded-2xl overflow-hidden bg-white shadow-2xl ring-1 ring-white/15"><img${ssrRenderAttr("src", unref(activeImageUrl))}${ssrRenderAttr("alt", unref(activeSceneTitle))} class="w-full h-full max-h-[82vh] object-contain bg-slate-50"></div></div>`);
        } else {
          _push2(`<!---->`);
        }
      }, "body", false, _parent);
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/panel/components/PanelShowcase.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const PanelShowcase = Object.assign(_sfc_main, { __name: "PanelShowcase" });

export { PanelShowcase as default };
//# sourceMappingURL=PanelShowcase-k1hPvX26.mjs.map
