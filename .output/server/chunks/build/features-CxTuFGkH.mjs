import { u as useI18n, bm as useSeoMeta, aj as __nuxt_component_3$2, n as _sfc_main$J } from './server.mjs';
import { defineComponent, computed, mergeProps, unref, withCtx, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList } from 'vue/server-renderer';
import { u as useLocaleRouter } from './useLocaleRouter-UBdtSMsn.mjs';
import PanelShowcase from './PanelShowcase-CLcnBL2M.mjs';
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
import './showcase-media-CJICZkOz.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "features",
  __ssrInlineRender: true,
  setup(__props) {
    const { localePath } = useLocaleRouter();
    const { t, tm, rt } = useI18n();
    const resolveString = (val) => {
      if (typeof val === "string") return val;
      if (val == null) return "";
      try {
        return String(rt(val));
      } catch (_) {
        return String(val);
      }
    };
    useSeoMeta({
      title: () => t("panel.features.metaTitle"),
      description: () => t("panel.features.metaDesc")
    });
    const cardIcons = [
      { icon: "ph:cube-duotone", iconClass: "text-indigo-600" },
      { icon: "ph:globe-simple-duotone", iconClass: "text-blue-600" },
      { icon: "ph:shield-check-duotone", iconClass: "text-emerald-600" },
      { icon: "ph:database-duotone", iconClass: "text-purple-600" },
      { icon: "ph:git-merge-duotone", iconClass: "text-amber-600" },
      { icon: "ph:robot-duotone", iconClass: "text-rose-600" }
    ];
    const capabilityCards = computed(() => {
      const rawCards = tm("panel.features.cards");
      const cards = Array.isArray(rawCards) ? rawCards : [];
      return cards.map((card, index) => ({
        title: resolveString(card.title),
        description: resolveString(card.description),
        tags: Array.isArray(card.tags) ? card.tags.map(resolveString).filter(Boolean) : [],
        ...cardIcons[index] || cardIcons[0]
      }));
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_3$2;
      const _component_UIcon = _sfc_main$J;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "relative bg-white selection:bg-blue-100 selection:text-blue-900" }, _attrs))}><section class="bg-slate-50/60 border-b border-slate-200/80"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-10 sm:pt-12 sm:pb-12"><div class="mx-auto max-w-3xl text-center"><div class="mb-4 flex justify-center"><div class="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium text-slate-600 bg-white border border-slate-200/90"><span class="h-1.5 w-1.5 rounded-full bg-blue-600" aria-hidden="true"></span><span>${ssrInterpolate(_ctx.$t("panel.features.badge"))}</span></div></div><h1 class="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4 leading-[1.2]">${ssrInterpolate(_ctx.$t("panel.features.titleA"))} <span class="text-blue-600">${ssrInterpolate(_ctx.$t("panel.features.titleB"))}</span> ${ssrInterpolate(_ctx.$t("panel.features.titleC"))}</h1><p class="text-base text-slate-600 leading-relaxed mb-7 max-w-2xl mx-auto">${ssrInterpolate(_ctx.$t("panel.features.subtitle"))}</p><div class="flex flex-col sm:flex-row items-center justify-center gap-3">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: { path: unref(localePath)("/"), hash: "#install" },
        class: "w-full sm:w-auto inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("panel.features.ctaStart"))}</span>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:arrow-right-bold",
              class: "w-3.5 h-3.5"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode("span", null, toDisplayString(_ctx.$t("panel.features.ctaStart")), 1),
              createVNode(_component_UIcon, {
                name: "ph:arrow-right-bold",
                class: "w-3.5 h-3.5"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<button type="button" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 text-sm font-semibold transition-colors cursor-pointer">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:github-logo-bold",
        class: "w-4 h-4"
      }, null, _parent));
      _push(`<span>GitHub</span></button></div></div></div></section><section class="bg-white py-14 sm:py-16 border-b border-slate-200/80"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="mx-auto max-w-2xl text-center mb-10"><h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3">${ssrInterpolate(_ctx.$t("panel.features.coreTitle"))}</h2><p class="text-sm sm:text-base text-slate-600">${ssrInterpolate(_ctx.$t("panel.features.coreDesc"))}</p></div><div class="grid grid-cols-1 lg:grid-cols-3 gap-5"><div class="bg-slate-50/40 rounded-2xl border border-slate-200/80 p-6 hover:border-slate-300 transition-colors"><div class="flex items-center gap-3 mb-3"><div class="w-10 h-10 rounded-xl bg-white flex items-center justify-center border border-slate-200/90 shrink-0">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:globe-hemisphere-west-duotone",
        class: "w-5 h-5 text-blue-600"
      }, null, _parent));
      _push(`</div><div class="text-base font-bold text-slate-900">${ssrInterpolate(_ctx.$t("panel.features.adv1Title"))}</div></div><div class="text-sm text-slate-600 leading-relaxed">${ssrInterpolate(_ctx.$t("panel.features.adv1Desc"))}</div></div><div class="bg-slate-50/40 rounded-2xl border border-slate-200/80 p-6 hover:border-slate-300 transition-colors"><div class="flex items-center gap-3 mb-3"><div class="w-10 h-10 rounded-xl bg-white flex items-center justify-center border border-slate-200/90 shrink-0">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:rocket-launch-duotone",
        class: "w-5 h-5 text-emerald-600"
      }, null, _parent));
      _push(`</div><div class="text-base font-bold text-slate-900">${ssrInterpolate(_ctx.$t("panel.features.adv2Title"))}</div></div><div class="text-sm text-slate-600 leading-relaxed">${ssrInterpolate(_ctx.$t("panel.features.adv2Desc"))}</div></div><div class="bg-slate-50/40 rounded-2xl border border-slate-200/80 p-6 hover:border-slate-300 transition-colors"><div class="flex items-center gap-3 mb-3"><div class="w-10 h-10 rounded-xl bg-white flex items-center justify-center border border-slate-200/90 shrink-0">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:users-three-duotone",
        class: "w-5 h-5 text-indigo-600"
      }, null, _parent));
      _push(`</div><div class="text-base font-bold text-slate-900">${ssrInterpolate(_ctx.$t("panel.features.adv3Title"))}</div></div><div class="text-sm text-slate-600 leading-relaxed">${ssrInterpolate(_ctx.$t("panel.features.adv3Desc"))}</div></div></div></div></section><section class="bg-slate-50/50 py-14 sm:py-16 border-b border-slate-200/80"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="mx-auto max-w-2xl text-center mb-10"><h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3">${ssrInterpolate(_ctx.$t("panel.showcase.featuresTitle"))}</h2><p class="text-sm sm:text-base text-slate-600">${ssrInterpolate(_ctx.$t("panel.showcase.featuresSubtitle"))}</p></div>`);
      _push(ssrRenderComponent(PanelShowcase, { "initial-scene": "code" }, null, _parent));
      _push(`</div></section><section class="py-14 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="mx-auto max-w-2xl text-center mb-10"><h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3">${ssrInterpolate(_ctx.$t("panel.features.stackTitle"))}</h2><p class="text-sm sm:text-base text-slate-600">${ssrInterpolate(_ctx.$t("panel.features.stackDesc"))}</p></div><div class="grid grid-cols-1 md:grid-cols-2 gap-5"><!--[-->`);
      ssrRenderList(unref(capabilityCards), (item) => {
        _push(`<div class="flex gap-4 p-6 rounded-2xl bg-slate-50/40 hover:bg-white transition-colors border border-slate-200/80 hover:border-slate-300"><div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-slate-200/90">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: item.icon,
          class: ["w-5 h-5", item.iconClass]
        }, null, _parent));
        _push(`</div><div class="min-w-0"><h3 class="text-base font-bold text-slate-900 mb-1.5">${ssrInterpolate(item.title)}</h3><p class="text-sm text-slate-600 leading-relaxed">${ssrInterpolate(item.description)}</p><div class="mt-3.5 flex flex-wrap gap-1.5"><!--[-->`);
        ssrRenderList(item.tags, (tag) => {
          _push(`<span class="text-xs font-medium px-2 py-0.5 rounded-md bg-white border border-slate-200/80 text-slate-600">${ssrInterpolate(tag)}</span>`);
        });
        _push(`<!--]--></div></div></div>`);
      });
      _push(`<!--]--></div></section><section class="bg-slate-50/60 py-14 sm:py-16 border-t border-slate-200/80"><div class="max-w-3xl mx-auto px-4 sm:px-6 text-center"><h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3">${ssrInterpolate(_ctx.$t("panel.features.finalTitle"))}</h2><p class="text-sm sm:text-base text-slate-600 mb-7">${ssrInterpolate(_ctx.$t("panel.features.finalDesc"))}</p><div class="flex flex-col sm:flex-row items-center justify-center gap-3">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/docs/install"),
        class: "w-full sm:w-auto inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("panel.features.ctaInstall"))}</span>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:arrow-right-bold",
              class: "w-3.5 h-3.5"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode("span", null, toDisplayString(_ctx.$t("panel.features.ctaInstall")), 1),
              createVNode(_component_UIcon, {
                name: "ph:arrow-right-bold",
                class: "w-3.5 h-3.5"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<button type="button" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 text-sm font-semibold transition-colors cursor-pointer"><span>${ssrInterpolate(_ctx.$t("panel.features.ctaDemo"))}</span>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:arrow-up-right-bold",
        class: "w-3.5 h-3.5 text-slate-400"
      }, null, _parent));
      _push(`</button></div></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/panel/pages/features.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=features-CxTuFGkH.mjs.map
