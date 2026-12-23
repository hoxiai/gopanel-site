import { u as useI18n, n as _sfc_main$11 } from './server.mjs';
import { defineComponent, reactive, ref, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrRenderTeleport } from 'vue/server-renderer';
import { a as SHOWCASE_VIDEOS, b as resolveShowcaseVideoSources, r as resolveShowcaseImageUrl } from './showcase-media-CJICZkOz.mjs';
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
  __name: "PanelMotionShowcase",
  __ssrInlineRender: true,
  setup(__props) {
    const { t, locale } = useI18n();
    const visibleMap = reactive({
      "ai-workflow": false,
      "app-website": false,
      "pro-ops": false
    });
    const playingMap = reactive({
      "ai-workflow": false,
      "app-website": false,
      "pro-ops": false
    });
    const modalVideoId = ref(null);
    const videoItems = computed(
      () => SHOWCASE_VIDEOS.map((spec) => ({
        ...spec,
        poster: resolveShowcaseImageUrl(spec.posterScene, locale.value),
        sources: resolveShowcaseVideoSources(spec.id, locale.value),
        title: t(`panel.motion.videos.${spec.id}.title`),
        desc: t(`panel.motion.videos.${spec.id}.desc`),
        stepSummary: t(`panel.motion.videos.${spec.id}.steps`)
      }))
    );
    const modalVideo = computed(
      () => modalVideoId.value ? videoItems.value.find((v) => v.id === modalVideoId.value) || null : null
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UIcon = _sfc_main$11;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "py-14 sm:py-16 bg-slate-50/60 border-b border-slate-200/80" }, _attrs))}><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="mx-auto max-w-2xl text-center mb-10 sm:mb-12"><div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-slate-600 bg-white border border-slate-200/90 mb-3">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:play-circle-duotone",
        class: "w-3.5 h-3.5 text-blue-600"
      }, null, _parent));
      _push(`<span>${ssrInterpolate(_ctx.$t("panel.motion.badge"))}</span></div><h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3">${ssrInterpolate(_ctx.$t("panel.motion.title"))}</h2><p class="text-sm sm:text-base text-slate-600 leading-relaxed">${ssrInterpolate(_ctx.$t("panel.motion.subtitle"))}</p></div><div class="grid grid-cols-1 lg:grid-cols-3 gap-6"><!--[-->`);
      ssrRenderList(unref(videoItems), (item) => {
        _push(`<article class="group rounded-2xl bg-white border border-slate-200/80 hover:border-slate-300 hover:shadow-md transition-all overflow-hidden flex flex-col"><div class="relative aspect-[16/10] bg-slate-100 overflow-hidden cursor-pointer border-b border-slate-100"><video${ssrRenderAttr("poster", item.poster)} muted loop playsinline preload="none" class="w-full h-full object-cover object-top">`);
        if (unref(visibleMap)[item.id]) {
          _push(`<source${ssrRenderAttr("src", item.sources.mp4)} type="video/mp4">`);
        } else {
          _push(`<!---->`);
        }
        if (unref(visibleMap)[item.id]) {
          _push(`<source${ssrRenderAttr("src", item.sources.webm)} type="video/webm">`);
        } else {
          _push(`<!---->`);
        }
        _push(`</video><div class="absolute top-2.5 left-2.5 flex items-center gap-1.5 pointer-events-none"><span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-900/80 text-white text-[11px] font-medium backdrop-blur-sm">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: unref(playingMap)[item.id] ? "ph:film-strip-fill" : "ph:play-fill",
          class: "w-3 h-3 text-blue-300"
        }, null, _parent));
        _push(` ${ssrInterpolate(item.durationLabel)}</span>`);
        if (item.pro) {
          _push(`<span class="px-2 py-0.5 rounded-md bg-slate-900/80 text-slate-200 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-sm"> Pro </span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="absolute bottom-2.5 right-2.5 flex items-center gap-1.5"><button type="button" class="w-7 h-7 rounded-md bg-slate-900/75 hover:bg-slate-900 text-white flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"${ssrRenderAttr("aria-label", unref(playingMap)[item.id] ? _ctx.$t("panel.motion.pause") : _ctx.$t("panel.motion.play"))}>`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: unref(playingMap)[item.id] ? "ph:pause-fill" : "ph:play-fill",
          class: "w-3.5 h-3.5"
        }, null, _parent));
        _push(`</button><button type="button" class="w-7 h-7 rounded-md bg-slate-900/75 hover:bg-slate-900 text-white flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"${ssrRenderAttr("aria-label", _ctx.$t("panel.motion.expand"))}>`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:arrows-out-bold",
          class: "w-3.5 h-3.5"
        }, null, _parent));
        _push(`</button></div></div><div class="p-5 flex-1 flex flex-col text-left"><div class="flex items-center gap-2.5 mb-2"><div class="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center justify-center shrink-0">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: item.icon,
          class: "w-4 h-4 text-blue-600"
        }, null, _parent));
        _push(`</div><h3 class="text-base font-bold text-slate-900 leading-snug">${ssrInterpolate(item.title)}</h3></div><p class="text-sm text-slate-600 leading-relaxed flex-1">${ssrInterpolate(item.desc)}</p><div class="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2"><span class="text-xs font-medium text-slate-500">${ssrInterpolate(item.stepSummary)}</span><button type="button" class="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"><span>${ssrInterpolate(_ctx.$t("panel.motion.watchLarger"))}</span>`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:arrow-up-right-bold",
          class: "w-3.5 h-3.5"
        }, null, _parent));
        _push(`</button></div></div></article>`);
      });
      _push(`<!--]--></div></div>`);
      ssrRenderTeleport(_push, (_push2) => {
        if (unref(modalVideo)) {
          _push2(`<div class="fixed inset-0 z-[100] bg-gray-950/90 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8" role="dialog" aria-modal="true"${ssrRenderAttr("aria-label", unref(modalVideo).title)}><div class="w-full max-w-[1280px] flex items-center justify-between gap-4 mb-4 text-white"><div class="truncate"><span class="font-bold text-base">${ssrInterpolate(unref(modalVideo).title)}</span><span class="hidden md:inline text-sm text-gray-300 ml-3">${ssrInterpolate(unref(modalVideo).stepSummary)}</span></div><button type="button" class="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white text-sm font-medium transition-colors cursor-pointer shrink-0">`);
          _push2(ssrRenderComponent(_component_UIcon, {
            name: "ph:x-bold",
            class: "w-4 h-4"
          }, null, _parent));
          _push2(`<span>${ssrInterpolate(_ctx.$t("panel.showcase.close"))}</span></button></div><div class="w-full max-w-[1280px] rounded-2xl overflow-hidden bg-black shadow-2xl ring-1 ring-white/15"><video${ssrRenderAttr("poster", unref(modalVideo).poster)} autoplay muted loop controls playsinline class="w-full max-h-[80vh] object-contain"><source${ssrRenderAttr("src", unref(modalVideo).sources.mp4)} type="video/mp4"><source${ssrRenderAttr("src", unref(modalVideo).sources.webm)} type="video/webm"></video></div></div>`);
        } else {
          _push2(`<!---->`);
        }
      }, "body", false, _parent);
      _push(`</section>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/panel/components/PanelMotionShowcase.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const PanelMotionShowcase = Object.assign(_sfc_main, { __name: "PanelMotionShowcase" });

export { PanelMotionShowcase as default };
//# sourceMappingURL=PanelMotionShowcase-HRdWU4rS.mjs.map
