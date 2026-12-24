import { ai as useRouter, u as useI18n, av as useRoute, aq as useFetch, b as useConfirm, c as useAdminPermissions, n as _sfc_main$J, e as _sfc_main$E, aM as __nuxt_component_0, a as useToast, aj as __nuxt_component_3$2, _ as _sfc_main$z, g as _sfc_main$C } from './server.mjs';
import { defineComponent, computed, ref, watch, mergeProps, unref, withCtx, createTextVNode, toDisplayString, isRef, createVNode, withModifiers, openBlock, createBlock, Fragment, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrRenderComponent, ssrRenderClass, ssrRenderStyle } from 'vue/server-renderer';
import { _ as _sfc_main$c } from './Tooltip-aCA0gyzu.mjs';
import { g as getVisitorStatsCopy, f as formatStatsNumber, a as formatStatsPercent, b as getStatsTrendWidth, c as getSafeExternalUrl, d as formatExternalUrlLabel, e as getSafeInternalPath, _ as __nuxt_component_6 } from './visitorStatsCopy-vb9iCzoa.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import { u as useFormatTime } from './useFormatTime-BCbC7BD0.mjs';
import { _ as __nuxt_component_8 } from './FullScreenModal-vU8LQOF8.mjs';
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
import './Kbd-DZ043y-1.mjs';

const _sfc_main$b = /* @__PURE__ */ defineComponent({
  __name: "OverviewCardsGrid",
  __ssrInlineRender: true,
  props: {
    overviewCards: {},
    overview: {},
    formatNumber: { type: Function },
    formatPercent: { type: Function }
  },
  emits: ["cardClick"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const { t } = useI18n();
    const primaryThreeCards = computed(() => props.overviewCards.slice(0, 3));
    const hasCommerceFunnel = computed(() => {
      const ov = props.overview;
      return Boolean(((ov == null ? void 0 : ov.paidVisitors) || 0) > 0 || ((ov == null ? void 0 : ov.checkoutVisitors) || 0) > 0 || ((ov == null ? void 0 : ov.productVisitors) || 0) > 0);
    });
    const externalSharePercent = computed(() => {
      var _a, _b;
      const uv = Number(((_a = props.overview) == null ? void 0 : _a.uniqueVisitors) || 0);
      const ext = Number(((_b = props.overview) == null ? void 0 : _b.externalVisitors) || 0);
      return props.formatPercent(uv > 0 ? Number((ext / uv * 100).toFixed(1)) : 0);
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p;
      const _component_UTooltip = _sfc_main$c;
      const _component_UIcon = _sfc_main$J;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-5" }, _attrs))}><!--[-->`);
      ssrRenderList(primaryThreeCards.value, (card) => {
        _push(`<div class="admin-surface-interactive p-5 rounded-2xl flex flex-col justify-between cursor-pointer"><div><div class="flex items-center justify-between gap-2"><div class="flex items-center gap-1.5 min-w-0"><span class="text-xs font-medium text-zinc-500 dark:text-zinc-400 truncate">${ssrInterpolate(card.label)}</span>`);
        if (card.tip) {
          _push(ssrRenderComponent(_component_UTooltip, {
            text: card.tip,
            "delay-duration": 150
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<button type="button" class="inline-flex items-center text-zinc-400 hover:text-zinc-600 dark:text-zinc-500 dark:hover:text-zinc-300 transition-colors focus:outline-none"${ssrRenderAttr("title", card.tip)}${ssrRenderAttr("aria-label", card.tip)}${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:info",
                  class: "w-3.5 h-3.5 shrink-0"
                }, null, _parent2, _scopeId));
                _push2(`</button>`);
              } else {
                return [
                  createVNode("button", {
                    type: "button",
                    class: "inline-flex items-center text-zinc-400 hover:text-zinc-600 dark:text-zinc-500 dark:hover:text-zinc-300 transition-colors focus:outline-none",
                    title: card.tip,
                    "aria-label": card.tip,
                    onClick: withModifiers(() => {
                    }, ["stop"])
                  }, [
                    createVNode(_component_UIcon, {
                      name: "ph:info",
                      class: "w-3.5 h-3.5 shrink-0"
                    })
                  ], 8, ["title", "aria-label", "onClick"])
                ];
              }
            }),
            _: 2
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-100/90 dark:bg-white/[0.04] ring-1 ring-inset ring-zinc-950/[0.04] dark:ring-white/[0.06]">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: card.icon,
          class: "w-4 h-4 shrink-0 text-zinc-500 dark:text-zinc-400"
        }, null, _parent));
        _push(`</div></div><div class="mt-3 flex items-baseline justify-between gap-2 flex-wrap"><div class="text-[26px] leading-tight font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight tabular-nums">${ssrInterpolate(card.value)}</div>`);
        if (card.comparison) {
          _push(`<span class="${ssrRenderClass([card.comparison.trend === "up" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : card.comparison.trend === "down" ? "bg-rose-500/10 text-rose-600 dark:text-rose-400" : "bg-zinc-100 text-zinc-500 dark:bg-white/[0.06] dark:text-zinc-400", "inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[11px] font-medium tabular-nums"])}">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: card.comparison.trend === "up" ? "ph:trend-up-bold" : card.comparison.trend === "down" ? "ph:trend-down-bold" : "ph:minus-bold",
            class: "w-3 h-3 shrink-0"
          }, null, _parent));
          _push(`<span>${ssrInterpolate(card.comparison.badgeText)}</span></span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div>`);
        if (card.comparison) {
          _push(`<div class="mt-3.5 pt-3 border-t border-zinc-100 dark:border-white/[0.06] space-y-1 text-[11px] tabular-nums"><div class="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5"><span class="text-zinc-500 dark:text-zinc-400">${ssrInterpolate(card.comparison.primaryLabel)} <span class="font-medium text-zinc-800 dark:text-zinc-200">${ssrInterpolate(card.comparison.primaryValue)}</span></span>`);
          if (card.comparison.secondaryLabel) {
            _push(`<span class="text-zinc-400 dark:text-zinc-500">${ssrInterpolate(card.comparison.secondaryLabel)} <span class="font-medium text-zinc-600 dark:text-zinc-300">${ssrInterpolate(card.comparison.secondaryValue)}</span></span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
          if (card.comparison.forecastLabel) {
            _push(`<div class="flex items-center justify-between"><span class="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">`);
            _push(ssrRenderComponent(_component_UIcon, {
              name: "ph:sparkle",
              class: "w-3 h-3 text-indigo-500 dark:text-indigo-400 shrink-0"
            }, null, _parent));
            _push(` ${ssrInterpolate(card.comparison.forecastLabel)}</span><span class="font-semibold text-indigo-600 dark:text-indigo-400">${ssrInterpolate(card.comparison.forecastValue)}</span></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      });
      _push(`<!--]--><div class="admin-surface-interactive p-5 rounded-2xl flex flex-col justify-between cursor-pointer"><div><div class="flex items-center justify-between gap-2"><span class="text-xs font-medium text-zinc-500 dark:text-zinc-400 truncate">${ssrInterpolate(hasCommerceFunnel.value ? unref(t)("admin.stats.paidVisitors", "\u4ED8\u8D39\u8F6C\u5316\u4E0E\u83B7\u5BA2") : unref(t)("admin.stats.externalVisitors", "\u5916\u90E8\u5F15\u6D41\u4E0E\u4E92\u52A8"))}</span><div class="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-100/90 dark:bg-white/[0.04] ring-1 ring-inset ring-zinc-950/[0.04] dark:ring-white/[0.06] text-zinc-500 dark:text-zinc-400">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: hasCommerceFunnel.value ? "ph:funnel" : "ph:share-network",
        class: "w-4 h-4 shrink-0"
      }, null, _parent));
      _push(`</div></div><div class="mt-3 flex items-baseline justify-between gap-2 flex-wrap">`);
      if (hasCommerceFunnel.value) {
        _push(`<!--[--><div class="text-[26px] leading-tight font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight tabular-nums flex items-baseline gap-1.5">${ssrInterpolate(__props.formatNumber(((_a = __props.overview) == null ? void 0 : _a.paidVisitors) || 0))} <span class="text-xs font-normal text-zinc-400">\u4ED8\u8D39\u8BBF\u5BA2</span></div><span class="inline-flex items-center px-1.5 py-0.5 rounded-md text-[11px] font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 tabular-nums"> \u8F6C\u5316 ${ssrInterpolate(__props.formatPercent(((_b = __props.overview) == null ? void 0 : _b.conversionRate) || 0))}</span><!--]-->`);
      } else {
        _push(`<!--[--><div class="text-[26px] leading-tight font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight tabular-nums flex items-baseline gap-1.5">${ssrInterpolate(__props.formatNumber(((_c = __props.overview) == null ? void 0 : _c.externalVisitors) || 0))} <span class="text-xs font-normal text-zinc-400">\u5916\u94FE UV</span></div><span class="inline-flex items-center px-1.5 py-0.5 rounded-md text-[11px] font-medium bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 tabular-nums"> \u5360\u6BD4 ${ssrInterpolate(externalSharePercent.value)}</span><!--]-->`);
      }
      _push(`</div><div class="mt-3 flex items-center gap-x-2.5 gap-y-1 flex-wrap text-[11.5px] text-zinc-500 dark:text-zinc-400 tabular-nums"><span role="link" class="hover:text-zinc-950 dark:hover:text-white transition-colors"> \u771F\u4EBA <strong class="font-medium text-zinc-800 dark:text-zinc-200">${ssrInterpolate(__props.formatNumber((_g = (_f = (_d = __props.overview) == null ? void 0 : _d.verifiedVisitors) != null ? _f : (_e = __props.overview) == null ? void 0 : _e.uniqueVisitors) != null ? _g : 0))}</strong></span>`);
      if (hasCommerceFunnel.value && (((_h = __props.overview) == null ? void 0 : _h.unverifiedVisitors) || 0) > 0) {
        _push(`<span class="text-emerald-600 dark:text-emerald-400 font-medium"> \xB7 \u51C0\u8F6C\u5316 ${ssrInterpolate(__props.formatPercent(((_i = __props.overview) == null ? void 0 : _i.verifiedConversionRate) || 0))}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<span role="link" class="hover:text-zinc-950 dark:hover:text-white transition-colors"> \xB7 \u5916\u94FE <strong class="font-medium text-zinc-800 dark:text-zinc-200">${ssrInterpolate(__props.formatNumber(((_j = __props.overview) == null ? void 0 : _j.externalVisitors) || 0))}</strong></span><span role="link" class="hover:text-zinc-950 dark:hover:text-white transition-colors"> \xB7 \u767B\u5F55 <strong class="font-medium text-zinc-800 dark:text-zinc-200">${ssrInterpolate(__props.formatNumber(((_k = __props.overview) == null ? void 0 : _k.authVisitors) || 0))}</strong></span>`);
      if ((((_l = __props.overview) == null ? void 0 : _l.campaignVisitors) || 0) > 0 || !hasCommerceFunnel.value) {
        _push(`<span role="link" class="hover:text-zinc-950 dark:hover:text-white transition-colors"> \xB7 \u6D3B\u52A8 <strong class="font-medium text-zinc-800 dark:text-zinc-200">${ssrInterpolate(__props.formatNumber(((_m = __props.overview) == null ? void 0 : _m.campaignVisitors) || 0))}</strong></span>`);
      } else {
        _push(`<!---->`);
      }
      if (hasCommerceFunnel.value) {
        _push(`<span role="link" class="hover:text-zinc-950 dark:hover:text-white transition-colors"> \xB7 \u7ED3\u8D26 <strong class="font-medium text-zinc-800 dark:text-zinc-200">${ssrInterpolate(__props.formatNumber(((_n = __props.overview) == null ? void 0 : _n.checkoutVisitors) || 0))}</strong></span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="mt-3.5 pt-3 border-t border-zinc-100 dark:border-white/[0.06] flex items-center justify-between text-[11.5px] text-zinc-400">`);
      if (hasCommerceFunnel.value) {
        _push(`<span> \u5546\u54C1\u6D4F\u89C8 <strong class="text-zinc-700 dark:text-zinc-200 font-mono tabular-nums">${ssrInterpolate(__props.formatNumber(((_o = __props.overview) == null ? void 0 : _o.productVisitors) || 0))}</strong></span>`);
      } else {
        _push(`<span> \u65B0\u6CE8\u518C <strong class="text-zinc-700 dark:text-zinc-200 font-mono tabular-nums">${ssrInterpolate(__props.formatNumber(((_p = __props.overview) == null ? void 0 : _p.registerVisitors) || 0))}</strong></span>`);
      }
      _push(`<span class="font-medium text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white">\u67E5\u770B\u660E\u7EC6 \u2192</span></div></div></div>`);
    };
  }
});
const _sfc_setup$b = _sfc_main$b.setup;
_sfc_main$b.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/stats/OverviewCardsGrid.vue");
  return _sfc_setup$b ? _sfc_setup$b(props, ctx) : void 0;
};
const StatsOverviewCardsGrid = Object.assign(_sfc_main$b, { __name: "AdminStatsOverviewCardsGrid" });
const buildCardComparisonView = (metric, comparisons, translate, formatNumber, formatPercent) => {
  var _a;
  if (!metric || typeof metric !== "object") return null;
  const current = Number(metric.current || 0);
  const previous = Number(metric.previous || 0);
  const delta = Number((_a = metric.delta) != null ? _a : current - previous);
  const trend = metric.trend === "up" || metric.trend === "down" || metric.trend === "flat" ? metric.trend : delta > 0 ? "up" : delta < 0 ? "down" : "flat";
  const deltaText = delta > 0 ? `+${formatNumber(delta)}` : delta < 0 ? `-${formatNumber(Math.abs(delta))}` : "0";
  const newLabel = translate("admin.stats.newGrowth");
  const badgeText = metric.deltaPercent === null || previous === 0 && current > 0 ? `${newLabel} +${formatNumber(current)}` : delta > 0 ? `+${formatPercent(metric.deltaPercent)}` : delta < 0 ? `${formatPercent(metric.deltaPercent)}` : "0.0%";
  const mode = String((comparisons == null ? void 0 : comparisons.mode) || "yesterday_same_time");
  const days = Number((comparisons == null ? void 0 : comparisons.days) || 1);
  const primaryLabel = mode === "yesterday_same_time" ? translate("admin.stats.vsYesterdaySameTime") : mode === "day_before_yesterday" ? translate("admin.stats.vsDayBeforeYesterday") : translate("admin.stats.vsPreviousDays").replace("{days}", String(days || 7));
  const primaryValue = `${formatNumber(previous)} (${deltaText})`;
  if (mode === "yesterday_same_time" && typeof metric.fullDay === "number") {
    const fullDay = Number(metric.fullDay || 0);
    const predicted = typeof metric.predictedFullDay === "number" ? Number(metric.predictedFullDay) : previous > 0 ? Math.max(current, Math.round(fullDay * (current / previous))) : current + fullDay;
    return {
      trend,
      badgeText,
      deltaText,
      primaryLabel,
      primaryValue,
      secondaryLabel: translate("admin.stats.yesterdayFullDay"),
      secondaryValue: formatNumber(fullDay),
      forecastLabel: translate("admin.stats.predictedToday"),
      forecastValue: `~${formatNumber(predicted)}`
    };
  }
  return {
    trend,
    badgeText,
    deltaText,
    primaryLabel,
    primaryValue
  };
};
const modalDefinitions = {
  pageViews: { titleKey: "admin.stats.pageViewsModalTitle", source: "visitors", eventType: "page_view" },
  pageVisits: { titleKey: "admin.stats.pageVisitsModalTitle", source: "pageVisits" },
  uniqueVisitors: { titleKey: "admin.stats.uniqueVisitorsModalTitle", source: "visitors" },
  verifiedVisitors: { titleKey: "admin.stats.verifiedVisitors", source: "visitors", quality: "verified" },
  unverifiedVisitors: { titleKey: "admin.stats.unverifiedVisitors", source: "visitors", quality: "unverified" },
  todayIp: { titleKey: "admin.stats.todayIpModalTitle", source: "events" },
  productVisitors: { titleKey: "admin.stats.productVisitorsModalTitle", source: "visitors", eventType: "product_view" },
  checkoutVisitors: { titleKey: "admin.stats.checkoutVisitorsModalTitle", source: "visitors", eventType: "begin_checkout" },
  paidVisitors: { titleKey: "admin.stats.paidVisitorsModalTitle", source: "visitors", eventType: "order_paid" },
  authVisitors: { titleKey: "admin.stats.authVisitorsModalTitle", source: "visitors", eventType: "auth" },
  externalVisitors: { titleKey: "admin.stats.externalVisitorsModalTitle", source: "visitors", sourceType: "external" },
  campaignVisitors: { titleKey: "admin.stats.campaignVisitorsModalTitle", source: "visitors", sourceType: "campaign" }
};
const resolveStatsModal = (key, translate) => {
  const definition = modalDefinitions[key];
  if (!definition) return null;
  return {
    title: translate(definition.titleKey),
    source: definition.source,
    eventType: definition.eventType || "",
    sourceType: definition.sourceType || "",
    quality: definition.quality || ""
  };
};
const buildStatsOverviewCards = (overview, translate, formatNumber, formatPercent) => {
  var _a;
  const comparisons = overview == null ? void 0 : overview.comparisons;
  return [
    {
      label: translate("admin.stats.pageViews"),
      value: formatNumber(overview.pageViews),
      icon: "ph:chart-line-up",
      iconClass: "text-cyan-400",
      tip: translate("admin.stats.pageVisitsTip"),
      clickable: true,
      modalKey: "pageVisits",
      comparison: buildCardComparisonView(comparisons == null ? void 0 : comparisons.pageViews, comparisons, translate, formatNumber, formatPercent)
    },
    {
      label: translate("admin.stats.uniqueVisitors"),
      value: formatNumber(overview.uniqueVisitors),
      icon: "ph:users",
      iconClass: "text-purple-400",
      tip: translate("admin.stats.uniqueVisitorsTip"),
      clickable: true,
      modalKey: "uniqueVisitors",
      comparison: buildCardComparisonView(comparisons == null ? void 0 : comparisons.uniqueVisitors, comparisons, translate, formatNumber, formatPercent)
    },
    {
      label: translate("admin.stats.todayVisitors"),
      value: formatNumber((_a = overview.uniqueIps) != null ? _a : overview.todayVisitors),
      icon: "ph:globe",
      iconClass: "text-amber-400",
      tip: translate("admin.stats.todayVisitorsTip"),
      clickable: true,
      modalKey: "todayIp",
      comparison: buildCardComparisonView(comparisons == null ? void 0 : comparisons.uniqueIps, comparisons, translate, formatNumber, formatPercent)
    },
    {
      label: translate("admin.stats.productVisitors"),
      value: formatNumber(overview.productVisitors),
      icon: "ph:package",
      iconClass: "text-blue-400",
      tip: translate("admin.stats.productVisitorsTip"),
      clickable: true,
      modalKey: "productVisitors",
      comparison: null
    },
    {
      label: translate("admin.stats.checkoutVisitors"),
      value: formatNumber(overview.checkoutVisitors),
      icon: "ph:shopping-cart-simple",
      iconClass: "text-orange-400",
      tip: translate("admin.stats.checkoutVisitorsTip"),
      clickable: true,
      modalKey: "checkoutVisitors",
      comparison: null
    },
    {
      label: translate("admin.stats.paidVisitors"),
      value: formatNumber(overview.paidVisitors),
      icon: "ph:credit-card",
      iconClass: "text-emerald-400",
      tip: translate("admin.stats.paidVisitorsTip"),
      clickable: true,
      modalKey: "paidVisitors",
      comparison: null
    },
    {
      label: translate("admin.stats.authVisitors"),
      value: formatNumber(overview.authVisitors),
      icon: "ph:sign-in",
      iconClass: "text-pink-400",
      tip: translate("admin.stats.authVisitorsTip"),
      clickable: true,
      modalKey: "authVisitors",
      comparison: null
    },
    {
      label: translate("admin.stats.externalVisitors"),
      value: formatNumber(overview.externalVisitors),
      icon: "ph:share-network",
      iconClass: "text-sky-400",
      tip: translate("admin.stats.externalVisitorsTip"),
      clickable: true,
      modalKey: "externalVisitors",
      comparison: null
    },
    {
      label: translate("admin.stats.campaignVisitors"),
      value: formatNumber(overview.campaignVisitors),
      icon: "ph:megaphone",
      iconClass: "text-rose-400",
      tip: translate("admin.stats.campaignVisitorsTip"),
      clickable: true,
      modalKey: "campaignVisitors",
      comparison: null
    },
    {
      label: translate("admin.stats.conversionRate"),
      value: formatPercent(overview.conversionRate),
      icon: "ph:funnel",
      iconClass: "text-green-400",
      tip: translate("admin.stats.conversionRateTip"),
      clickable: false,
      modalKey: "",
      comparison: null
    }
  ];
};
const STATS_CHART_TOP = 8;
const STATS_CHART_HEIGHT = 38;
const buildSmoothSvgPath = (points) => {
  if (!points.length) return "";
  let path = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cpX = p0.x + (p1.x - p0.x) / 2;
    path += ` C ${cpX} ${p0.y}, ${cpX} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return path;
};
const buildStatsTrendSvgData = (series, comparisonUvRaw) => {
  if (!series || !series.length) return null;
  const normalized = series.length === 1 ? [series[0], series[0]] : series;
  const uvSeries = normalized.map((item) => Number(item.uniqueVisitors || 0));
  const pvSeries = normalized.map((item) => Number(item.pageViews || 0));
  const hasComparison = Array.isArray(comparisonUvRaw) && comparisonUvRaw.length > 0;
  const comparisonUv = hasComparison ? normalized.map((_, idx) => Number(comparisonUvRaw[Math.min(idx, comparisonUvRaw.length - 1)] || 0)) : [];
  const rawMaxUv = Math.max(...uvSeries, ...comparisonUv.length ? comparisonUv : [0], 0);
  const rawMaxPv = Math.max(...pvSeries, 0);
  const maxUv = Math.max(rawMaxUv, 5);
  const maxPv = Math.max(rawMaxPv, 5);
  const len = normalized.length;
  const points = uvSeries.map((val, i) => ({
    x: i / (len - 1) * 100,
    y: STATS_CHART_TOP + STATS_CHART_HEIGHT - val / maxUv * STATS_CHART_HEIGHT
  }));
  const secondaryPoints = pvSeries.map((val, i) => ({
    x: i / (len - 1) * 100,
    y: STATS_CHART_TOP + STATS_CHART_HEIGHT - val / maxPv * STATS_CHART_HEIGHT
  }));
  const comparisonPoints = comparisonUv.length === len ? comparisonUv.map((val, i) => ({
    x: i / (len - 1) * 100,
    y: STATS_CHART_TOP + STATS_CHART_HEIGHT - val / maxUv * STATS_CHART_HEIGHT
  })) : [];
  const linePath = buildSmoothSvgPath(points);
  const secondaryLinePath = buildSmoothSvgPath(secondaryPoints);
  const comparisonLinePath = comparisonPoints.length ? buildSmoothSvgPath(comparisonPoints) : "";
  const areaPath = `${linePath} L 100 50 L 0 50 Z`;
  return {
    points,
    linePath,
    secondaryLinePath,
    comparisonLinePath,
    areaPath,
    series: normalized,
    comparisonUv,
    maxUv: rawMaxUv,
    maxPv: rawMaxPv
  };
};
const shouldShowStatsXLabel = (index, total) => {
  if (total <= 10) return true;
  if (total <= 24) return index % 3 === 0 || index === total - 1;
  if (total <= 31) return index % 5 === 0 || index === total - 1;
  return index % 15 === 0 || index === total - 1;
};
const buildStatsBehaviorItems = (overview, translate, pageVisitorsLabel) => {
  var _a;
  const base = Number((overview == null ? void 0 : overview.uniqueVisitors) || 0);
  const rateOf = (val) => base > 0 ? Number((val / base * 100).toFixed(1)) : 0;
  const verifiedVisitors = Number((_a = overview == null ? void 0 : overview.verifiedVisitors) != null ? _a : base);
  const unverifiedVisitors = Number((overview == null ? void 0 : overview.unverifiedVisitors) || 0);
  const items = [
    {
      key: "page_view",
      modalKey: "uniqueVisitors",
      label: pageVisitorsLabel,
      visitors: Number((overview == null ? void 0 : overview.pageViewVisitors) || 0),
      rate: rateOf(Number((overview == null ? void 0 : overview.pageViewVisitors) || 0)),
      icon: "ph:eye-bold",
      iconClass: "text-cyan-500",
      barClass: "bg-cyan-500"
    },
    {
      key: "verified",
      modalKey: "verifiedVisitors",
      label: translate("admin.stats.verifiedVisitors"),
      visitors: verifiedVisitors,
      rate: rateOf(verifiedVisitors),
      icon: "ph:shield-check-bold",
      iconClass: "text-teal-500",
      barClass: "bg-teal-500"
    },
    ...unverifiedVisitors > 0 ? [{
      key: "unverified",
      modalKey: "unverifiedVisitors",
      label: translate("admin.stats.unverifiedVisitors"),
      visitors: unverifiedVisitors,
      rate: rateOf(unverifiedVisitors),
      icon: "ph:robot-bold",
      iconClass: "text-slate-400",
      barClass: "bg-slate-400"
    }] : [],
    {
      key: "external",
      modalKey: "externalVisitors",
      label: translate("admin.stats.externalVisitors"),
      visitors: Number((overview == null ? void 0 : overview.externalVisitors) || 0),
      rate: rateOf(Number((overview == null ? void 0 : overview.externalVisitors) || 0)),
      icon: "ph:share-network-bold",
      iconClass: "text-sky-500",
      barClass: "bg-sky-500"
    },
    {
      key: "campaign",
      modalKey: "campaignVisitors",
      label: translate("admin.stats.campaignVisitors"),
      visitors: Number((overview == null ? void 0 : overview.campaignVisitors) || 0),
      rate: rateOf(Number((overview == null ? void 0 : overview.campaignVisitors) || 0)),
      icon: "ph:megaphone-bold",
      iconClass: "text-rose-500",
      barClass: "bg-rose-500"
    },
    {
      key: "auth",
      modalKey: "authVisitors",
      label: translate("admin.stats.authVisitors"),
      visitors: Number((overview == null ? void 0 : overview.authVisitors) || 0),
      rate: rateOf(Number((overview == null ? void 0 : overview.authVisitors) || 0)),
      icon: "ph:sign-in-bold",
      iconClass: "text-pink-500",
      barClass: "bg-pink-500"
    },
    {
      key: "product_view",
      modalKey: "productVisitors",
      label: translate("admin.stats.productVisitors"),
      visitors: Number((overview == null ? void 0 : overview.productVisitors) || 0),
      rate: rateOf(Number((overview == null ? void 0 : overview.productVisitors) || 0)),
      icon: "ph:package-bold",
      iconClass: "text-blue-500",
      barClass: "bg-blue-500",
      isCommerce: true
    },
    {
      key: "begin_checkout",
      modalKey: "checkoutVisitors",
      label: translate("admin.stats.checkoutVisitors"),
      visitors: Number((overview == null ? void 0 : overview.checkoutVisitors) || 0),
      rate: rateOf(Number((overview == null ? void 0 : overview.checkoutVisitors) || 0)),
      icon: "ph:shopping-cart-simple-bold",
      iconClass: "text-amber-500",
      barClass: "bg-amber-500",
      isCommerce: true
    },
    {
      key: "order_paid",
      modalKey: "paidVisitors",
      label: translate("admin.stats.paidVisitors"),
      visitors: Number((overview == null ? void 0 : overview.paidVisitors) || 0),
      rate: rateOf(Number((overview == null ? void 0 : overview.paidVisitors) || 0)),
      icon: "ph:credit-card-bold",
      iconClass: "text-emerald-500",
      barClass: "bg-emerald-500",
      isCommerce: true
    }
  ];
  const hasCommerceActivity = ((overview == null ? void 0 : overview.productVisitors) || 0) > 0 || ((overview == null ? void 0 : overview.checkoutVisitors) || 0) > 0 || ((overview == null ? void 0 : overview.paidVisitors) || 0) > 0;
  if (hasCommerceActivity) {
    return items;
  }
  return items.filter((item) => !item.isCommerce);
};
const _sfc_main$a = /* @__PURE__ */ defineComponent({
  __name: "TrafficTrendPanel",
  __ssrInlineRender: true,
  props: {
    trend: {},
    hourlyTrend: {},
    overview: {},
    preset: {},
    visitorsRangeQuery: {},
    copy: {},
    annotations: {},
    sequentialFunnel: {},
    comparisonSeries: {},
    translateStatsCard: { type: Function },
    formatNumber: { type: Function },
    formatPercent: { type: Function }
  },
  emits: ["cardClick", "dateClick"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const { t, locale } = useI18n();
    const isZh = computed(() => String(locale.value || "").toLowerCase().startsWith("zh"));
    const viewMode = ref("chart");
    const hoveredIndex = ref(null);
    const showZeroCommerce = ref(false);
    const showComparison = ref(true);
    const rightMode = ref(null);
    const hasSequentialFunnel = computed(() => {
      var _a, _b;
      return Boolean((_b = (_a = props.sequentialFunnel) == null ? void 0 : _a.steps) == null ? void 0 : _b.length);
    });
    const effectiveRightMode = computed(() => {
      if (rightMode.value) return rightMode.value;
      return hasSequentialFunnel.value ? "funnel" : "behavior";
    });
    const isHourlyMode = computed(() => {
      var _a;
      return (props.preset === "today" || props.preset === "yesterday" || (((_a = props.trend) == null ? void 0 : _a.length) || 0) <= 1) && Array.isArray(props.hourlyTrend) && props.hourlyTrend.length > 0;
    });
    const activeSeries = computed(() => {
      if (isHourlyMode.value && props.hourlyTrend) {
        return props.hourlyTrend;
      }
      return props.trend || [];
    });
    const hasComparisonSeries = computed(() => {
      var _a;
      const arr = (_a = props.comparisonSeries) == null ? void 0 : _a.uniqueVisitors;
      return Boolean(
        Array.isArray(arr) && arr.length > 0 && arr.length === activeSeries.value.length && arr.some((v) => v > 0)
      );
    });
    const svgData = computed(() => {
      var _a;
      return buildStatsTrendSvgData(
        activeSeries.value,
        showComparison.value && hasComparisonSeries.value ? (_a = props.comparisonSeries) == null ? void 0 : _a.uniqueVisitors : null
      );
    });
    const hoveredComparisonUv = computed(() => {
      var _a, _b;
      if (hoveredIndex.value === null || !hasComparisonSeries.value) return null;
      const val = (_b = (_a = props.comparisonSeries) == null ? void 0 : _a.uniqueVisitors) == null ? void 0 : _b[hoveredIndex.value];
      return typeof val === "number" ? val : null;
    });
    const hoveredComparisonDelta = computed(() => {
      if (hoveredComparisonUv.value === null || !hoveredPointData.value) return null;
      const cur = Number(hoveredPointData.value.uniqueVisitors || 0);
      const prev = hoveredComparisonUv.value;
      if (prev === 0 && cur === 0) return null;
      if (prev === 0) return { text: isZh.value ? "\u65B0\u589E" : "new", cls: "text-emerald-600 dark:text-emerald-400" };
      const pctVal = Number(((cur - prev) / prev * 100).toFixed(0));
      if (pctVal > 0) return { text: `+${pctVal}%`, cls: "text-emerald-600 dark:text-emerald-400" };
      if (pctVal < 0) return { text: `${pctVal}%`, cls: "text-rose-600 dark:text-rose-400" };
      return { text: "0%", cls: "text-gray-400" };
    });
    const formatYAxisNumber = (value) => {
      if (value >= 1e4) return `${(value / 1e3).toFixed(0)}k`;
      if (value >= 1e3) return `${(value / 1e3).toFixed(1)}k`;
      return String(Math.round(value));
    };
    const yAxisTopLabel = computed(() => {
      var _a;
      return formatYAxisNumber(Math.max(((_a = svgData.value) == null ? void 0 : _a.maxUv) || 0, 5));
    });
    const yAxisMidLabel = computed(() => {
      var _a;
      return formatYAxisNumber(Math.max(((_a = svgData.value) == null ? void 0 : _a.maxUv) || 0, 5) / 2);
    });
    const annotationsByDate = computed(() => {
      const map = /* @__PURE__ */ new Map();
      for (const item of props.annotations || []) {
        const list = map.get(item.date) || [];
        list.push(item);
        map.set(item.date, list);
      }
      return map;
    });
    const annotationMarkers = computed(() => {
      if (!svgData.value || isHourlyMode.value) return [];
      const markers = [];
      svgData.value.series.forEach((pt, idx) => {
        var _a;
        const items = annotationsByDate.value.get(pt.date);
        if (items && items.length > 0 && ((_a = svgData.value) == null ? void 0 : _a.points[idx])) {
          markers.push({ index: idx, x: svgData.value.points[idx].x, items });
        }
      });
      return markers;
    });
    const hoveredPointData = computed(() => {
      if (hoveredIndex.value === null || !svgData.value) return null;
      return svgData.value.series[hoveredIndex.value] || null;
    });
    const hoveredAnnotations = computed(() => {
      var _a;
      const date = (_a = hoveredPointData.value) == null ? void 0 : _a.date;
      if (!date || isHourlyMode.value) return [];
      return annotationsByDate.value.get(date) || [];
    });
    const funnelStepLabel = (key) => {
      const zh = {
        visited: "\u5168\u7AD9\u8FDB\u7AD9 UV",
        verified: "\u9AD8\u7F6E\u4FE1\u771F\u4EBA UV",
        product_intent: "\u5546\u54C1 / \u8D2D\u4E70\u610F\u5411",
        checkout: "\u53D1\u8D77\u7ED3\u8D26",
        paid: "\u652F\u4ED8\u6210\u529F",
        deep_browse: "\u6DF1\u5EA6\u6D4F\u89C8 (\u22652 \u9875)",
        auth: "\u6CE8\u518C / \u767B\u5F55"
      };
      const en = {
        visited: "All Visitors",
        verified: "Verified Humans",
        product_intent: "Product / Buying Intent",
        checkout: "Started Checkout",
        paid: "Paid Customers",
        deep_browse: "Deep Browse (\u22652 pages)",
        auth: "Sign up / Sign in"
      };
      return (isZh.value ? zh[key] : en[key]) || key;
    };
    const funnelStepBarClass = (key) => {
      if (key === "visited") return "bg-cyan-500";
      if (key === "verified") return "bg-teal-500";
      if (key === "product_intent" || key === "deep_browse") return "bg-blue-500";
      if (key === "checkout") return "bg-amber-500";
      if (key === "paid") return "bg-emerald-500";
      return "bg-pink-500";
    };
    const maxPageViews = computed(
      () => Math.max(...activeSeries.value.map((item) => Number(item.pageViews || 0)), 1)
    );
    const maxUniqueVisitors = computed(
      () => Math.max(...activeSeries.value.map((item) => Number(item.uniqueVisitors || 0)), 1)
    );
    const maxPageViewsLabel = computed(
      () => Math.max(...activeSeries.value.map((item) => Number(item.pageViews || 0)), 0)
    );
    const maxUniqueVisitorsLabel = computed(
      () => Math.max(...activeSeries.value.map((item) => Number(item.uniqueVisitors || 0)), 0)
    );
    const avgPagesPerVisitor = computed(() => {
      var _a, _b;
      const uv = Number(((_a = props.overview) == null ? void 0 : _a.uniqueVisitors) || 0);
      const pv = Number(((_b = props.overview) == null ? void 0 : _b.pageViews) || 0);
      return uv > 0 ? (pv / uv).toFixed(1) : "0.0";
    });
    const allBehaviorItems = computed(() => {
      var _a, _b, _c, _d;
      return buildStatsBehaviorItems(
        { ...props.overview, productVisitors: ((_a = props.overview) == null ? void 0 : _a.productVisitors) || 0, checkoutVisitors: ((_b = props.overview) == null ? void 0 : _b.checkoutVisitors) || 0, paidVisitors: Math.max(((_c = props.overview) == null ? void 0 : _c.paidVisitors) || 0, showZeroCommerce.value ? 0 : 0) },
        props.translateStatsCard,
        ((_d = props.copy) == null ? void 0 : _d.pageVisitors) || "\u9875\u9762\u8BBF\u95EE\u8BBF\u5BA2"
      );
    });
    const hasHiddenCommerceItems = computed(() => {
      const ov = props.overview;
      return ((ov == null ? void 0 : ov.productVisitors) || 0) === 0 && ((ov == null ? void 0 : ov.checkoutVisitors) || 0) === 0 && ((ov == null ? void 0 : ov.paidVisitors) || 0) === 0;
    });
    const displayedBehaviorItems = computed(() => {
      var _a, _b, _c, _d, _e, _f, _g;
      if (!showZeroCommerce.value) return allBehaviorItems.value;
      const base = Number(((_a = props.overview) == null ? void 0 : _a.uniqueVisitors) || 0);
      const rateOf = (val) => base > 0 ? Number((val / base * 100).toFixed(1)) : 0;
      return [
        ...allBehaviorItems.value,
        {
          key: "product_view",
          modalKey: "productVisitors",
          label: props.translateStatsCard("admin.stats.productVisitors"),
          visitors: Number(((_b = props.overview) == null ? void 0 : _b.productVisitors) || 0),
          rate: rateOf(Number(((_c = props.overview) == null ? void 0 : _c.productVisitors) || 0)),
          icon: "ph:package-bold",
          iconClass: "text-blue-500",
          barClass: "bg-blue-500"
        },
        {
          key: "begin_checkout",
          modalKey: "checkoutVisitors",
          label: props.translateStatsCard("admin.stats.checkoutVisitors"),
          visitors: Number(((_d = props.overview) == null ? void 0 : _d.checkoutVisitors) || 0),
          rate: rateOf(Number(((_e = props.overview) == null ? void 0 : _e.checkoutVisitors) || 0)),
          icon: "ph:shopping-cart-simple-bold",
          iconClass: "text-amber-500",
          barClass: "bg-amber-500"
        },
        {
          key: "order_paid",
          modalKey: "paidVisitors",
          label: props.translateStatsCard("admin.stats.paidVisitors"),
          visitors: Number(((_f = props.overview) == null ? void 0 : _f.paidVisitors) || 0),
          rate: rateOf(Number(((_g = props.overview) == null ? void 0 : _g.paidVisitors) || 0)),
          icon: "ph:credit-card-bold",
          iconClass: "text-emerald-500",
          barClass: "bg-emerald-500"
        }
      ];
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d;
      const _component_UIcon = _sfc_main$J;
      const _component_NuxtLink = __nuxt_component_3$2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "grid grid-cols-1 xl:grid-cols-[1.55fr_1fr] gap-4 mb-5" }, _attrs))} data-v-7b3ffed9><div class="admin-surface rounded-2xl p-5 flex flex-col justify-between" data-v-7b3ffed9><div data-v-7b3ffed9><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4" data-v-7b3ffed9><div data-v-7b3ffed9><div class="flex items-center gap-2" data-v-7b3ffed9><h2 class="text-[15px] font-semibold tracking-tight text-zinc-950 dark:text-zinc-50" data-v-7b3ffed9>${ssrInterpolate(unref(t)("admin.stats.trafficTrend", "\u6D41\u91CF\u4E0E\u8BBF\u95EE\u8D8B\u52BF"))}</h2>`);
      if (isHourlyMode.value) {
        _push(`<span class="px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-white/[0.06] text-zinc-500 dark:text-zinc-400 text-[10px] font-medium" data-v-7b3ffed9> 24h \u5206\u65F6\u89C6\u56FE </span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><p class="text-xs text-zinc-400 dark:text-zinc-500 mt-0.5" data-v-7b3ffed9>${ssrInterpolate(isHourlyMode.value ? "\u6309\u5C0F\u65F6\u7EDF\u8BA1\u7684\u72EC\u7ACB\u8BBF\u5BA2 (UV) \u4E0E\u9875\u9762\u6D4F\u89C8 (PV) \u6CE2\u52A8" : unref(t)("admin.stats.trafficTrendSubtitle", "\u6309\u65E5\u7EDF\u8BA1\u7684\u72EC\u7ACB\u8BBF\u5BA2\u4E0E\u9875\u9762\u6D4F\u89C8\u8D8B\u52BF"))}</p></div><div class="flex items-center gap-3 flex-wrap" data-v-7b3ffed9><div class="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400" data-v-7b3ffed9><div class="flex items-center gap-1.5" data-v-7b3ffed9><div class="w-2 h-2 rounded-full bg-indigo-500" data-v-7b3ffed9></div><span data-v-7b3ffed9>${ssrInterpolate(unref(t)("admin.stats.uniqueVisitors", "\u72EC\u7ACB\u8BBF\u5BA2 UV"))}</span></div><div class="flex items-center gap-1.5" data-v-7b3ffed9><div class="w-3 h-0 border-t-[1.5px] border-dashed border-zinc-400 dark:border-zinc-500" data-v-7b3ffed9></div><span data-v-7b3ffed9>${ssrInterpolate(unref(t)("admin.stats.pageViews", "\u9875\u9762\u6D4F\u89C8 PV"))}</span></div>`);
      if (hasComparisonSeries.value) {
        _push(`<button type="button" class="${ssrRenderClass([showComparison.value ? "border-zinc-300 dark:border-white/20 bg-zinc-100 dark:bg-white/[0.08] text-zinc-800 dark:text-zinc-100 font-medium" : "border-zinc-200/80 dark:border-white/[0.08] text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200", "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border text-[11px] transition cursor-pointer"])}" data-v-7b3ffed9><span class="w-3 h-0 border-t-2 border-dashed border-zinc-400" data-v-7b3ffed9></span><span data-v-7b3ffed9>${ssrInterpolate(isZh.value ? "\u5BF9\u6BD4\u540C\u671F" : "Prev period")}</span></button>`);
      } else {
        _push(`<!---->`);
      }
      if (!isHourlyMode.value && annotationMarkers.value.length > 0) {
        _push(`<div class="flex items-center gap-1.5" data-v-7b3ffed9><div class="w-2 h-2 rounded-full bg-amber-500" data-v-7b3ffed9></div><span data-v-7b3ffed9>${ssrInterpolate(isZh.value ? "\u53D1\u7248 / \u6587\u7AE0" : "Releases / Posts")}</span></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="admin-segment" data-v-7b3ffed9><button type="button" class="admin-segment-item !py-1"${ssrRenderAttr("data-active", viewMode.value === "chart")} data-v-7b3ffed9>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:chart-line-up",
        class: "w-3.5 h-3.5"
      }, null, _parent));
      _push(` \u66F2\u7EBF\u56FE </button><button type="button" class="admin-segment-item !py-1"${ssrRenderAttr("data-active", viewMode.value === "table")} data-v-7b3ffed9>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:list-numbers",
        class: "w-3.5 h-3.5"
      }, null, _parent));
      _push(` \u660E\u7EC6\u8868 </button></div></div></div>`);
      if (viewMode.value === "chart") {
        _push(`<div class="${ssrRenderClass([svgData.value ? "pl-11" : "", "h-[192px] w-full relative group pb-6"])}" data-v-7b3ffed9>`);
        if (svgData.value) {
          _push(`<div class="pointer-events-none absolute left-0 top-0 bottom-6 w-10 flex flex-col justify-between items-end pr-2 py-2 text-[10px] font-mono text-zinc-400 dark:text-zinc-500 tabular-nums" data-v-7b3ffed9><span class="truncate max-w-full" data-v-7b3ffed9>${ssrInterpolate(yAxisTopLabel.value)}</span><span class="truncate max-w-full" data-v-7b3ffed9>${ssrInterpolate(yAxisMidLabel.value)}</span><span data-v-7b3ffed9>0</span></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="relative w-full h-full" data-v-7b3ffed9>`);
        if (svgData.value) {
          _push(`<svg class="w-full h-full overflow-visible" viewBox="0 0 100 50" preserveAspectRatio="none" data-v-7b3ffed9><defs data-v-7b3ffed9><linearGradient id="stats-trend-area-indigo" x1="0" y1="0" x2="0" y2="1" data-v-7b3ffed9><stop offset="0%" stop-color="#6366f1" stop-opacity="0.18" data-v-7b3ffed9></stop><stop offset="100%" stop-color="#6366f1" stop-opacity="0" data-v-7b3ffed9></stop></linearGradient></defs><g stroke="currentColor" class="text-zinc-200/80 dark:text-white/[0.06]" stroke-width="1" vector-effect="non-scaling-stroke" data-v-7b3ffed9><!--[-->`);
          ssrRenderList(5, (i) => {
            _push(`<line x1="0"${ssrRenderAttr("y1", unref(STATS_CHART_TOP) + (i - 1) * (unref(STATS_CHART_HEIGHT) / 4))} x2="100"${ssrRenderAttr("y2", unref(STATS_CHART_TOP) + (i - 1) * (unref(STATS_CHART_HEIGHT) / 4))} vector-effect="non-scaling-stroke" data-v-7b3ffed9></line>`);
          });
          _push(`<!--]--></g><path${ssrRenderAttr("d", svgData.value.areaPath)} fill="url(#stats-trend-area-indigo)" class="transition-all duration-500" data-v-7b3ffed9></path>`);
          if (svgData.value.secondaryLinePath) {
            _push(`<path${ssrRenderAttr("d", svgData.value.secondaryLinePath)} fill="none" stroke="#71717a" stroke-width="1.35" stroke-dasharray="3 3" stroke-linecap="round" stroke-linejoin="round" opacity="0.6" vector-effect="non-scaling-stroke" data-v-7b3ffed9></path>`);
          } else {
            _push(`<!---->`);
          }
          if (showComparison.value && svgData.value.comparisonLinePath) {
            _push(`<path${ssrRenderAttr("d", svgData.value.comparisonLinePath)} fill="none" stroke="#94a3b8" stroke-width="1.35" stroke-dasharray="4 3" stroke-linecap="round" stroke-linejoin="round" opacity="0.7" vector-effect="non-scaling-stroke" data-v-7b3ffed9></path>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<path${ssrRenderAttr("d", svgData.value.linePath)} fill="none" stroke="#6366f1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" data-v-7b3ffed9></path>`);
          if (!isHourlyMode.value && annotationMarkers.value.length > 0) {
            _push(`<g data-v-7b3ffed9><!--[-->`);
            ssrRenderList(annotationMarkers.value, (marker) => {
              _push(`<line${ssrRenderAttr("x1", marker.x)} y1="3"${ssrRenderAttr("x2", marker.x)} y2="46" stroke="#f59e0b" stroke-width="1" stroke-dasharray="2 2" opacity="0.5" vector-effect="non-scaling-stroke" data-v-7b3ffed9></line>`);
            });
            _push(`<!--]--></g>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<!--[-->`);
          ssrRenderList(svgData.value.points, (point, index) => {
            _push(`<rect${ssrRenderAttr("x", index === 0 ? 0 : point.x - 50 / Math.max(svgData.value.points.length - 1, 1))} y="0"${ssrRenderAttr("width", 100 / Math.max(svgData.value.points.length - 1, 1))} height="50" fill="transparent" class="${ssrRenderClass(!isHourlyMode.value ? "cursor-pointer" : "cursor-crosshair")}" data-v-7b3ffed9></rect>`);
          });
          _push(`<!--]--></svg>`);
        } else {
          _push(`<!---->`);
        }
        if (svgData.value && !isHourlyMode.value && annotationMarkers.value.length > 0) {
          _push(`<!--[-->`);
          ssrRenderList(annotationMarkers.value, (marker) => {
            _push(`<div class="pointer-events-none absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500 ring-2 ring-white dark:ring-[#111113]" style="${ssrRenderStyle({ left: `${marker.x}%`, top: "6%" })}" data-v-7b3ffed9></div>`);
          });
          _push(`<!--]-->`);
        } else {
          _push(`<!---->`);
        }
        if (svgData.value && hoveredIndex.value !== null && svgData.value.points[hoveredIndex.value]) {
          _push(`<!--[--><div class="pointer-events-none absolute top-0 bottom-0 w-px border-l border-dashed border-zinc-300 dark:border-white/20" style="${ssrRenderStyle({ left: `${svgData.value.points[hoveredIndex.value].x}%` })}" data-v-7b3ffed9></div><div class="pointer-events-none absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-indigo-500 bg-white dark:bg-[#111113] shadow-xs transition-all duration-100" style="${ssrRenderStyle({
            left: `${svgData.value.points[hoveredIndex.value].x}%`,
            top: `${svgData.value.points[hoveredIndex.value].y / 50 * 100}%`
          })}" data-v-7b3ffed9></div><!--]-->`);
        } else {
          _push(`<!---->`);
        }
        if (!svgData.value) {
          _push(`<div class="w-full h-full flex flex-col items-center justify-center text-zinc-400 dark:text-zinc-500 text-xs py-8" data-v-7b3ffed9>`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:chart-line-up",
            class: "w-6 h-6 mb-1.5 opacity-35"
          }, null, _parent));
          _push(`<span data-v-7b3ffed9>${ssrInterpolate(isZh.value ? "\u6682\u65E0\u8D70\u52BF\u6570\u636E" : "No trend data")}</span></div>`);
        } else {
          _push(`<!---->`);
        }
        if ((_b = (_a = svgData.value) == null ? void 0 : _a.series) == null ? void 0 : _b.length) {
          _push(`<div class="absolute -bottom-5 left-0 w-full flex justify-between" data-v-7b3ffed9><!--[-->`);
          ssrRenderList(svgData.value.series, (item, i) => {
            _push(`<span class="text-[10px] font-mono text-zinc-400 dark:text-zinc-500 whitespace-nowrap absolute transform -translate-x-1/2 tabular-nums" style="${ssrRenderStyle({ left: `${Number(i) / Math.max(svgData.value.series.length - 1, 1) * 100}%` })}" data-v-7b3ffed9>`);
            if (unref(shouldShowStatsXLabel)(Number(i), svgData.value.series.length)) {
              _push(`<!--[-->${ssrInterpolate(item.label)}<!--]-->`);
            } else {
              _push(`<!---->`);
            }
            _push(`</span>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(`<!---->`);
        }
        if (hoveredIndex.value !== null && hoveredPointData.value && svgData.value) {
          _push(`<div class="absolute z-30 bg-white/95 dark:bg-[#18181c]/95 backdrop-blur-md border border-zinc-200/90 dark:border-white/[0.1] rounded-xl px-3 py-2.5 shadow-lg pointer-events-none transform -translate-x-1/2 -translate-y-full mb-3" style="${ssrRenderStyle({
            left: `${Math.min(86, Math.max(14, ((_c = svgData.value.points[hoveredIndex.value]) == null ? void 0 : _c.x) || 50))}%`,
            top: `${(((_d = svgData.value.points[hoveredIndex.value]) == null ? void 0 : _d.y) || 25) / 50 * 100}%`
          })}" data-v-7b3ffed9><div class="text-[10px] font-medium font-mono text-zinc-400 dark:text-zinc-500 mb-1.5 border-b border-zinc-100 dark:border-white/[0.06] pb-1" data-v-7b3ffed9>${ssrInterpolate(hoveredPointData.value.label)}</div><div class="space-y-1 min-w-[140px] tabular-nums" data-v-7b3ffed9><div class="flex items-center justify-between gap-3" data-v-7b3ffed9><span class="text-xs text-zinc-500 dark:text-zinc-400" data-v-7b3ffed9>\u72EC\u7ACB\u8BBF\u5BA2 UV</span><span class="text-xs font-semibold text-indigo-600 dark:text-indigo-400" data-v-7b3ffed9>${ssrInterpolate(__props.formatNumber(hoveredPointData.value.uniqueVisitors))}</span></div>`);
          if (showComparison.value && hoveredComparisonUv.value !== null) {
            _push(`<div class="flex items-center justify-between gap-3" data-v-7b3ffed9><span class="text-xs text-zinc-500 dark:text-zinc-400" data-v-7b3ffed9>${ssrInterpolate(isZh.value ? "\u4E0A\u5468\u671F\u540C\u671F UV" : "Prev Period UV")}</span><span class="text-xs font-medium text-zinc-600 dark:text-zinc-300 tabular-nums" data-v-7b3ffed9>${ssrInterpolate(__props.formatNumber(hoveredComparisonUv.value))} `);
            if (hoveredComparisonDelta.value) {
              _push(`<span class="${ssrRenderClass(hoveredComparisonDelta.value.cls)}" data-v-7b3ffed9>(${ssrInterpolate(hoveredComparisonDelta.value.text)})</span>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</span></div>`);
          } else {
            _push(`<!---->`);
          }
          if (!isHourlyMode.value && typeof hoveredPointData.value.verifiedVisitors === "number") {
            _push(`<div class="flex items-center justify-between gap-3" data-v-7b3ffed9><span class="text-xs text-zinc-500 dark:text-zinc-400" data-v-7b3ffed9>${ssrInterpolate(__props.copy.verifiedVisitors)}</span><span class="text-xs font-semibold text-emerald-600 dark:text-emerald-400" data-v-7b3ffed9>${ssrInterpolate(__props.formatNumber(hoveredPointData.value.verifiedVisitors))}</span></div>`);
          } else {
            _push(`<!---->`);
          }
          if (!isHourlyMode.value && (hoveredPointData.value.unverifiedVisitors || 0) > 0) {
            _push(`<div class="flex items-center justify-between gap-3" data-v-7b3ffed9><span class="text-xs text-zinc-500 dark:text-zinc-400" data-v-7b3ffed9>${ssrInterpolate(__props.copy.unverifiedVisitors)}</span><span class="text-xs font-semibold text-amber-600 dark:text-amber-400" data-v-7b3ffed9>${ssrInterpolate(__props.formatNumber(hoveredPointData.value.unverifiedVisitors))}</span></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<div class="flex items-center justify-between gap-3" data-v-7b3ffed9><span class="text-xs text-zinc-500 dark:text-zinc-400" data-v-7b3ffed9>\u9875\u9762\u6D4F\u89C8 PV</span><span class="text-xs font-semibold text-zinc-900 dark:text-zinc-100" data-v-7b3ffed9>${ssrInterpolate(__props.formatNumber(hoveredPointData.value.pageViews))}</span></div>`);
          if ((hoveredPointData.value.authVisitors || 0) > 0) {
            _push(`<div class="flex items-center justify-between gap-3" data-v-7b3ffed9><span class="text-xs text-zinc-500 dark:text-zinc-400" data-v-7b3ffed9>\u767B\u5F55/\u6CE8\u518C</span><span class="text-xs font-semibold text-zinc-900 dark:text-zinc-100" data-v-7b3ffed9>${ssrInterpolate(__props.formatNumber(hoveredPointData.value.authVisitors))}</span></div>`);
          } else {
            _push(`<!---->`);
          }
          if ((hoveredPointData.value.paidVisitors || 0) > 0) {
            _push(`<div class="flex items-center justify-between gap-3" data-v-7b3ffed9><span class="text-xs text-zinc-500 dark:text-zinc-400" data-v-7b3ffed9>\u4ED8\u8D39\u8BBF\u5BA2</span><span class="text-xs font-semibold text-emerald-600 dark:text-emerald-400" data-v-7b3ffed9>${ssrInterpolate(__props.formatNumber(hoveredPointData.value.paidVisitors))}</span></div>`);
          } else {
            _push(`<!---->`);
          }
          if (hoveredAnnotations.value.length > 0) {
            _push(`<div class="mt-1.5 pt-1.5 border-t border-zinc-100 dark:border-white/[0.06] space-y-1 max-w-[200px]" data-v-7b3ffed9><!--[-->`);
            ssrRenderList(hoveredAnnotations.value.slice(0, 3), (ann, aIdx) => {
              _push(`<div class="flex items-center gap-1 text-[11px] text-amber-600 dark:text-amber-400" data-v-7b3ffed9>`);
              _push(ssrRenderComponent(_component_UIcon, {
                name: ann.type === "release" ? "ph:rocket-launch" : "ph:article",
                class: "w-3 h-3 shrink-0"
              }, null, _parent));
              _push(`<span class="truncate" data-v-7b3ffed9>${ssrInterpolate(ann.title)}</span></div>`);
            });
            _push(`<!--]--></div>`);
          } else {
            _push(`<!---->`);
          }
          if (!isHourlyMode.value) {
            _push(`<div class="pt-1 text-[10px] text-zinc-400 dark:text-zinc-500" data-v-7b3ffed9> \u70B9\u51FB\u67E5\u770B\u5F53\u65E5\u8BBF\u5BA2\u660E\u7EC6 </div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div>`);
      } else {
        _push(`<div class="max-h-[220px] overflow-y-auto pr-1 space-y-2.5" data-v-7b3ffed9><!--[-->`);
        ssrRenderList(activeSeries.value, (item) => {
          _push(`<div class="${ssrRenderClass([!isHourlyMode.value ? "cursor-pointer hover:bg-zinc-900/[0.025] dark:hover:bg-white/[0.03]" : "", "grid grid-cols-[64px_1fr_64px_64px_56px] gap-2.5 items-center text-xs rounded-lg px-1 -mx-1 transition-colors"])}" data-v-7b3ffed9><div class="text-zinc-500 dark:text-zinc-400 font-mono tabular-nums" data-v-7b3ffed9>${ssrInterpolate(item.label)}</div><div class="space-y-1.5 bg-zinc-100/80 dark:bg-white/[0.04] rounded-lg p-1.5" data-v-7b3ffed9><div class="h-1.5 rounded-full bg-zinc-200/70 dark:bg-white/[0.06] overflow-hidden" data-v-7b3ffed9><div class="h-full rounded-full bg-indigo-500" style="${ssrRenderStyle({ width: `${unref(getStatsTrendWidth)(item.uniqueVisitors, maxUniqueVisitors.value)}%` })}" data-v-7b3ffed9></div></div><div class="h-1.5 rounded-full bg-zinc-200/70 dark:bg-white/[0.06] overflow-hidden" data-v-7b3ffed9><div class="h-full rounded-full bg-zinc-500 dark:bg-zinc-400" style="${ssrRenderStyle({ width: `${unref(getStatsTrendWidth)(item.pageViews, maxPageViews.value)}%` })}" data-v-7b3ffed9></div></div></div><div class="text-right font-mono text-indigo-600 dark:text-indigo-400 leading-tight tabular-nums" data-v-7b3ffed9><div data-v-7b3ffed9>${ssrInterpolate(__props.formatNumber(item.uniqueVisitors))} UV</div>`);
          if (!isHourlyMode.value && typeof item.verifiedVisitors === "number") {
            _push(`<div class="text-[10px] text-emerald-600 dark:text-emerald-400"${ssrRenderAttr("title", __props.copy.verifiedVisitors)} data-v-7b3ffed9>${ssrInterpolate(__props.formatNumber(item.verifiedVisitors))} ${ssrInterpolate(__props.copy.badgeVerified)}</div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div><div class="text-right font-mono text-zinc-700 dark:text-zinc-300 tabular-nums" data-v-7b3ffed9>${ssrInterpolate(__props.formatNumber(item.pageViews))} PV</div><div class="text-right font-mono text-emerald-600 dark:text-emerald-400 tabular-nums" data-v-7b3ffed9>${ssrInterpolate(__props.formatNumber(item.paidVisitors || 0))} \u4ED8</div></div>`);
        });
        _push(`<!--]--></div>`);
      }
      _push(`</div><div class="mt-3 pt-3 border-t border-zinc-100 dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400 tabular-nums" data-v-7b3ffed9><div class="flex items-center gap-4" data-v-7b3ffed9><span data-v-7b3ffed9> \u5CF0\u503C UV <strong class="text-zinc-900 dark:text-zinc-100 font-mono" data-v-7b3ffed9>${ssrInterpolate(__props.formatNumber(maxUniqueVisitorsLabel.value))}</strong></span><span data-v-7b3ffed9> \u5CF0\u503C PV <strong class="text-zinc-900 dark:text-zinc-100 font-mono" data-v-7b3ffed9>${ssrInterpolate(__props.formatNumber(maxPageViewsLabel.value))}</strong></span></div><span class="text-[11px] text-zinc-400 dark:text-zinc-500" data-v-7b3ffed9> \u4EBA\u5747\u6D4F\u89C8\u6DF1\u5EA6 <strong class="text-indigo-600 dark:text-indigo-400 font-mono" data-v-7b3ffed9>${ssrInterpolate(avgPagesPerVisitor.value)}</strong> \u9875/\u4EBA </span></div></div><div class="admin-surface rounded-2xl p-5 flex flex-col justify-between" data-v-7b3ffed9><div data-v-7b3ffed9><div class="flex items-center justify-between gap-2 mb-3 flex-wrap" data-v-7b3ffed9><div data-v-7b3ffed9><h2 class="text-[15px] font-semibold tracking-tight text-zinc-950 dark:text-zinc-50" data-v-7b3ffed9>${ssrInterpolate(effectiveRightMode.value === "funnel" ? isZh.value ? "\u6709\u5E8F\u8F6C\u5316\u6F0F\u6597" : "Conversion Funnel" : __props.copy.behavior)}</h2><p class="text-xs text-zinc-400 dark:text-zinc-500 mt-0.5" data-v-7b3ffed9>${ssrInterpolate(effectiveRightMode.value === "funnel" ? isZh.value ? "\u5C55\u793A\u6BCF\u4E00\u6B65\u76F8\u5BF9\u4E0A\u4E00\u6B65\u7684\u63A8\u8FDB\u8F6C\u5316\u7387\u4E0E\u6D41\u5931\u6BD4\u4F8B" : "Step-by-step progression and drop-off rates" : __props.copy.behaviorSubtitle)}</p></div><div class="flex items-center gap-1.5" data-v-7b3ffed9>`);
      if (hasSequentialFunnel.value) {
        _push(`<div class="admin-segment" data-v-7b3ffed9><button type="button" class="admin-segment-item !px-2 !py-0.5 !text-[11px]"${ssrRenderAttr("data-active", effectiveRightMode.value === "funnel")} data-v-7b3ffed9>${ssrInterpolate(isZh.value ? "\u6F0F\u6597" : "Funnel")}</button><button type="button" class="admin-segment-item !px-2 !py-0.5 !text-[11px]"${ssrRenderAttr("data-active", effectiveRightMode.value === "behavior")} data-v-7b3ffed9>${ssrInterpolate(isZh.value ? "\u5206\u5E03" : "Breakdown")}</button></div>`);
      } else {
        _push(`<!---->`);
      }
      if (effectiveRightMode.value === "behavior" && hasHiddenCommerceItems.value) {
        _push(`<button type="button" class="text-[11px] text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer transition-colors" data-v-7b3ffed9>${ssrInterpolate(showZeroCommerce.value ? "\u6536\u8D77\u7535\u5546\u9879" : "\u5C55\u5F00\u7535\u5546\u6F0F\u6597")}</button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div>`);
      if (effectiveRightMode.value === "funnel" && __props.sequentialFunnel) {
        _push(`<div class="space-y-3 mt-3" data-v-7b3ffed9><!--[-->`);
        ssrRenderList(__props.sequentialFunnel.steps, (step, sIdx) => {
          _push(`<div role="link" class="space-y-1.5 p-1.5 -mx-1.5 rounded-xl hover:bg-gray-50 dark:hover:bg-white/[0.03] transition cursor-pointer group" data-v-7b3ffed9><div class="flex items-center justify-between text-xs gap-2" data-v-7b3ffed9><span class="font-medium text-gray-700 dark:text-gray-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 flex items-center gap-1.5 transition-colors" data-v-7b3ffed9><span class="inline-flex items-center justify-center w-4 h-4 rounded-full bg-gray-100 dark:bg-white/10 text-[10px] font-mono text-gray-500" data-v-7b3ffed9>${ssrInterpolate(sIdx + 1)}</span> ${ssrInterpolate(funnelStepLabel(step.key))}</span><span class="font-mono text-[11px] flex items-center gap-1.5 shrink-0 tabular-nums" data-v-7b3ffed9><strong class="text-gray-900 dark:text-white" data-v-7b3ffed9>${ssrInterpolate(__props.formatNumber(step.visitors))}</strong><span class="text-gray-400" data-v-7b3ffed9>(${ssrInterpolate(__props.formatPercent(step.overallRate))})</span>`);
          if (sIdx > 0) {
            _push(`<span class="${ssrRenderClass([step.stepRate >= 30 ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : step.stepRate >= 10 ? "bg-amber-500/10 text-amber-600 dark:text-amber-400" : "bg-rose-500/10 text-rose-600 dark:text-rose-400", "px-1.5 py-0.5 rounded text-[10px] font-semibold"])}"${ssrRenderAttr("title", isZh.value ? `\u8F83\u4E0A\u4E00\u6B65\u6D41\u5931 ${step.dropoffRate}%` : `Drop-off ${step.dropoffRate}% from previous step`)} data-v-7b3ffed9>${ssrInterpolate(isZh.value ? "\u6B65\u8FDB" : "step")} ${ssrInterpolate(__props.formatPercent(step.stepRate))}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</span></div><div class="h-2 rounded-full bg-gray-100 dark:bg-white/5 overflow-hidden" data-v-7b3ffed9><div class="${ssrRenderClass([funnelStepBarClass(step.key), "h-full rounded-full transition-all duration-500"])}" style="${ssrRenderStyle({ width: `${Math.max(step.visitors > 0 ? 3 : 0, step.overallRate)}%` })}" data-v-7b3ffed9></div></div></div>`);
        });
        _push(`<!--]-->`);
        if (__props.sequentialFunnel.mode === "commerce" && (__props.sequentialFunnel.authVisitors > 0 || __props.sequentialFunnel.directCheckoutVisitors > 0)) {
          _push(`<div class="pt-1 flex flex-wrap items-center gap-2 text-[11px] text-gray-400" data-v-7b3ffed9><span data-v-7b3ffed9>${ssrInterpolate(isZh.value ? "\u767B\u5F55/\u6CE8\u518C" : "Auth")}: <strong class="font-mono text-gray-700 dark:text-gray-200" data-v-7b3ffed9>${ssrInterpolate(__props.formatNumber(__props.sequentialFunnel.authVisitors))}</strong> (${ssrInterpolate(__props.formatPercent(__props.sequentialFunnel.authRate))})</span>`);
          if (__props.sequentialFunnel.directCheckoutVisitors > 0) {
            _push(`<span data-v-7b3ffed9> \xB7 ${ssrInterpolate(isZh.value ? "\u76F4\u8FBE\u7ED3\u8D26(\u672A\u8FDB\u5546\u54C1\u8BE6\u60C5\u9875)" : "Direct checkout")}: <strong class="font-mono text-gray-700 dark:text-gray-200" data-v-7b3ffed9>${ssrInterpolate(__props.formatNumber(__props.sequentialFunnel.directCheckoutVisitors))}</strong></span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<div class="space-y-3 mt-3" data-v-7b3ffed9><!--[-->`);
        ssrRenderList(displayedBehaviorItems.value, (step) => {
          _push(`<div role="link" class="space-y-1.5 p-1.5 -mx-1.5 rounded-xl hover:bg-gray-50 dark:hover:bg-white/[0.03] transition cursor-pointer group" data-v-7b3ffed9><div class="flex items-center justify-between text-xs" data-v-7b3ffed9><span class="font-medium text-gray-700 dark:text-gray-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 flex items-center gap-1.5 transition-colors" data-v-7b3ffed9>`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: step.icon,
            class: ["w-3.5 h-3.5", step.iconClass]
          }, null, _parent));
          _push(` ${ssrInterpolate(step.label)}</span><span class="text-gray-900 dark:text-white font-mono text-[11px] flex items-center gap-1" data-v-7b3ffed9>${ssrInterpolate(__props.formatNumber(step.visitors))} \xB7 ${ssrInterpolate(__props.formatPercent(step.rate))} `);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:caret-right",
            class: "w-3 h-3 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity"
          }, null, _parent));
          _push(`</span></div><div class="h-1.5 rounded-full bg-gray-100 dark:bg-white/5 overflow-hidden" data-v-7b3ffed9><div class="${ssrRenderClass([step.barClass, "h-full rounded-full transition-all duration-500"])}" style="${ssrRenderStyle({ width: `${step.rate}%` })}" data-v-7b3ffed9></div></div></div>`);
        });
        _push(`<!--]--></div>`);
      }
      _push(`</div><div class="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800/60 flex items-center justify-between text-xs text-gray-400" data-v-7b3ffed9><span data-v-7b3ffed9>\u70B9\u51FB\u4EFB\u610F\u884C\u4E3A\u7EF4\u5EA6\u53EF\u94BB\u53D6\u8BBF\u5BA2\u660E\u7EC6</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: `/admin/stats/visitors?${__props.visitorsRangeQuery || `preset=${__props.preset}`}`,
        class: "text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` \u5168\u90E8\u8BBF\u5BA2 \u2192 `);
          } else {
            return [
              createTextVNode(" \u5168\u90E8\u8BBF\u5BA2 \u2192 ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div>`);
    };
  }
});
const _sfc_setup$a = _sfc_main$a.setup;
_sfc_main$a.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/stats/TrafficTrendPanel.vue");
  return _sfc_setup$a ? _sfc_setup$a(props, ctx) : void 0;
};
const StatsTrafficTrendPanel = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$a, [["__scopeId", "data-v-7b3ffed9"]]), { __name: "AdminStatsTrafficTrendPanel" });
const _sfc_main$9 = /* @__PURE__ */ defineComponent({
  __name: "SourcesAndPagesGrid",
  __ssrInlineRender: true,
  props: {
    firstTouchSources: {},
    lastTouchSources: {},
    sourceCategories: {},
    externalSources: {},
    topPages: {},
    topLandingPages: {},
    preset: {},
    visitorsRangeQuery: {},
    copy: {},
    formatNumber: { type: Function },
    formatPercent: { type: Function },
    formatRevenue: { type: Function },
    formatSourceLabel: { type: Function }
  },
  emits: ["sourceClick", "categoryClick", "pageClick", "filterSource", "filterCategory", "filterLanding"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const { t, locale } = useI18n();
    const isZh = computed(() => String(locale.value || "").toLowerCase().startsWith("zh"));
    const activeSourceTab = ref("lastTouch");
    const activePageTab = ref("topPages");
    const sourceTabs = computed(() => [
      { value: "lastTouch", label: "\u672B\u6B21\u89E6\u8FBE" },
      { value: "firstTouch", label: "\u9996\u6B21\u89E6\u8FBE" },
      { value: "categories", label: "\u6E20\u9053\u5206\u7C7B" },
      { value: "external", label: "\u5DF2\u77E5\u5916\u94FE" }
    ]);
    const activeSourceTabTitle = computed(() => {
      var _a, _b;
      if (activeSourceTab.value === "firstTouch") return t("admin.stats.firstTouch", "\u9996\u6B21\u89E6\u8FBE\u6765\u6E90");
      if (activeSourceTab.value === "categories") return t("admin.stats.sourceCategories", "\u6765\u6E90\u6E20\u9053\u5206\u7C7B");
      if (activeSourceTab.value === "external") return ((_a = props.copy) == null ? void 0 : _a.knownSources) || "\u5DF2\u77E5\u5916\u90E8\u6765\u6E90";
      return ((_b = props.copy) == null ? void 0 : _b.lastTitle) || "\u672B\u6B21\u89E6\u8FBE\u6765\u6E90";
    });
    const activeSourceTabSubtitle = computed(() => {
      var _a, _b, _c, _d;
      if (activeSourceTab.value === "firstTouch") return ((_a = props.copy) == null ? void 0 : _a.firstSubtitle) || "\u8BBF\u5BA2\u9996\u6B21\u8FDB\u5165\u7AD9\u70B9\u65F6\u7684\u83B7\u5BA2\u6E20\u9053";
      if (activeSourceTab.value === "categories") return ((_b = props.copy) == null ? void 0 : _b.categorySubtitle) || "\u6309\u6E20\u9053\u5927\u7C7B\u805A\u5408\u7684\u6D41\u91CF\u5360\u6BD4";
      if (activeSourceTab.value === "external") return ((_c = props.copy) == null ? void 0 : _c.knownSubtitle) || "\u8FC7\u6EE4\u76F4\u63A5\u8BBF\u95EE\u540E\u7684\u5916\u90E8\u5F15\u6D41\u6E20\u9053";
      return ((_d = props.copy) == null ? void 0 : _d.lastSubtitle) || "\u8BBF\u5BA2\u6700\u8FD1\u4E00\u6B21\u5916\u90E8\u83B7\u5BA2\u6E20\u9053";
    });
    const activeSourceList = computed(() => {
      if (activeSourceTab.value === "firstTouch") return props.firstTouchSources || [];
      if (activeSourceTab.value === "categories") return props.sourceCategories || [];
      if (activeSourceTab.value === "external") return props.externalSources || [];
      return props.lastTouchSources || [];
    });
    const activeBarColorClass = computed(() => {
      if (activeSourceTab.value === "firstTouch") return "bg-indigo-500";
      if (activeSourceTab.value === "categories") return "bg-indigo-500";
      if (activeSourceTab.value === "external") return "bg-sky-500";
      return "bg-cyan-500";
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      const _component_UBadge = _sfc_main$z;
      const _component_UIcon = _sfc_main$J;
      const _component_NuxtLink = __nuxt_component_3$2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "grid grid-cols-1 xl:grid-cols-[1.25fr_1fr] gap-5 mb-6" }, _attrs))}><div class="admin-surface rounded-2xl p-5 flex flex-col justify-between"><div><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4"><div><h2 class="text-base font-bold text-gray-900 dark:text-white">${ssrInterpolate(activeSourceTabTitle.value)}</h2><p class="text-xs text-gray-400 mt-0.5">${ssrInterpolate(activeSourceTabSubtitle.value)}</p></div><div class="flex items-center bg-gray-100 dark:bg-white/5 p-0.5 rounded-lg flex-wrap"><!--[-->`);
      ssrRenderList(sourceTabs.value, (tab) => {
        _push(`<button type="button" class="${ssrRenderClass([activeSourceTab.value === tab.value ? "bg-white dark:bg-[#1a1a1e] text-gray-900 dark:text-white shadow-xs" : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white", "px-2.5 py-1 rounded-md text-xs font-medium transition cursor-pointer"])}">${ssrInterpolate(tab.label)}</button>`);
      });
      _push(`<!--]--></div></div><div class="space-y-3 max-h-[380px] overflow-y-auto pr-1">`);
      if (activeSourceList.value.length) {
        _push(`<!--[-->`);
        ssrRenderList(activeSourceList.value, (item) => {
          var _a2, _b2;
          _push(`<div class="${ssrRenderClass([item.count > 0 ? "cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/40 group" : "opacity-60", "space-y-1.5 p-2 -mx-2 rounded-xl transition-colors"])}"><div class="flex items-center justify-between text-xs gap-2"><div class="flex items-center gap-2 max-w-[72%] truncate"><span class="text-gray-700 dark:text-gray-200 font-medium truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors"${ssrRenderAttr("title", item.label)}>${ssrInterpolate(__props.formatSourceLabel(item.label))}</span>`);
          if (item.paid > 0) {
            _push(ssrRenderComponent(_component_UBadge, {
              color: "success",
              variant: "subtle",
              size: "xs",
              class: "shrink-0 font-mono"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(item.paidVisitors)} ${ssrInterpolate(__props.copy.people)} \xB7 ${ssrInterpolate(item.paidOrders)} ${ssrInterpolate(__props.copy.orders)} \xB7 ${ssrInterpolate(__props.formatRevenue(item))} `);
                  if (item.conversionRate) {
                    _push2(`<!--[--> (${ssrInterpolate(item.conversionRate)}%)<!--]-->`);
                  } else {
                    _push2(`<!---->`);
                  }
                } else {
                  return [
                    createTextVNode(toDisplayString(item.paidVisitors) + " " + toDisplayString(__props.copy.people) + " \xB7 " + toDisplayString(item.paidOrders) + " " + toDisplayString(__props.copy.orders) + " \xB7 " + toDisplayString(__props.formatRevenue(item)) + " ", 1),
                    item.conversionRate ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                      createTextVNode(" (" + toDisplayString(item.conversionRate) + "%)", 1)
                    ], 64)) : createCommentVNode("", true)
                  ];
                }
              }),
              _: 2
            }, _parent));
          } else {
            _push(`<!---->`);
          }
          _push(`</div><div class="flex items-center gap-1.5 text-right text-gray-900 dark:text-white font-medium whitespace-nowrap text-xs tabular-nums"><span>${ssrInterpolate(__props.formatNumber(item.count))} <span class="text-gray-400 font-normal">(${ssrInterpolate(__props.formatPercent(item.percentage))})</span></span>`);
          if (item.count > 0) {
            _push(`<button type="button" class="p-1 rounded-md text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-500/10 opacity-70 group-hover:opacity-100 transition cursor-pointer"${ssrRenderAttr("title", isZh.value ? "\u6309\u6B64\u6765\u6E90\u5C31\u5730\u7B5B\u9009\u5F53\u524D\u770B\u677F" : "Filter dashboard by this source")}>`);
            _push(ssrRenderComponent(_component_UIcon, {
              name: "ph:funnel-simple-bold",
              class: "w-3.5 h-3.5"
            }, null, _parent));
            _push(`</button>`);
          } else {
            _push(`<!---->`);
          }
          if (item.count > 0) {
            _push(ssrRenderComponent(_component_UIcon, {
              name: "ph:caret-right",
              class: "w-3.5 h-3.5 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity"
            }, null, _parent));
          } else {
            _push(`<!---->`);
          }
          _push(`</div></div><div class="h-1.5 rounded-full bg-gray-100 dark:bg-white/5 overflow-hidden"><div class="${ssrRenderClass([activeBarColorClass.value, "h-full rounded-full transition-all duration-500"])}" style="${ssrRenderStyle({ width: `${item.percentage}%` })}"></div></div>`);
          if (((_a2 = item.terms) == null ? void 0 : _a2.length) || ((_b2 = item.referrers) == null ? void 0 : _b2.length)) {
            _push(`<div class="flex flex-wrap items-center gap-1.5 pt-0.5"><!--[-->`);
            ssrRenderList(item.terms, (term) => {
              _push(ssrRenderComponent(_component_UBadge, {
                key: `term-${term}`,
                color: "info",
                variant: "subtle",
                size: "xs",
                class: "inline-flex items-center gap-1 font-mono max-w-[160px] truncate",
                title: `${__props.copy.keywordLabel} ${term}`
              }, {
                default: withCtx((_, _push2, _parent2, _scopeId) => {
                  if (_push2) {
                    _push2(ssrRenderComponent(_component_UIcon, {
                      name: "ph:magnifying-glass",
                      class: "w-3 h-3 shrink-0"
                    }, null, _parent2, _scopeId));
                    _push2(`<span class="truncate"${_scopeId}>${ssrInterpolate(term)}</span>`);
                  } else {
                    return [
                      createVNode(_component_UIcon, {
                        name: "ph:magnifying-glass",
                        class: "w-3 h-3 shrink-0"
                      }),
                      createVNode("span", { class: "truncate" }, toDisplayString(term), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent));
            });
            _push(`<!--]--><!--[-->`);
            ssrRenderList(item.referrers, (refUrl) => {
              _push(`<a${ssrRenderAttr("href", unref(getSafeExternalUrl)(refUrl) || void 0)} target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-[11px] font-mono text-sky-600 hover:text-sky-500 dark:text-sky-400 hover:underline max-w-[260px] truncate"${ssrRenderAttr("title", refUrl)}>`);
              _push(ssrRenderComponent(_component_UIcon, {
                name: "ph:globe-simple",
                class: "w-3 h-3 shrink-0"
              }, null, _parent));
              _push(`<span class="truncate">${ssrInterpolate(unref(formatExternalUrlLabel)(refUrl, 48))}</span></a>`);
            });
            _push(`<!--]--></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        });
        _push(`<!--]-->`);
      } else {
        _push(`<div class="py-12 text-center text-xs text-gray-400">${ssrInterpolate(__props.copy.noRecords || "\u5F53\u524D\u5468\u671F\u6682\u65E0\u6765\u6E90\u8BB0\u5F55")}</div>`);
      }
      _push(`</div></div><div class="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800/60 flex items-center justify-between text-xs text-gray-400"><span>\u70B9\u51FB\u4EFB\u4E00\u6765\u6E90\u884C\u53EF\u94BB\u53D6\u8BE5\u6765\u6E90\u4E0B\u7684\u72EC\u7ACB\u8BBF\u5BA2\u5217\u8868</span><span class="font-mono text-[11px]">\u5171 ${ssrInterpolate(activeSourceList.value.length)} \u9879\u6765\u6E90</span></div></div><div class="admin-surface rounded-2xl p-5 flex flex-col justify-between"><div><div class="flex items-center justify-between gap-2 mb-4"><div><h2 class="text-base font-bold text-gray-900 dark:text-white">${ssrInterpolate(activePageTab.value === "topPages" ? "\u70ED\u95E8\u53D7\u8BBF\u9875\u9762 Top \u699C" : "\u70ED\u95E8\u5165\u53E3\u843D\u5730\u9875 Top \u699C")}</h2><p class="text-xs text-gray-400 mt-0.5">${ssrInterpolate(activePageTab.value === "topPages" ? "\u6309\u9875\u9762\u6D4F\u89C8\u91CF (PV) \u4E0E\u72EC\u7ACB\u8BBF\u5BA2\u6392\u5E8F\u7684\u7AD9\u5185\u8DEF\u5F84" : "\u8BBF\u5BA2\u9996\u6B21\u8FDB\u5165\u7AD9\u70B9\u7684\u7740\u9646\u9875\u9762\u4E0E\u8F6C\u5316\u5206\u5E03")}</p></div><div class="flex items-center bg-gray-100 dark:bg-white/5 p-0.5 rounded-lg shrink-0"><button type="button" class="${ssrRenderClass([activePageTab.value === "topPages" ? "bg-white dark:bg-[#1a1a1e] text-gray-900 dark:text-white shadow-xs" : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white", "px-2.5 py-1 rounded-md text-xs font-medium transition cursor-pointer"])}"> \u53D7\u8BBF\u9875\u9762 </button><button type="button" class="${ssrRenderClass([activePageTab.value === "landingPages" ? "bg-white dark:bg-[#1a1a1e] text-gray-900 dark:text-white shadow-xs" : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white", "px-2.5 py-1 rounded-md text-xs font-medium transition cursor-pointer"])}"> \u5165\u53E3\u843D\u5730\u9875 </button></div></div>`);
      if (activePageTab.value === "topPages") {
        _push(`<div class="space-y-3 max-h-[380px] overflow-y-auto pr-1">`);
        if ((_a = __props.topPages) == null ? void 0 : _a.length) {
          _push(`<!--[-->`);
          ssrRenderList(__props.topPages, (pg) => {
            _push(`<div role="link" class="space-y-1.5 p-2 -mx-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/40 transition cursor-pointer group"><div class="flex items-center justify-between text-xs gap-2"><div class="flex items-center gap-1.5 min-w-0 max-w-[65%]"><span class="font-mono text-gray-700 dark:text-gray-200 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 truncate transition-colors"${ssrRenderAttr("title", pg.path)}>${ssrInterpolate(pg.path)}</span>`);
            if (unref(getSafeInternalPath)(pg.path)) {
              _push(`<a${ssrRenderAttr("href", unref(getSafeInternalPath)(pg.path))} target="_blank" rel="noopener noreferrer" class="text-gray-400 hover:text-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" title="\u5728\u65B0\u7A97\u53E3\u6253\u5F00\u9875\u9762">`);
              _push(ssrRenderComponent(_component_UIcon, {
                name: "ph:arrow-square-out",
                class: "w-3.5 h-3.5"
              }, null, _parent));
              _push(`</a>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</div><span class="text-gray-600 dark:text-gray-300 font-mono text-[11px] shrink-0 tabular-nums"><strong class="text-gray-900 dark:text-white">${ssrInterpolate(__props.formatNumber(pg.views))}</strong> PV \xB7 ${ssrInterpolate(__props.formatNumber(pg.visitors))} UV (${ssrInterpolate(__props.formatPercent(pg.percentage))}) </span></div><div class="h-1.5 rounded-full bg-gray-100 dark:bg-white/5 overflow-hidden"><div class="h-full rounded-full bg-cyan-500 transition-all duration-500" style="${ssrRenderStyle({ width: `${pg.percentage}%` })}"></div></div></div>`);
          });
          _push(`<!--]-->`);
        } else {
          _push(`<div class="py-12 text-center text-xs text-gray-400"> \u5F53\u524D\u5468\u671F\u6682\u65E0\u9875\u9762\u8BBF\u95EE\u8BB0\u5F55 </div>`);
        }
        _push(`</div>`);
      } else {
        _push(`<div class="space-y-3 max-h-[380px] overflow-y-auto pr-1">`);
        if ((_b = __props.topLandingPages) == null ? void 0 : _b.length) {
          _push(`<!--[-->`);
          ssrRenderList(__props.topLandingPages, (lp) => {
            _push(`<div role="link" class="space-y-1.5 p-2 -mx-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/40 transition cursor-pointer group"><div class="flex items-center justify-between text-xs gap-2"><div class="flex items-center gap-1.5 min-w-0 max-w-[65%]"><span class="font-mono text-gray-700 dark:text-gray-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 truncate transition-colors"${ssrRenderAttr("title", lp.path)}>${ssrInterpolate(lp.path)}</span>`);
            if (lp.paidVisitors > 0) {
              _push(ssrRenderComponent(_component_UBadge, {
                color: "success",
                variant: "subtle",
                size: "xs",
                class: "shrink-0 font-mono"
              }, {
                default: withCtx((_, _push2, _parent2, _scopeId) => {
                  if (_push2) {
                    _push2(`${ssrInterpolate(lp.paidVisitors)} \u8F6C\u5316 `);
                  } else {
                    return [
                      createTextVNode(toDisplayString(lp.paidVisitors) + " \u8F6C\u5316 ", 1)
                    ];
                  }
                }),
                _: 2
              }, _parent));
            } else {
              _push(`<!---->`);
            }
            _push(`</div><div class="flex items-center gap-1.5 shrink-0"><span class="text-gray-600 dark:text-gray-300 font-mono text-[11px] tabular-nums"><strong class="text-gray-900 dark:text-white">${ssrInterpolate(__props.formatNumber(lp.visitors))}</strong> \u5165\u53E3 UV (${ssrInterpolate(__props.formatPercent(lp.percentage))}) </span><button type="button" class="p-1 rounded-md text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-500/10 opacity-70 group-hover:opacity-100 transition cursor-pointer"${ssrRenderAttr("title", isZh.value ? "\u6309\u6B64\u843D\u5730\u9875\u5C31\u5730\u7B5B\u9009\u5F53\u524D\u770B\u677F" : "Filter dashboard by this landing page")}>`);
            _push(ssrRenderComponent(_component_UIcon, {
              name: "ph:funnel-simple-bold",
              class: "w-3.5 h-3.5"
            }, null, _parent));
            _push(`</button></div></div><div class="h-1.5 rounded-full bg-gray-100 dark:bg-white/5 overflow-hidden"><div class="h-full rounded-full bg-indigo-500 transition-all duration-500" style="${ssrRenderStyle({ width: `${lp.percentage}%` })}"></div></div></div>`);
          });
          _push(`<!--]-->`);
        } else {
          _push(`<div class="py-12 text-center text-xs text-gray-400"> \u5F53\u524D\u5468\u671F\u6682\u65E0\u843D\u5730\u9875\u8BB0\u5F55 </div>`);
        }
        _push(`</div>`);
      }
      _push(`</div><div class="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800/60 flex items-center justify-between text-xs text-gray-400"><span>\u70B9\u51FB\u4EFB\u610F\u8DEF\u5F84\u53EF\u67E5\u770B\u8BBF\u95EE\u8BE5\u9875\u9762\u7684\u8BBF\u5BA2\u6D41\u6C34</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: `/admin/stats/visitors?${__props.visitorsRangeQuery || `preset=${__props.preset}`}&tab=pageVisits`,
        class: "text-cyan-600 dark:text-cyan-400 hover:underline font-medium"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` \u5168\u90E8\u9875\u9762\u6D4F\u89C8 \u2192 `);
          } else {
            return [
              createTextVNode(" \u5168\u90E8\u9875\u9762\u6D4F\u89C8 \u2192 ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div>`);
    };
  }
});
const _sfc_setup$9 = _sfc_main$9.setup;
_sfc_main$9.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/stats/SourcesAndPagesGrid.vue");
  return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
const StatsSourcesAndPagesGrid = Object.assign(_sfc_main$9, { __name: "AdminStatsSourcesAndPagesGrid" });
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  __name: "DropoffFeedbackPanel",
  __ssrInlineRender: true,
  props: {
    preset: {},
    days: {},
    customFrom: {},
    customTo: {},
    formatNumber: { type: Function },
    formatPercent: { type: Function }
  },
  setup(__props, { expose: __expose }) {
    const props = __props;
    const { locale } = useI18n();
    const { formatDateTime } = useFormatTime();
    const isZh = computed(() => String(locale.value || "").toLowerCase().startsWith("zh"));
    const requestUrl = computed(() => {
      if (props.preset === "custom" && props.customFrom && props.customTo) {
        return `/api/admin/stats/dropoff-feedback?from=${encodeURIComponent(props.customFrom)}&to=${encodeURIComponent(props.customTo)}`;
      }
      return `/api/admin/stats/dropoff-feedback?preset=${props.preset}&days=${props.days}`;
    });
    const { data: report, pending, refresh } = useFetch(
      requestUrl,
      {
        server: false,
        lazy: true
      },
      "$Dxtzd8tPad"
      /* nuxt-injected */
    );
    __expose({ refresh });
    const showAllRecent = ref(false);
    const visitorModalOpen = ref(false);
    const selectedVisitorId = ref(null);
    const copy = computed(() => isZh.value ? {
      title: "\u9AD8\u610F\u5411\u5361\u70B9\u4E0E\u6D41\u5931\u53CD\u9988",
      subtitle: "\u72EC\u7ACB\u4E8E\u5E38\u89C4 PV/UV\uFF0C\u7EDF\u8BA1\u5B9A\u4EF7\u72B9\u8C6B\u3001\u652F\u4ED8/\u4E0B\u8F7D\u53D7\u963B\u3001\u8BBF\u5BA2\u539F\u56E0\u53CD\u9988\u5E76\u652F\u6301\u4E0B\u94BB\u5355\u4EBA\u5168\u94FE\u8DEF\u8F68\u8FF9",
      frictions: "\u5361\u70B9\u8BBF\u5BA2",
      feedbacks: "\u5FAE\u53CD\u9988",
      handoffs: "\u8F6C\u4EBA\u5DE5\u5BA2\u670D",
      people: "\u4EBA",
      loading: "\u6B63\u5728\u52A0\u8F7D\u5361\u70B9\u4E0E\u6D41\u5931\u53CD\u9988\u2026",
      empty: "\u672C\u65F6\u95F4\u6BB5\u5185\u6682\u65E0\u9AD8\u610F\u5411\u5361\u70B9\u6216\u6D41\u5931\u5FAE\u53CD\u9988\u8BB0\u5F55\u3002",
      frictionSection: "\u89E6\u53D1\u5361\u70B9\u6392\u884C",
      reasonSection: "\u7528\u6237\u70B9\u9009\u6D41\u5931\u539F\u56E0",
      pathSection: "\u5361\u70B9\u96C6\u4E2D\u9875\u9762",
      recentSection: "\u6700\u8FD1\u5361\u70B9\u4E0E\u6D41\u5931\u660E\u7EC6",
      recentSubtitle: "\u70B9\u51FB\u53F3\u4FA7\u300C\u67E5\u770B\u8F68\u8FF9\u300D\u53EF\u76F4\u63A5\u8FD8\u539F\u8BE5\u8BBF\u5BA2\u7684\u8FDB\u7AD9\u6765\u6E90\u3001\u6D4F\u89C8\u8DEF\u5F84\u3001\u5361\u70B9\u3001\u53CD\u9988\u3001\u5173\u8054\u5DE5\u5355\u4E0E\u8BA2\u5355",
      noneInColumn: "\u6682\u65E0\u6570\u636E",
      alertHeading: "\u672C\u65F6\u6BB5\u89E6\u53D1\u8FC7\u963B\u65AD\u578B\u6545\u969C\u7FA4\u4F53\u9884\u8B66",
      alertMeta: "{minutes} \u5206\u949F\u5185 {visitors} \u4F4D\u8BBF\u5BA2\u53D7\u5F71\u54CD\uFF08{events} \u6B21\uFF09",
      viewLogs: "\u67E5\u770B\u7CFB\u7EDF\u65E5\u5FD7",
      collapse: "\u6536\u8D77",
      expandAll: "\u5C55\u5F00\u5168\u90E8",
      colTime: "\u65F6\u95F4",
      colType: "\u9636\u6BB5",
      colDetail: "\u5361\u70B9 / \u539F\u56E0",
      colPage: "\u9875\u9762",
      colEnv: "\u5730\u533A / \u8BBE\u5907",
      colTrace: "\u5168\u94FE\u8DEF",
      inspectJourney: "\u67E5\u770B\u8F68\u8FF9"
    } : {
      title: "High-Intent Friction & Drop-off Feedback",
      subtitle: "Tracked separately from PV/UV with drill-down into each visitor journey, linked tickets, and orders",
      frictions: "Friction visitors",
      feedbacks: "Feedback",
      handoffs: "Support handoffs",
      people: "visitors",
      loading: "Loading friction & drop-off feedback\u2026",
      empty: "No high-intent friction or drop-off feedback recorded in this period.",
      frictionSection: "Top Friction Triggers",
      reasonSection: "Reported Drop-off Reasons",
      pathSection: "Top Friction Pages",
      recentSection: "Recent Friction & Feedback Events",
      recentSubtitle: 'Click "Journey" to inspect the visitor acquisition source, timeline, tickets, and orders',
      noneInColumn: "No data yet",
      alertHeading: "Blocking Friction Spike Alerts Triggered",
      alertMeta: "{visitors} visitors ({events} events) in {minutes}m",
      viewLogs: "View Logs",
      collapse: "Collapse",
      expandAll: "Show all",
      colTime: "Time",
      colType: "Stage",
      colDetail: "Trigger / Reason",
      colPage: "Page",
      colEnv: "Region / Device",
      colTrace: "Journey",
      inspectJourney: "Journey"
    });
    const summary = computed(() => {
      var _a;
      return ((_a = report.value) == null ? void 0 : _a.summary) || {
        frictionEvents: 0,
        frictionVisitors: 0,
        feedbackSubmissions: 0,
        feedbackVisitors: 0,
        supportHandoffs: 0,
        supportHandoffVisitors: 0,
        responseRate: 0
      };
    });
    const frictionsByAction = computed(() => {
      var _a;
      return ((_a = report.value) == null ? void 0 : _a.frictionsByAction) || [];
    });
    const frictionsByPath = computed(() => {
      var _a;
      return ((_a = report.value) == null ? void 0 : _a.frictionsByPath) || [];
    });
    const reasons = computed(() => {
      var _a;
      return ((_a = report.value) == null ? void 0 : _a.reasons) || [];
    });
    const recent = computed(() => {
      var _a;
      return ((_a = report.value) == null ? void 0 : _a.recent) || [];
    });
    const alerts = computed(() => {
      var _a;
      return ((_a = report.value) == null ? void 0 : _a.alerts) || [];
    });
    const displayedRecent = computed(() => showAllRecent.value ? recent.value : recent.value.slice(0, 5));
    const hasAnyData = computed(
      () => summary.value.frictionEvents > 0 || summary.value.feedbackSubmissions > 0 || summary.value.supportHandoffs > 0 || alerts.value.length > 0
    );
    const maxFrictionEvents = computed(
      () => Math.max(1, ...frictionsByAction.value.map((item) => item.events))
    );
    const actionWidth = (events) => Math.max(6, Math.round(100 * events / maxFrictionEvents.value));
    const labelFriction = (action) => {
      const zhMap = {
        pricing_hesitate: "\u5B9A\u4EF7/\u5546\u54C1\u9875\u6DF1\u5EA6\u72B9\u8C6B",
        checkout_cancel: "\u7ED3\u8D26\u53D6\u6D88\u8FD4\u56DE",
        payment_failed: "\u652F\u4ED8\u53D1\u8D77\u6216\u56DE\u8C03\u5931\u8D25",
        download_failed: "\u4E0B\u8F7D\u5B89\u88C5\u5305\u53D7\u963B",
        auth_failed: "\u767B\u5F55/\u6CE8\u518C/\u8BD5\u7528\u53D7\u963B"
      };
      const enMap = {
        pricing_hesitate: "Deep pricing/product dwell",
        checkout_cancel: "Checkout canceled",
        payment_failed: "Payment failed",
        download_failed: "Download failed/unavailable",
        auth_failed: "Auth or trial failed"
      };
      return (isZh.value ? zhMap[action] : enMap[action]) || action;
    };
    const labelReason = (reason) => {
      const zhMap = {
        price_or_plan: "\u4EF7\u683C\u6216\u5957\u9910\u89C4\u5219\u6CA1\u770B\u61C2",
        fit_uncertain: "\u4E0D\u786E\u5B9A\u662F\u5426\u9002\u5408\u9700\u6C42",
        tech_or_pay_issue: "\u652F\u4ED8\u3001\u767B\u5F55\u6216\u4E0B\u8F7D\u9047\u5230\u95EE\u9898",
        just_browsing: "\u5148\u968F\u4FBF\u770B\u770B",
        support_handoff: "\u70B9\u51FB\u8F6C\u4EBA\u5DE5\u5BA2\u670D"
      };
      const enMap = {
        price_or_plan: "Pricing or plan unclear",
        fit_uncertain: "Uncertain feature fit",
        tech_or_pay_issue: "Payment / login / download issue",
        just_browsing: "Just browsing",
        support_handoff: "Escalated to support"
      };
      return (isZh.value ? zhMap[reason] : enMap[reason]) || reason;
    };
    const labelEventDetail = (eventName, action) => eventName === "funnel_friction" ? labelFriction(action) : labelReason(action);
    const badgeColor = (eventName, action) => {
      if (eventName === "funnel_friction") return "warning";
      if (action === "support_handoff") return "success";
      return "info";
    };
    const badgeLabel = (eventName, action) => {
      if (eventName === "funnel_friction") return isZh.value ? "\u5361\u70B9" : "Friction";
      if (action === "support_handoff") return isZh.value ? "\u8F6C\u5BA2\u670D" : "Handoff";
      return isZh.value ? "\u539F\u56E0\u53CD\u9988" : "Feedback";
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UIcon = _sfc_main$J;
      const _component_NuxtLink = __nuxt_component_3$2;
      const _component_UBadge = _sfc_main$z;
      const _component_AdminStatsVisitorDetailModal = __nuxt_component_6;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "admin-surface mb-5 rounded-2xl p-5" }, _attrs))}><div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4"><div><h2 class="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:funnel-simple-bold",
        class: "w-4 h-4 text-amber-500"
      }, null, _parent));
      _push(`<span>${ssrInterpolate(copy.value.title)}</span></h2><p class="text-xs text-gray-400 mt-0.5">${ssrInterpolate(copy.value.subtitle)}</p></div><div class="flex flex-wrap items-center gap-2 text-xs"><span class="px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 font-mono">${ssrInterpolate(copy.value.frictions)}: ${ssrInterpolate(__props.formatNumber(summary.value.frictionVisitors))} ${ssrInterpolate(copy.value.people)} (${ssrInterpolate(__props.formatNumber(summary.value.frictionEvents))}) </span><span class="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-300 font-mono">${ssrInterpolate(copy.value.feedbacks)}: ${ssrInterpolate(__props.formatNumber(summary.value.feedbackSubmissions))} (${ssrInterpolate(__props.formatPercent(summary.value.responseRate))}) </span><span class="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 font-mono">${ssrInterpolate(copy.value.handoffs)}: ${ssrInterpolate(__props.formatNumber(summary.value.supportHandoffs))}</span></div></div>`);
      if (alerts.value.length > 0) {
        _push(`<div class="mb-4 rounded-xl border border-rose-200/80 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/20 px-4 py-3 space-y-1.5"><div class="flex items-center justify-between gap-2"><div class="flex items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-300">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:warning-circle-bold",
          class: "w-4 h-4 shrink-0"
        }, null, _parent));
        _push(`<span>${ssrInterpolate(copy.value.alertHeading)} (${ssrInterpolate(alerts.value.length)})</span></div>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/admin/logs",
          class: "text-[11px] font-medium text-rose-600 dark:text-rose-300 hover:underline shrink-0"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(copy.value.viewLogs)} \u2192 `);
            } else {
              return [
                createTextVNode(toDisplayString(copy.value.viewLogs) + " \u2192 ", 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div><!--[-->`);
        ssrRenderList(alerts.value.slice(0, 3), (alert) => {
          _push(`<div class="flex flex-wrap items-center justify-between gap-2 text-xs text-rose-800/90 dark:text-rose-200/90"><div class="flex flex-wrap items-center gap-2 min-w-0"><span class="font-semibold">${ssrInterpolate(labelFriction(alert.action))}</span><span class="font-mono text-[11px] text-rose-600 dark:text-rose-300">${ssrInterpolate(alert.topPath)}</span><span class="text-[11px] text-rose-600/80 dark:text-rose-300/80">${ssrInterpolate(copy.value.alertMeta.replace("{visitors}", String(alert.affectedVisitors)).replace("{events}", String(alert.totalEvents)).replace("{minutes}", String(alert.windowMinutes)))}</span></div><span class="font-mono text-[11px] text-rose-500 dark:text-rose-400 shrink-0">${ssrInterpolate(unref(formatDateTime)(alert.createdAt))}</span></div>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(pending) && !hasAnyData.value) {
        _push(`<div class="py-6 text-center text-xs text-gray-400">${ssrInterpolate(copy.value.loading)}</div>`);
      } else if (!hasAnyData.value) {
        _push(`<div class="py-6 rounded-xl border border-dashed border-gray-200 dark:border-gray-800 text-center text-xs text-gray-400">${ssrInterpolate(copy.value.empty)}</div>`);
      } else {
        _push(`<div class="space-y-4"><div class="grid grid-cols-1 lg:grid-cols-3 gap-5"><div class="rounded-xl border border-gray-100 dark:border-gray-800/80 bg-gray-50/50 dark:bg-white/[0.02] p-4"><h3 class="text-xs font-semibold text-gray-700 dark:text-gray-200 mb-3">${ssrInterpolate(copy.value.frictionSection)}</h3>`);
        if (frictionsByAction.value.length) {
          _push(`<div class="space-y-2.5"><!--[-->`);
          ssrRenderList(frictionsByAction.value, (item) => {
            _push(`<div class="space-y-1"><div class="flex items-center justify-between text-xs gap-2"><span class="text-gray-700 dark:text-gray-200 truncate">${ssrInterpolate(labelFriction(item.action))}</span><span class="font-mono text-[11px] text-gray-900 dark:text-white shrink-0">${ssrInterpolate(__props.formatNumber(item.visitors))} ${ssrInterpolate(copy.value.people)} <span class="text-gray-400">(${ssrInterpolate(__props.formatNumber(item.events))})</span></span></div><div class="h-1.5 rounded-full bg-gray-200/70 dark:bg-white/5 overflow-hidden"><div class="h-full rounded-full bg-amber-500 transition-all duration-500" style="${ssrRenderStyle({ width: `${actionWidth(item.events)}%` })}"></div></div></div>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(`<p class="text-xs text-gray-400">${ssrInterpolate(copy.value.noneInColumn)}</p>`);
        }
        _push(`</div><div class="rounded-xl border border-gray-100 dark:border-gray-800/80 bg-gray-50/50 dark:bg-white/[0.02] p-4"><h3 class="text-xs font-semibold text-gray-700 dark:text-gray-200 mb-3">${ssrInterpolate(copy.value.reasonSection)}</h3>`);
        if (reasons.value.length) {
          _push(`<div class="space-y-2.5"><!--[-->`);
          ssrRenderList(reasons.value, (item) => {
            _push(`<div class="space-y-1"><div class="flex items-center justify-between text-xs gap-2"><span class="text-gray-700 dark:text-gray-200 truncate">${ssrInterpolate(labelReason(item.reason))}</span><span class="font-mono text-[11px] text-gray-900 dark:text-white shrink-0">${ssrInterpolate(__props.formatNumber(item.count))} <span class="text-gray-400">(${ssrInterpolate(__props.formatPercent(item.percentage))})</span></span></div><div class="h-1.5 rounded-full bg-gray-200/70 dark:bg-white/5 overflow-hidden"><div class="h-full rounded-full bg-indigo-500 transition-all duration-500" style="${ssrRenderStyle({ width: `${item.percentage}%` })}"></div></div></div>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(`<p class="text-xs text-gray-400">${ssrInterpolate(copy.value.noneInColumn)}</p>`);
        }
        _push(`</div><div class="rounded-xl border border-gray-100 dark:border-gray-800/80 bg-gray-50/50 dark:bg-white/[0.02] p-4"><h3 class="text-xs font-semibold text-gray-700 dark:text-gray-200 mb-3">${ssrInterpolate(copy.value.pathSection)}</h3>`);
        if (frictionsByPath.value.length) {
          _push(`<div class="space-y-2"><!--[-->`);
          ssrRenderList(frictionsByPath.value.slice(0, 6), (item) => {
            _push(`<div class="flex items-center justify-between gap-2 text-xs py-1 border-b border-gray-100 dark:border-gray-800/60 last:border-b-0"><div class="min-w-0"><p class="font-mono text-[11px] text-gray-800 dark:text-gray-200 truncate">${ssrInterpolate(item.path)}</p><p class="text-[10px] text-gray-400 truncate">${ssrInterpolate(labelFriction(item.topAction))}</p></div><span class="font-mono text-[11px] text-gray-900 dark:text-white shrink-0">${ssrInterpolate(__props.formatNumber(item.visitors))} ${ssrInterpolate(copy.value.people)}</span></div>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(`<p class="text-xs text-gray-400">${ssrInterpolate(copy.value.noneInColumn)}</p>`);
        }
        _push(`</div></div>`);
        if (recent.value.length > 0) {
          _push(`<div class="rounded-xl border border-gray-100 dark:border-gray-800/80 bg-gray-50/50 dark:bg-white/[0.02] p-4"><div class="flex items-center justify-between gap-2 mb-3"><div><h3 class="text-xs font-semibold text-gray-700 dark:text-gray-200">${ssrInterpolate(copy.value.recentSection)}</h3><p class="text-[11px] text-gray-400 mt-0.5">${ssrInterpolate(copy.value.recentSubtitle)}</p></div>`);
          if (recent.value.length > 5) {
            _push(`<button type="button" class="text-xs text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer shrink-0">${ssrInterpolate(showAllRecent.value ? copy.value.collapse : `${copy.value.expandAll} (${recent.value.length})`)}</button>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div><div class="overflow-x-auto"><table class="min-w-full text-xs"><thead><tr class="border-b border-gray-200/80 dark:border-gray-800 text-left text-[11px] text-gray-400"><th class="pb-2 pr-3">${ssrInterpolate(copy.value.colTime)}</th><th class="pb-2 pr-3">${ssrInterpolate(copy.value.colType)}</th><th class="pb-2 pr-3">${ssrInterpolate(copy.value.colDetail)}</th><th class="pb-2 pr-3">${ssrInterpolate(copy.value.colPage)}</th><th class="pb-2 pr-3">${ssrInterpolate(copy.value.colEnv)}</th><th class="pb-2 text-right">${ssrInterpolate(copy.value.colTrace)}</th></tr></thead><tbody><!--[-->`);
          ssrRenderList(displayedRecent.value, (item) => {
            _push(`<tr class="border-b border-gray-100 dark:border-gray-800/60 last:border-b-0"><td class="py-2 pr-3 font-mono text-[11px] text-gray-500 whitespace-nowrap">${ssrInterpolate(unref(formatDateTime)(item.createdAt))}</td><td class="py-2 pr-3 whitespace-nowrap">`);
            _push(ssrRenderComponent(_component_UBadge, {
              color: badgeColor(item.eventName, item.action),
              variant: "subtle",
              size: "xs"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(badgeLabel(item.eventName, item.action))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(badgeLabel(item.eventName, item.action)), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(`</td><td class="py-2 pr-3 text-gray-800 dark:text-gray-200">${ssrInterpolate(labelEventDetail(item.eventName, item.action))}</td><td class="py-2 pr-3 font-mono text-[11px] text-gray-600 dark:text-gray-300 max-w-[200px] truncate">${ssrInterpolate(item.path)}</td><td class="py-2 pr-3 text-[11px] text-gray-400 whitespace-nowrap">${ssrInterpolate([item.country, item.deviceType].filter(Boolean).join(" \xB7 ") || "-")}</td><td class="py-2 text-right whitespace-nowrap"><button type="button" class="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-colors cursor-pointer">`);
            _push(ssrRenderComponent(_component_UIcon, {
              name: "ph:path-bold",
              class: "w-3.5 h-3.5"
            }, null, _parent));
            _push(`<span>${ssrInterpolate(copy.value.inspectJourney)}</span></button></td></tr>`);
          });
          _push(`<!--]--></tbody></table></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      }
      _push(ssrRenderComponent(_component_AdminStatsVisitorDetailModal, {
        open: visitorModalOpen.value,
        "onUpdate:open": ($event) => visitorModalOpen.value = $event,
        "visitor-id": selectedVisitorId.value
      }, null, _parent));
      _push(`</section>`);
    };
  }
});
const _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/stats/DropoffFeedbackPanel.vue");
  return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
const StatsDropoffFeedbackPanel = Object.assign(_sfc_main$8, { __name: "AdminStatsDropoffFeedbackPanel" });
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "GeoAndDevicesGrid",
  __ssrInlineRender: true,
  props: {
    geography: {},
    geoConversions: {},
    devices: {},
    browsers: {},
    operatingSystems: {},
    preset: {},
    visitorsRangeQuery: {},
    cleanupDays: {},
    isCleaningUp: { type: Boolean },
    canCleanup: { type: Boolean },
    formatNumber: { type: Function },
    formatPercent: { type: Function },
    formatRevenue: { type: Function }
  },
  emits: ["update:cleanupDays", "confirmCleanup", "filterCountry", "filterDevice"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const { t, locale } = useI18n();
    const isZh = computed(() => String(locale.value || "").toLowerCase().startsWith("zh"));
    const isGeoExpanded = ref(false);
    const activeEnvTab = ref("devices");
    const cleanupDaysModel = computed({
      get: () => props.cleanupDays,
      set: (val) => emit("update:cleanupDays", Number(val) || 90)
    });
    const mergedGeoList = computed(() => {
      const convMap = new Map(
        (props.geoConversions || []).map((item) => [item.country, item])
      );
      return (props.geography || []).map((geo) => {
        const conv = convMap.get(geo.label);
        return {
          label: geo.label,
          count: geo.count,
          percentage: geo.percentage,
          paidVisitors: (conv == null ? void 0 : conv.paidVisitors) || 0,
          paidOrders: (conv == null ? void 0 : conv.paidOrders) || 0,
          conversionRate: (conv == null ? void 0 : conv.conversionRate) || 0,
          aiVisitors: (conv == null ? void 0 : conv.aiVisitors) || 0,
          revenueByCurrency: (conv == null ? void 0 : conv.revenueByCurrency) || []
        };
      });
    });
    const displayedGeoList = computed(() => {
      if (isGeoExpanded.value) return mergedGeoList.value;
      return mergedGeoList.value.slice(0, 8);
    });
    const activeEnvList = computed(() => {
      if (activeEnvTab.value === "browsers") return props.browsers || [];
      if (activeEnvTab.value === "os") return props.operatingSystems || [];
      return props.devices || [];
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UBadge = _sfc_main$z;
      const _component_NuxtLink = __nuxt_component_3$2;
      const _component_UInput = _sfc_main$C;
      const _component_UButton = _sfc_main$E;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "grid grid-cols-1 xl:grid-cols-[1.25fr_1fr] gap-5" }, _attrs))}><div class="admin-surface rounded-2xl p-5 flex flex-col justify-between"><div><div class="flex items-center justify-between gap-2 mb-4"><div><h2 class="text-base font-bold text-gray-900 dark:text-white">${ssrInterpolate(unref(t)("admin.stats.regions", "\u56FD\u5BB6\u4E0E\u5730\u533A\u5206\u5E03"))}</h2><p class="text-xs text-gray-400 mt-0.5">${ssrInterpolate(unref(t)("admin.stats.regionsSubtitle", "\u5404\u56FD\u5BB6/\u5730\u533A\u8BBF\u5BA2\u5360\u6BD4\u3001AI \u641C\u7D22\u83B7\u5BA2\u4E0E\u4ED8\u8D39\u8F6C\u5316"))}</p></div>`);
      if (mergedGeoList.value.length > 8) {
        _push(`<button type="button" class="text-xs text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer shrink-0">${ssrInterpolate(isGeoExpanded.value ? "\u6536\u8D77\u5217\u8868" : `\u5C55\u5F00\u5168\u90E8 (${mergedGeoList.value.length})`)}</button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="${ssrRenderClass([isGeoExpanded.value ? "max-h-[340px] overflow-y-auto pr-1" : "", "space-y-3"])}">`);
      if (displayedGeoList.value.length) {
        _push(`<!--[-->`);
        ssrRenderList(displayedGeoList.value, (item) => {
          _push(`<div class="space-y-1.5 p-1.5 -mx-1.5 rounded-xl hover:bg-gray-50 dark:hover:bg-white/[0.03] transition cursor-pointer group"${ssrRenderAttr("title", isZh.value ? "\u70B9\u51FB\u6309\u6B64\u56FD\u5BB6/\u5730\u533A\u7B5B\u9009\u6574\u4E2A\u770B\u677F" : "Click to filter dashboard by country")}><div class="flex items-center justify-between text-xs gap-2"><div class="flex items-center gap-2 min-w-0"><span class="font-medium text-gray-700 dark:text-gray-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 truncate transition-colors">${ssrInterpolate(item.label)}</span>`);
          if (item.aiVisitors > 0) {
            _push(ssrRenderComponent(_component_UBadge, {
              color: "info",
              variant: "subtle",
              size: "xs",
              class: "font-mono shrink-0"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(` AI ${ssrInterpolate(item.aiVisitors)}`);
                } else {
                  return [
                    createTextVNode(" AI " + toDisplayString(item.aiVisitors), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
          } else {
            _push(`<!---->`);
          }
          if (item.paidVisitors > 0) {
            _push(ssrRenderComponent(_component_UBadge, {
              color: "success",
              variant: "subtle",
              size: "xs",
              class: "font-mono shrink-0"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(item.paidVisitors)} \u4ED8 (${ssrInterpolate(item.conversionRate)}%) \xB7 ${ssrInterpolate(__props.formatRevenue(item))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(item.paidVisitors) + " \u4ED8 (" + toDisplayString(item.conversionRate) + "%) \xB7 " + toDisplayString(__props.formatRevenue(item)), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
          } else {
            _push(`<!---->`);
          }
          _push(`</div><span class="text-gray-900 dark:text-white font-mono text-[11px] tabular-nums shrink-0">${ssrInterpolate(__props.formatNumber(item.count))} <span class="text-gray-400 font-normal">(${ssrInterpolate(__props.formatPercent(item.percentage))})</span></span></div><div class="h-1.5 rounded-full bg-gray-100 dark:bg-white/5 overflow-hidden"><div class="h-full rounded-full bg-indigo-500 transition-all duration-500" style="${ssrRenderStyle({ width: `${item.percentage}%` })}"></div></div></div>`);
        });
        _push(`<!--]-->`);
      } else {
        _push(`<div class="py-10 text-center text-xs text-gray-400"> \u5F53\u524D\u5468\u671F\u6682\u65E0\u5730\u533A\u5206\u5E03\u6570\u636E </div>`);
      }
      _push(`</div></div><div class="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800/60 flex items-center justify-between text-xs text-gray-400"><span>\u5171\u8986\u76D6 ${ssrInterpolate(mergedGeoList.value.length)} \u4E2A\u56FD\u5BB6/\u5730\u533A</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: `/admin/stats/visitors?${__props.visitorsRangeQuery || `preset=${__props.preset}`}&tab=ips`,
        class: "text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` \u67E5\u770B IP \u5730\u533A\u660E\u7EC6 \u2192 `);
          } else {
            return [
              createTextVNode(" \u67E5\u770B IP \u5730\u533A\u660E\u7EC6 \u2192 ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="admin-surface rounded-2xl p-5 flex flex-col justify-between"><div><div class="flex items-center justify-between gap-2 mb-4"><div><h2 class="text-base font-bold text-gray-900 dark:text-white">${ssrInterpolate(activeEnvTab.value === "devices" ? unref(t)("admin.stats.devices", "\u7EC8\u7AEF\u8BBE\u5907\u5206\u5E03") : activeEnvTab.value === "browsers" ? "\u6D4F\u89C8\u5668\u5206\u5E03" : "\u64CD\u4F5C\u7CFB\u7EDF\u5206\u5E03")}</h2><p class="text-xs text-gray-400 mt-0.5">${ssrInterpolate(unref(t)("admin.stats.devicesSubtitle", "\u8BBF\u5BA2\u4F7F\u7528\u7684\u786C\u4EF6\u8BBE\u5907\u3001\u6D4F\u89C8\u5668\u4E0E\u7CFB\u7EDF\u73AF\u5883\u5360\u6BD4"))}</p></div><div class="flex items-center bg-gray-100 dark:bg-white/5 p-0.5 rounded-lg shrink-0"><button type="button" class="${ssrRenderClass([activeEnvTab.value === "devices" ? "bg-white dark:bg-[#1a1a1e] text-gray-900 dark:text-white shadow-xs" : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white", "px-2.5 py-1 rounded-md text-xs font-medium transition cursor-pointer"])}"> \u8BBE\u5907\u7C7B\u578B </button><button type="button" class="${ssrRenderClass([activeEnvTab.value === "browsers" ? "bg-white dark:bg-[#1a1a1e] text-gray-900 dark:text-white shadow-xs" : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white", "px-2.5 py-1 rounded-md text-xs font-medium transition cursor-pointer"])}"> \u6D4F\u89C8\u5668 </button><button type="button" class="${ssrRenderClass([activeEnvTab.value === "os" ? "bg-white dark:bg-[#1a1a1e] text-gray-900 dark:text-white shadow-xs" : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white", "px-2.5 py-1 rounded-md text-xs font-medium transition cursor-pointer"])}"> \u64CD\u4F5C\u7CFB\u7EDF </button></div></div><div class="space-y-3">`);
      if (activeEnvList.value.length) {
        _push(`<!--[-->`);
        ssrRenderList(activeEnvList.value.slice(0, 7), (item) => {
          _push(`<div class="${ssrRenderClass([activeEnvTab.value === "devices" ? "hover:bg-gray-50 dark:hover:bg-white/[0.03] cursor-pointer group" : "", "space-y-1.5 p-1.5 -mx-1.5 rounded-xl transition"])}"${ssrRenderAttr("title", activeEnvTab.value === "devices" ? isZh.value ? "\u70B9\u51FB\u6309\u6B64\u8BBE\u5907\u7C7B\u578B\u7B5B\u9009\u6574\u4E2A\u770B\u677F" : "Click to filter dashboard by device" : "")}><div class="flex items-center justify-between text-xs"><span class="${ssrRenderClass([activeEnvTab.value === "devices" ? "group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors" : "", "font-medium text-gray-700 dark:text-gray-200"])}">${ssrInterpolate(item.label)}</span><span class="text-gray-900 dark:text-white font-mono text-[11px] tabular-nums">${ssrInterpolate(__props.formatNumber(item.count))} <span class="text-gray-400 font-normal">(${ssrInterpolate(__props.formatPercent(item.percentage))})</span></span></div><div class="h-1.5 rounded-full bg-gray-100 dark:bg-white/5 overflow-hidden"><div class="h-full rounded-full bg-cyan-500 transition-all duration-500" style="${ssrRenderStyle({ width: `${item.percentage}%` })}"></div></div></div>`);
        });
        _push(`<!--]-->`);
      } else {
        _push(`<div class="py-10 text-center text-xs text-gray-400"> \u5F53\u524D\u5468\u671F\u6682\u65E0\u7EC8\u7AEF\u73AF\u5883\u6570\u636E </div>`);
      }
      _push(`</div></div><div class="mt-5 pt-3.5 border-t border-gray-100 dark:border-gray-800/60 flex flex-wrap items-center justify-between gap-2"><div class="text-xs text-gray-500 dark:text-gray-400"><span class="font-medium text-gray-700 dark:text-gray-300">${ssrInterpolate(unref(t)("admin.dataCleanup.title", "\u5386\u53F2\u7EDF\u8BA1\u6570\u636E\u6E05\u7406"))}</span></div><div class="flex items-center gap-2">`);
      _push(ssrRenderComponent(_component_UInput, {
        modelValue: cleanupDaysModel.value,
        "onUpdate:modelValue": ($event) => cleanupDaysModel.value = $event,
        type: "number",
        size: "xs",
        min: 1,
        max: 365,
        class: "w-20",
        placeholder: unref(t)("admin.dataCleanup.keepDaysPlaceholder")
      }, null, _parent));
      _push(`<span class="text-xs text-gray-400">${ssrInterpolate(unref(t)("admin.dataCleanup.keepDays"))}</span>`);
      _push(ssrRenderComponent(_component_UButton, {
        color: "error",
        variant: "soft",
        size: "xs",
        loading: __props.isCleaningUp,
        disabled: __props.isCleaningUp || !__props.canCleanup,
        onClick: ($event) => emit("confirmCleanup")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(__props.isCleaningUp ? unref(t)("admin.dataCleanup.cleaningUp") : unref(t)("admin.dataCleanup.cleanupBtn"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(__props.isCleaningUp ? unref(t)("admin.dataCleanup.cleaningUp") : unref(t)("admin.dataCleanup.cleanupBtn")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div></div>`);
    };
  }
});
const _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/stats/GeoAndDevicesGrid.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
const StatsGeoAndDevicesGrid = Object.assign(_sfc_main$7, { __name: "AdminStatsGeoAndDevicesGrid" });
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "LivePulseBar",
  __ssrInlineRender: true,
  props: {
    livePulse: {},
    formatNumber: { type: Function }
  },
  emits: ["pageClick"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const { locale } = useI18n();
    const isZh = computed(() => String(locale.value || "").toLowerCase().startsWith("zh"));
    const expanded = ref(false);
    const hasLiveDetails = computed(() => {
      var _a, _b;
      return Boolean(
        props.livePulse && ((((_a = props.livePulse.topPages) == null ? void 0 : _a.length) || 0) > 0 || (((_b = props.livePulse.topSources) == null ? void 0 : _b.length) || 0) > 0)
      );
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_UIcon = _sfc_main$J;
      if (__props.livePulse) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "admin-surface mb-4 rounded-xl px-4 py-2.5" }, _attrs))}><div class="flex flex-wrap items-center justify-between gap-2"><div class="flex flex-wrap items-center gap-3 text-xs"><span class="inline-flex items-center gap-2 font-medium text-zinc-900 dark:text-zinc-100"><span class="relative flex h-2 w-2">`);
        if (__props.livePulse.active5mVisitors > 0) {
          _push(`<span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<span class="${ssrRenderClass([__props.livePulse.active5mVisitors > 0 ? "bg-emerald-500" : "bg-zinc-400", "relative inline-flex rounded-full h-2 w-2"])}"></span></span><span>${ssrInterpolate(isZh.value ? "\u5B9E\u65F6\u8109\u640F" : "Live Pulse")}</span></span><span class="font-mono text-zinc-600 dark:text-zinc-300 tabular-nums">${ssrInterpolate(isZh.value ? "5 \u5206\u949F\u5728\u7EBF" : "5m online")} <strong class="text-emerald-600 dark:text-emerald-400">${ssrInterpolate(__props.formatNumber(__props.livePulse.active5mVisitors))}</strong></span><span class="text-zinc-300 dark:text-zinc-700">|</span><span class="font-mono text-zinc-600 dark:text-zinc-300 tabular-nums">${ssrInterpolate(isZh.value ? "15 \u5206\u949F\u6D3B\u8DC3" : "15m active")} <strong class="text-zinc-950 dark:text-white">${ssrInterpolate(__props.formatNumber(__props.livePulse.active15mVisitors))}</strong> UV \xB7 <strong class="text-zinc-950 dark:text-white">${ssrInterpolate(__props.formatNumber(__props.livePulse.active15mPageViews))}</strong> PV </span>`);
        if ((_a = __props.livePulse.topPages) == null ? void 0 : _a[0]) {
          _push(`<span class="hidden md:inline-flex items-center gap-1 text-[11px] text-zinc-500 dark:text-zinc-400"><span>${ssrInterpolate(isZh.value ? "\u5F53\u524D\u70ED\u9875:" : "Top now:")}</span><button type="button" class="font-mono text-indigo-600 dark:text-indigo-400 hover:underline max-w-[200px] truncate cursor-pointer">${ssrInterpolate(__props.livePulse.topPages[0].label)}</button><span class="font-mono text-[10px]">(${ssrInterpolate(__props.livePulse.topPages[0].visitors)})</span></span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
        if (hasLiveDetails.value) {
          _push(`<button type="button" class="inline-flex items-center gap-1 text-xs text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white cursor-pointer shrink-0 transition-colors"><span>${ssrInterpolate(expanded.value ? isZh.value ? "\u6536\u8D77\u5B9E\u65F6\u660E\u7EC6" : "Hide live" : isZh.value ? "\u5C55\u5F00\u5B9E\u65F6\u660E\u7EC6" : "Inspect live")}</span>`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: expanded.value ? "ph:caret-up-bold" : "ph:caret-down-bold",
            class: "w-3 h-3"
          }, null, _parent));
          _push(`</button>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
        if (expanded.value && hasLiveDetails.value) {
          _push(`<div class="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800/70 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs"><div><div class="text-[11px] font-semibold text-gray-500 dark:text-gray-400 mb-2">${ssrInterpolate(isZh.value ? "\u6B63\u5728\u6D4F\u89C8\u7684\u70ED\u95E8\u9875\u9762 (15m)" : "Active Pages (15m)")}</div><div class="space-y-1.5"><!--[-->`);
          ssrRenderList(__props.livePulse.topPages, (item) => {
            _push(`<button type="button" class="w-full flex items-center justify-between gap-2 text-left hover:text-cyan-600 dark:hover:text-cyan-400 cursor-pointer"><span class="font-mono text-gray-700 dark:text-gray-300 truncate">${ssrInterpolate(item.label)}</span><span class="font-mono text-[11px] text-gray-500 shrink-0 tabular-nums">${ssrInterpolate(item.visitors)} UV \xB7 ${ssrInterpolate(item.views)} PV</span></button>`);
          });
          _push(`<!--]--></div></div><div><div class="text-[11px] font-semibold text-gray-500 dark:text-gray-400 mb-2">${ssrInterpolate(isZh.value ? "\u5B9E\u65F6\u8FDB\u5165\u6765\u6E90 (15m)" : "Active Sources (15m)")}</div><div class="space-y-1.5"><!--[-->`);
          ssrRenderList(__props.livePulse.topSources, (item) => {
            _push(`<div class="flex items-center justify-between gap-2"><span class="text-gray-700 dark:text-gray-300 truncate">${ssrInterpolate(item.label)}</span><span class="font-mono text-[11px] text-gray-500 shrink-0 tabular-nums">${ssrInterpolate(item.visitors)} UV</span></div>`);
          });
          _push(`<!--]--></div></div><div><div class="text-[11px] font-semibold text-gray-500 dark:text-gray-400 mb-2">${ssrInterpolate(isZh.value ? "\u5B9E\u65F6\u6D3B\u8DC3\u5730\u533A (15m)" : "Active Regions (15m)")}</div><div class="space-y-1.5"><!--[-->`);
          ssrRenderList(__props.livePulse.topCountries, (item) => {
            _push(`<div class="flex items-center justify-between gap-2"><span class="text-gray-700 dark:text-gray-300 truncate">${ssrInterpolate(item.label)}</span><span class="font-mono text-[11px] text-gray-500 shrink-0 tabular-nums">${ssrInterpolate(item.visitors)} UV</span></div>`);
          });
          _push(`<!--]--></div></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/stats/LivePulseBar.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
const StatsLivePulseBar = Object.assign(_sfc_main$6, { __name: "AdminStatsLivePulseBar" });
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "CommerceInsightsPanel",
  __ssrInlineRender: true,
  props: {
    commerce: {},
    formatNumber: { type: Function },
    formatPercent: { type: Function }
  },
  setup(__props) {
    const props = __props;
    const { locale } = useI18n();
    const isZh = computed(() => String(locale.value || "").toLowerCase().startsWith("zh"));
    const userTab = ref(null);
    const effectiveTab = computed(() => {
      var _a, _b, _c, _d, _e, _f;
      if (userTab.value) return userTab.value;
      if ((((_b = (_a = props.commerce) == null ? void 0 : _a.products) == null ? void 0 : _b.length) || 0) > 0) return "products";
      if ((((_d = (_c = props.commerce) == null ? void 0 : _c.gateways) == null ? void 0 : _d.length) || 0) > 0) return "gateways";
      if ((_f = (_e = props.commerce) == null ? void 0 : _e.subscriptions) == null ? void 0 : _f.hasSubscriptions) return "subscriptions";
      return "refunds";
    });
    const financials = computed(() => {
      var _a;
      return ((_a = props.commerce) == null ? void 0 : _a.financials) || {
        grossRevenue: 0,
        grossRevenueByCurrency: [],
        refundedAmount: 0,
        refundedByCurrency: [],
        refundCount: 0,
        refundRate: 0,
        commissionAmount: 0,
        commissionByCurrency: [],
        commissionCount: 0,
        netRevenue: 0,
        netRevenueByCurrency: [],
        paidOrders: 0,
        paidVisitors: 0,
        aov: 0,
        newUsers: 0,
        comparisons: {
          revenue: { current: 0, previous: 0, delta: 0, deltaPercent: 0, trend: "flat" },
          paidOrders: { current: 0, previous: 0, delta: 0, deltaPercent: 0, trend: "flat" },
          paidVisitors: { current: 0, previous: 0, delta: 0, deltaPercent: 0, trend: "flat" },
          aov: { current: 0, previous: 0, delta: 0, deltaPercent: 0, trend: "flat" },
          newUsers: { current: 0, previous: 0, delta: 0, deltaPercent: 0, trend: "flat" }
        }
      };
    });
    const subs = computed(() => {
      var _a;
      return ((_a = props.commerce) == null ? void 0 : _a.subscriptions) || {
        hasSubscriptions: false,
        activeCount: 0,
        pastDueCount: 0,
        periodNewCount: 0,
        periodCanceledCount: 0,
        cancelAtPeriodEndCount: 0,
        expiringSoonCount: 0,
        mrr: 0,
        arr: 0,
        mrrByCurrency: [],
        arrByCurrency: []
      };
    });
    const repeatBuyers = computed(() => {
      var _a;
      return ((_a = props.commerce) == null ? void 0 : _a.repeatBuyers) || {
        newBuyers: 0,
        repeatBuyers: 0,
        repeatBuyerRate: 0,
        newOrders: 0,
        repeatOrders: 0,
        newRevenueByCurrency: [],
        repeatRevenueByCurrency: []
      };
    });
    const tabs = computed(() => {
      const list = [
        { value: "products", label: isZh.value ? "\u5546\u54C1\u6392\u884C" : "Products" },
        { value: "gateways", label: isZh.value ? "\u652F\u4ED8\u901A\u9053" : "Gateways" }
      ];
      if (subs.value.hasSubscriptions) {
        list.push({ value: "subscriptions", label: isZh.value ? "\u8BA2\u9605 MRR" : "Subscriptions" });
      }
      list.push({ value: "refunds", label: isZh.value ? "\u9000\u6B3E\u4E0E\u590D\u8D2D" : "Refunds & Repeat" });
      return list;
    });
    const revDelta = computed(() => {
      var _a;
      const comp = (_a = financials.value.comparisons) == null ? void 0 : _a.revenue;
      if (!comp || comp.current === 0 && comp.previous === 0) return null;
      if (comp.deltaPercent === null) {
        return { text: isZh.value ? "\u65B0\u589E" : "New", cls: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" };
      }
      if (comp.trend === "up") {
        return { text: `+${comp.deltaPercent}%`, cls: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" };
      }
      if (comp.trend === "down") {
        return { text: `${comp.deltaPercent}%`, cls: "bg-rose-500/10 text-rose-600 dark:text-rose-400" };
      }
      return { text: "0%", cls: "bg-gray-200/70 dark:bg-white/10 text-gray-500" };
    });
    const formatSingle = (amount, currency) => {
      var _a;
      const code = currency || ((_a = props.commerce) == null ? void 0 : _a.currency) || "USD";
      return new Intl.NumberFormat(locale.value, {
        style: "currency",
        currency: code,
        currencyDisplay: "code",
        maximumFractionDigits: 2
      }).format(Number(amount || 0));
    };
    const formatTotals = (totals) => {
      if (!totals || totals.length === 0) return formatSingle(0);
      return totals.map((item) => formatSingle(item.amount, item.currency)).join(" / ");
    };
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_UIcon = _sfc_main$J;
      const _component_NuxtLink = __nuxt_component_3$2;
      const _component_UBadge = _sfc_main$z;
      if ((_a = __props.commerce) == null ? void 0 : _a.hasCommerceData) {
        _push(`<section${ssrRenderAttrs(mergeProps({ class: "admin-surface mb-6 rounded-2xl p-5" }, _attrs))}><div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4"><div><h2 class="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:chart-pie-slice-bold",
          class: "w-4 h-4 text-emerald-500"
        }, null, _parent));
        _push(`<span>${ssrInterpolate(isZh.value ? "\u5546\u4E1A\u8425\u6536\u4E0E\u53D8\u73B0\u8BCA\u65AD" : "Commerce & Revenue Diagnostics")}</span></h2><p class="text-xs text-gray-400 mt-0.5">${ssrInterpolate(isZh.value ? "\u51C0\u8425\u6536\u6838\u7B97\uFF08\u6309\u5E01\u79CD\u9694\u79BB\uFF09\u3001\u5546\u54C1\u8F6C\u5316\u6392\u884C\u3001\u652F\u4ED8\u901A\u9053\u5065\u5EB7\u5EA6\u3001\u8BA2\u9605 MRR \u4E0E\u590D\u8D2D\u7ED3\u6784" : "Currency-isolated net revenue, product funnel, payment gateway health, MRR, and repeat buyers")}</p></div><div class="flex items-center bg-gray-100 dark:bg-white/5 p-0.5 rounded-lg flex-wrap"><!--[-->`);
        ssrRenderList(tabs.value, (tab) => {
          _push(`<button type="button" class="${ssrRenderClass([effectiveTab.value === tab.value ? "bg-white dark:bg-[#1a1a1e] text-gray-900 dark:text-white shadow-xs" : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white", "px-2.5 py-1 rounded-md text-xs font-medium transition cursor-pointer"])}">${ssrInterpolate(tab.label)}</button>`);
        });
        _push(`<!--]--></div></div><div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 mb-5"><div class="rounded-xl border border-gray-100 dark:border-gray-800/80 bg-gray-50/50 dark:bg-white/[0.02] p-3.5"><div class="flex items-center justify-between gap-2 text-xs text-gray-500 dark:text-gray-400"><span>${ssrInterpolate(isZh.value ? "\u5468\u671F\u6BDB\u5B9E\u6536" : "Gross Revenue")}</span>`);
        if (revDelta.value) {
          _push(`<span class="${ssrRenderClass([revDelta.value.cls, "px-1.5 py-0.5 rounded-full text-[10px] font-semibold tabular-nums"])}">${ssrInterpolate(revDelta.value.text)}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="mt-1.5 text-lg font-bold text-gray-900 dark:text-white tabular-nums">${ssrInterpolate(formatTotals(financials.value.grossRevenueByCurrency))}</div><div class="mt-1 text-[11px] text-gray-400 tabular-nums">${ssrInterpolate(__props.formatNumber(financials.value.paidOrders))} ${ssrInterpolate(isZh.value ? "\u7B14\u5B9E\u4ED8" : "paid orders")} \xB7 AOV ${ssrInterpolate(formatSingle(financials.value.aov))}</div></div><div class="rounded-xl border border-gray-100 dark:border-gray-800/80 bg-gray-50/50 dark:bg-white/[0.02] p-3.5"><div class="flex items-center justify-between gap-2 text-xs text-gray-500 dark:text-gray-400"><span>${ssrInterpolate(isZh.value ? "\u9000\u6B3E\u4E0E\u9000\u6B3E\u7387" : "Refunds & Rate")}</span><span class="${ssrRenderClass([financials.value.refundRate >= 5 ? "bg-rose-500/10 text-rose-600 dark:text-rose-400" : "bg-gray-200/70 dark:bg-white/10 text-gray-600 dark:text-gray-300", "px-1.5 py-0.5 rounded-full text-[10px] font-semibold tabular-nums"])}">${ssrInterpolate(__props.formatPercent(financials.value.refundRate))}</span></div><div class="${ssrRenderClass([financials.value.refundCount > 0 ? "text-rose-600 dark:text-rose-400" : "text-gray-900 dark:text-white", "mt-1.5 text-lg font-bold tabular-nums"])}">${ssrInterpolate(formatTotals(financials.value.refundedByCurrency))}</div><div class="mt-1 text-[11px] text-gray-400 tabular-nums">${ssrInterpolate(__props.formatNumber(financials.value.refundCount))} ${ssrInterpolate(isZh.value ? "\u7B14\u6210\u529F\u9000\u6B3E" : "succeeded refunds")}</div></div><div class="rounded-xl border border-gray-100 dark:border-gray-800/80 bg-gray-50/50 dark:bg-white/[0.02] p-3.5"><div class="flex items-center justify-between gap-2 text-xs text-gray-500 dark:text-gray-400"><span>${ssrInterpolate(isZh.value ? "\u4F30\u7B97\u51C0\u6536 (\u6263\u9000\u6B3E/\u4F63\u91D1)" : "Est. Net Revenue")}</span>`);
        if (financials.value.commissionCount > 0) {
          _push(`<span class="text-[10px] text-amber-600 dark:text-amber-400 font-mono">${ssrInterpolate(isZh.value ? "\u4F63\u91D1" : "Comm.")} ${ssrInterpolate(formatTotals(financials.value.commissionByCurrency))}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="mt-1.5 text-lg font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">${ssrInterpolate(formatTotals(financials.value.netRevenueByCurrency))}</div><div class="mt-1 text-[11px] text-gray-400 tabular-nums">${ssrInterpolate(isZh.value ? "\u6309\u5404\u8BA1\u8D26\u5E01\u79CD\u72EC\u7ACB\u6838\u7B97" : "Isolated per accounting currency")}</div></div><div class="rounded-xl border border-gray-100 dark:border-gray-800/80 bg-gray-50/50 dark:bg-white/[0.02] p-3.5"><div class="flex items-center justify-between gap-2 text-xs text-gray-500 dark:text-gray-400"><span>${ssrInterpolate(isZh.value ? "\u5BA2\u6237\u590D\u8D2D\u7ED3\u6784" : "Repeat Buyers")}</span><span class="px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 tabular-nums">${ssrInterpolate(isZh.value ? "\u590D\u8D2D\u7387" : "Repeat")} ${ssrInterpolate(__props.formatPercent(repeatBuyers.value.repeatBuyerRate))}</span></div><div class="mt-1.5 text-lg font-bold text-gray-900 dark:text-white tabular-nums">${ssrInterpolate(__props.formatNumber(repeatBuyers.value.newBuyers))} <span class="text-xs font-normal text-gray-400">${ssrInterpolate(isZh.value ? "\u65B0\u5BA2" : "new")}</span><span class="text-gray-300 dark:text-gray-700 mx-1">/</span> ${ssrInterpolate(__props.formatNumber(repeatBuyers.value.repeatBuyers))} <span class="text-xs font-normal text-gray-400">${ssrInterpolate(isZh.value ? "\u590D\u8D2D" : "repeat")}</span></div><div class="mt-1 text-[11px] text-gray-400 tabular-nums truncate">${ssrInterpolate(isZh.value ? "\u590D\u8D2D\u5B9E\u6536" : "Repeat rev")}: ${ssrInterpolate(formatTotals(repeatBuyers.value.repeatRevenueByCurrency))}</div></div></div>`);
        if (effectiveTab.value === "products") {
          _push(`<div class="overflow-x-auto">`);
          if (__props.commerce.products.length > 0) {
            _push(`<table class="min-w-full text-xs"><thead><tr class="border-b border-gray-200/80 dark:border-gray-800 text-left text-[11px] text-gray-400"><th class="pb-2.5 pr-3">${ssrInterpolate(isZh.value ? "\u5546\u54C1" : "Product")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u6D4F\u89C8 UV" : "Views")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u7ED3\u8D26 UV" : "Checkout")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u4ED8\u8D39\u8BA2\u5355" : "Paid")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u7ED3\u8D26\u8F6C\u5316" : "Checkout\u2192Pay")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u9000\u6B3E\u7387" : "Refund %")}</th><th class="pb-2.5 text-right">${ssrInterpolate(isZh.value ? "\u5468\u671F\u5B9E\u6536" : "Revenue")}</th></tr></thead><tbody class="divide-y divide-gray-100 dark:divide-gray-800/60"><!--[-->`);
            ssrRenderList(__props.commerce.products, (prod) => {
              _push(`<tr class="hover:bg-gray-50/70 dark:hover:bg-white/[0.02]"><td class="py-2.5 pr-3">`);
              _push(ssrRenderComponent(_component_NuxtLink, {
                to: `/admin/products/${prod.productId}`,
                class: "font-medium text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 truncate max-w-[240px] block transition-colors",
                title: prod.name
              }, {
                default: withCtx((_, _push2, _parent2, _scopeId) => {
                  if (_push2) {
                    _push2(`${ssrInterpolate(prod.name)}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(prod.name), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent));
              _push(`<div class="text-[10px] text-gray-400 font-mono">${ssrInterpolate(prod.type)}${ssrInterpolate(prod.slug ? ` \xB7 /products/${prod.slug}` : "")}</div></td><td class="py-2.5 pr-3 text-right font-mono text-gray-600 dark:text-gray-300 tabular-nums">${ssrInterpolate(__props.formatNumber(prod.views))}</td><td class="py-2.5 pr-3 text-right font-mono text-gray-600 dark:text-gray-300 tabular-nums">${ssrInterpolate(__props.formatNumber(prod.checkouts))}</td><td class="py-2.5 pr-3 text-right font-mono font-semibold text-gray-900 dark:text-white tabular-nums">${ssrInterpolate(__props.formatNumber(prod.paidOrders))}</td><td class="py-2.5 pr-3 text-right font-mono tabular-nums"><span class="${ssrRenderClass(prod.checkoutToPayRate >= 40 ? "text-emerald-600 dark:text-emerald-400 font-semibold" : "text-gray-600 dark:text-gray-300")}">${ssrInterpolate(__props.formatPercent(prod.checkoutToPayRate))}</span></td><td class="py-2.5 pr-3 text-right font-mono tabular-nums"><span class="${ssrRenderClass(prod.refundRate >= 5 ? "text-rose-600 dark:text-rose-400 font-semibold" : "text-gray-500")}">${ssrInterpolate(prod.refundCount > 0 ? `${prod.refundCount} (${__props.formatPercent(prod.refundRate)})` : "0%")}</span></td><td class="py-2.5 text-right font-mono font-semibold text-emerald-600 dark:text-emerald-400 whitespace-nowrap tabular-nums">${ssrInterpolate(formatTotals(prod.revenueByCurrency))}</td></tr>`);
            });
            _push(`<!--]--></tbody></table>`);
          } else {
            _push(`<div class="py-8 text-center text-xs text-gray-400">${ssrInterpolate(isZh.value ? "\u5F53\u524D\u5468\u671F\u6682\u65E0\u5546\u54C1\u8F6C\u5316\u8BB0\u5F55" : "No product activity in this period")}</div>`);
          }
          _push(`</div>`);
        } else if (effectiveTab.value === "gateways") {
          _push(`<div class="overflow-x-auto">`);
          if (__props.commerce.gateways.length > 0) {
            _push(`<table class="min-w-full text-xs"><thead><tr class="border-b border-gray-200/80 dark:border-gray-800 text-left text-[11px] text-gray-400"><th class="pb-2.5 pr-3">${ssrInterpolate(isZh.value ? "\u652F\u4ED8\u6E20\u9053" : "Gateway")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u53D1\u8D77\u8BA2\u5355" : "Initiated")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u652F\u4ED8\u6210\u529F" : "Paid")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u6210\u529F\u7387" : "Success %")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u5931\u8D25\u544A\u8B66" : "Failures")}</th><th class="pb-2.5 pr-3">${ssrInterpolate(isZh.value ? "\u4E3B\u8981\u5931\u8D25\u539F\u56E0" : "Top Failure Reasons")}</th><th class="pb-2.5 text-right">${ssrInterpolate(isZh.value ? "\u5B9E\u6536" : "Revenue")}</th></tr></thead><tbody class="divide-y divide-gray-100 dark:divide-gray-800/60"><!--[-->`);
            ssrRenderList(__props.commerce.gateways, (gw) => {
              _push(`<tr class="hover:bg-gray-50/70 dark:hover:bg-white/[0.02]"><td class="py-2.5 pr-3">`);
              _push(ssrRenderComponent(_component_NuxtLink, {
                to: "/admin/payments",
                class: "font-medium text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              }, {
                default: withCtx((_, _push2, _parent2, _scopeId) => {
                  if (_push2) {
                    _push2(`${ssrInterpolate(gw.name)}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(gw.name), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent));
              _push(`<div class="text-[10px] font-mono text-gray-400">${ssrInterpolate(gw.code)}</div></td><td class="py-2.5 pr-3 text-right font-mono text-gray-600 dark:text-gray-300 tabular-nums">${ssrInterpolate(__props.formatNumber(gw.initiatedOrders))}</td><td class="py-2.5 pr-3 text-right font-mono font-semibold text-gray-900 dark:text-white tabular-nums">${ssrInterpolate(__props.formatNumber(gw.paidOrders))}</td><td class="py-2.5 pr-3 text-right font-mono tabular-nums">`);
              _push(ssrRenderComponent(_component_UBadge, {
                color: gw.successRate >= 70 ? "success" : gw.successRate >= 40 ? "warning" : "error",
                variant: "subtle",
                size: "xs"
              }, {
                default: withCtx((_, _push2, _parent2, _scopeId) => {
                  if (_push2) {
                    _push2(`${ssrInterpolate(__props.formatPercent(gw.successRate))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(__props.formatPercent(gw.successRate)), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent));
              _push(`</td><td class="${ssrRenderClass([gw.failureCount > 0 ? "text-rose-600 dark:text-rose-400 font-semibold" : "text-gray-400", "py-2.5 pr-3 text-right font-mono tabular-nums"])}">${ssrInterpolate(__props.formatNumber(gw.failureCount))}</td><td class="py-2.5 pr-3">`);
              if (gw.topFailureReasons.length) {
                _push(`<div class="flex flex-wrap gap-1"><!--[-->`);
                ssrRenderList(gw.topFailureReasons, (r) => {
                  _push(`<span class="px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-600 dark:text-rose-300 text-[10px] max-w-[180px] truncate"${ssrRenderAttr("title", `${r.reason} (${r.count})`)}>${ssrInterpolate(r.reason)} \xD7${ssrInterpolate(r.count)}</span>`);
                });
                _push(`<!--]--></div>`);
              } else {
                _push(`<span class="text-gray-400">-</span>`);
              }
              _push(`</td><td class="py-2.5 text-right font-mono font-semibold text-emerald-600 dark:text-emerald-400 whitespace-nowrap tabular-nums">${ssrInterpolate(formatTotals(gw.revenueByCurrency))}</td></tr>`);
            });
            _push(`<!--]--></tbody></table>`);
          } else {
            _push(`<div class="py-8 text-center text-xs text-gray-400">${ssrInterpolate(isZh.value ? "\u5F53\u524D\u5468\u671F\u6682\u65E0\u652F\u4ED8\u6E20\u9053\u6570\u636E" : "No payment gateway activity in this period")}</div>`);
          }
          _push(`</div>`);
        } else if (effectiveTab.value === "subscriptions") {
          _push(`<div class="space-y-4">`);
          if (__props.commerce.isCrossFiltered) {
            _push(`<div class="rounded-xl border border-amber-200/70 dark:border-amber-900/50 bg-amber-50/60 dark:bg-amber-950/20 px-3 py-2 text-[11px] text-amber-800 dark:text-amber-300 flex items-center gap-1.5">`);
            _push(ssrRenderComponent(_component_UIcon, {
              name: "ph:info-bold",
              class: "w-3.5 h-3.5 shrink-0"
            }, null, _parent));
            _push(`<span>${ssrInterpolate(isZh.value ? "\u8BA2\u9605 MRR / ARR \u4E0E\u751F\u6548\u6570\u4E3A\u5168\u7AD9\u5B58\u91CF\u53E3\u5F84\uFF0C\u4E0D\u53D7\u5F53\u524D\u8BBF\u5BA2\u4EA4\u53C9\u7B5B\u9009\u5207\u7247\u5F71\u54CD\u3002" : "Subscription MRR/ARR and active counts reflect store-wide recurring stock and are not sliced by visitor cross-filters.")}</span></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<div class="grid grid-cols-2 md:grid-cols-4 gap-3"><div class="rounded-xl border border-emerald-200/70 dark:border-emerald-900/50 bg-emerald-50/40 dark:bg-emerald-950/20 p-3.5"><div class="text-[11px] text-emerald-700 dark:text-emerald-300">MRR (${ssrInterpolate(isZh.value ? "\u6708\u7ECF\u5E38\u6027\u6536\u5165" : "Monthly Recurring")})</div><div class="mt-1 text-lg font-bold text-emerald-700 dark:text-emerald-300 tabular-nums">${ssrInterpolate(formatTotals(subs.value.mrrByCurrency))}</div><div class="mt-1 text-[11px] text-emerald-600/80 dark:text-emerald-400/80 tabular-nums"> ARR ${ssrInterpolate(formatTotals(subs.value.arrByCurrency))}</div></div><div class="rounded-xl border border-gray-100 dark:border-gray-800/80 bg-gray-50/50 dark:bg-white/[0.02] p-3.5"><div class="text-[11px] text-gray-500">${ssrInterpolate(isZh.value ? "\u5F53\u524D\u751F\u6548\u8BA2\u9605" : "Active Subscriptions")}</div><div class="mt-1 text-lg font-bold text-gray-900 dark:text-white tabular-nums">${ssrInterpolate(__props.formatNumber(subs.value.activeCount))}</div><div class="mt-1 text-[11px] text-gray-400 tabular-nums">${ssrInterpolate(isZh.value ? "\u672C\u671F\u65B0\u589E" : "New")} +${ssrInterpolate(__props.formatNumber(subs.value.periodNewCount))}</div></div><div class="rounded-xl border border-gray-100 dark:border-gray-800/80 bg-gray-50/50 dark:bg-white/[0.02] p-3.5"><div class="text-[11px] text-gray-500">${ssrInterpolate(isZh.value ? "\u6D41\u5931\u9884\u8B66 (\u5230\u671F\u53D6\u6D88)" : "Cancel at Period End")}</div><div class="${ssrRenderClass([subs.value.cancelAtPeriodEndCount > 0 ? "text-amber-600 dark:text-amber-400" : "text-gray-900 dark:text-white", "mt-1 text-lg font-bold tabular-nums"])}">${ssrInterpolate(__props.formatNumber(subs.value.cancelAtPeriodEndCount))}</div><div class="mt-1 text-[11px] text-gray-400 tabular-nums">${ssrInterpolate(isZh.value ? "7\u5929\u5185\u5230\u671F" : "Expiring \u22647d")}: ${ssrInterpolate(__props.formatNumber(subs.value.expiringSoonCount))}</div></div><div class="rounded-xl border border-gray-100 dark:border-gray-800/80 bg-gray-50/50 dark:bg-white/[0.02] p-3.5"><div class="text-[11px] text-gray-500">${ssrInterpolate(isZh.value ? "\u903E\u671F / \u672C\u671F\u53D6\u6D88\u8FC7\u671F" : "Past Due / Churned")}</div><div class="${ssrRenderClass([subs.value.pastDueCount + subs.value.periodCanceledCount > 0 ? "text-rose-600 dark:text-rose-400" : "text-gray-900 dark:text-white", "mt-1 text-lg font-bold tabular-nums"])}">${ssrInterpolate(__props.formatNumber(subs.value.pastDueCount))} / ${ssrInterpolate(__props.formatNumber(subs.value.periodCanceledCount))}</div><div class="mt-1 text-[11px] text-gray-400">`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/admin/products?tab=subscriptions",
            class: "text-indigo-600 dark:text-indigo-400 hover:underline"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(isZh.value ? "\u7BA1\u7406\u8BA2\u9605\u5217\u8868 \u2192" : "Manage subscriptions \u2192")}`);
              } else {
                return [
                  createTextVNode(toDisplayString(isZh.value ? "\u7BA1\u7406\u8BA2\u9605\u5217\u8868 \u2192" : "Manage subscriptions \u2192"), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div></div></div></div>`);
        } else {
          _push(`<div class="grid grid-cols-1 lg:grid-cols-2 gap-4"><div class="rounded-xl border border-gray-100 dark:border-gray-800/80 bg-gray-50/50 dark:bg-white/[0.02] p-4"><h3 class="text-xs font-semibold text-gray-700 dark:text-gray-200 mb-3">${ssrInterpolate(isZh.value ? "\u9000\u6B3E\u539F\u56E0\u6392\u884C" : "Top Refund Reasons")}</h3>`);
          if (__props.commerce.topRefundReasons.length > 0) {
            _push(`<div class="space-y-2"><!--[-->`);
            ssrRenderList(__props.commerce.topRefundReasons, (item) => {
              _push(`<div class="flex items-center justify-between gap-2 text-xs py-1 border-b border-gray-100 dark:border-gray-800/60 last:border-b-0"><span class="text-gray-700 dark:text-gray-200 truncate">${ssrInterpolate(item.reason)}</span><span class="font-mono text-[11px] text-rose-600 dark:text-rose-400 shrink-0 tabular-nums">${ssrInterpolate(item.count)} ${ssrInterpolate(isZh.value ? "\u7B14" : "x")} \xB7 ${ssrInterpolate(formatTotals(item.amountByCurrency))}</span></div>`);
            });
            _push(`<!--]--></div>`);
          } else {
            _push(`<p class="text-xs text-gray-400">${ssrInterpolate(isZh.value ? "\u5F53\u524D\u5468\u671F\u65E0\u6210\u529F\u9000\u6B3E\u8BB0\u5F55" : "No succeeded refunds in this period")}</p>`);
          }
          _push(`</div><div class="rounded-xl border border-gray-100 dark:border-gray-800/80 bg-gray-50/50 dark:bg-white/[0.02] p-4"><h3 class="text-xs font-semibold text-gray-700 dark:text-gray-200 mb-3">${ssrInterpolate(isZh.value ? "\u65B0\u5BA2\u9996\u5355 vs \u8001\u5BA2\u590D\u8D2D\u62C6\u89E3" : "New vs Repeat Orders Breakdown")}</h3><div class="space-y-2.5 text-xs"><div class="flex items-center justify-between"><span class="text-gray-600 dark:text-gray-300">${ssrInterpolate(isZh.value ? "\u65B0\u5BA2\u9996\u5355" : "New Buyer Orders")}</span><span class="font-mono text-gray-900 dark:text-white tabular-nums">${ssrInterpolate(__props.formatNumber(repeatBuyers.value.newBuyers))} ${ssrInterpolate(isZh.value ? "\u4EBA" : "buyers")} \xB7 ${ssrInterpolate(__props.formatNumber(repeatBuyers.value.newOrders))} ${ssrInterpolate(isZh.value ? "\u5355" : "orders")} \xB7 ${ssrInterpolate(formatTotals(repeatBuyers.value.newRevenueByCurrency))}</span></div><div class="flex items-center justify-between"><span class="text-gray-600 dark:text-gray-300">${ssrInterpolate(isZh.value ? "\u8001\u5BA2\u590D\u8D2D" : "Repeat Orders")}</span><span class="font-mono text-indigo-600 dark:text-indigo-400 tabular-nums">${ssrInterpolate(__props.formatNumber(repeatBuyers.value.repeatBuyers))} ${ssrInterpolate(isZh.value ? "\u4EBA" : "buyers")} \xB7 ${ssrInterpolate(__props.formatNumber(repeatBuyers.value.repeatOrders))} ${ssrInterpolate(isZh.value ? "\u5355" : "orders")} \xB7 ${ssrInterpolate(formatTotals(repeatBuyers.value.repeatRevenueByCurrency))}</span></div></div></div></div>`);
        }
        _push(`</section>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/stats/CommerceInsightsPanel.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const StatsCommerceInsightsPanel = Object.assign(_sfc_main$5, { __name: "AdminStatsCommerceInsightsPanel" });
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "GoalsAndAttributionPanel",
  __ssrInlineRender: true,
  props: {
    goals: {},
    shortLinksRoi: {},
    contentRoi: {},
    currency: {},
    formatNumber: { type: Function },
    formatPercent: { type: Function }
  },
  emits: ["pageClick"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const { locale } = useI18n();
    const isZh = computed(() => String(locale.value || "").toLowerCase().startsWith("zh"));
    const goalsList = computed(() => props.goals || []);
    const shortLinksList = computed(() => props.shortLinksRoi || []);
    const contentList = computed(() => props.contentRoi || []);
    const hasAnyData = computed(
      () => goalsList.value.length > 0 || shortLinksList.value.length > 0 || contentList.value.length > 0
    );
    const userTab = ref(null);
    const effectiveTab = computed(() => {
      if (userTab.value) return userTab.value;
      if (goalsList.value.length > 0) return "goals";
      if (shortLinksList.value.length > 0) return "shortLinks";
      return "content";
    });
    const tabs = computed(() => [
      { value: "goals", label: isZh.value ? "\u6838\u5FC3\u76EE\u6807" : "Goals", count: goalsList.value.length },
      { value: "shortLinks", label: isZh.value ? "\u77ED\u94FE ROI" : "Short Links", count: shortLinksList.value.length },
      { value: "content", label: isZh.value ? "\u5185\u5BB9\u5F52\u56E0" : "Content ROI", count: contentList.value.length }
    ]);
    const labelGoal = (action) => {
      const zh = {
        download_click: "\u5B89\u88C5\u5305 / \u5BA2\u6237\u7AEF\u4E0B\u8F7D",
        copy_command: "\u590D\u5236\u5B89\u88C5 / CLI \u547D\u4EE4",
        pricing_view: "\u8FDB\u5165\u5B9A\u4EF7 / \u5957\u9910\u9875",
        cta_click: "\u6838\u5FC3 CTA \u6309\u94AE\u70B9\u51FB",
        trial_start: "\u53D1\u8D77\u514D\u8D39\u8BD5\u7528",
        lead_submit: "\u8868\u5355 / \u8BA2\u9605 / \u54A8\u8BE2\u63D0\u4EA4",
        outbound_click: "\u5173\u952E\u5916\u94FE / \u6587\u6863\u8DF3\u8F6C"
      };
      const en = {
        download_click: "Installer / Asset Download",
        copy_command: "Copy Install / CLI Command",
        pricing_view: "Pricing Page View",
        cta_click: "Primary CTA Click",
        trial_start: "Free Trial Started",
        lead_submit: "Lead / Newsletter Submit",
        outbound_click: "Key Outbound Click"
      };
      return (isZh.value ? zh[action] : en[action]) || action;
    };
    const formatTotals = (totals) => {
      const list = (totals == null ? void 0 : totals.length) ? totals : [{ currency: props.currency || "USD", amount: 0 }];
      return list.map((item) => new Intl.NumberFormat(locale.value, {
        style: "currency",
        currency: item.currency,
        currencyDisplay: "code",
        maximumFractionDigits: 2
      }).format(Number(item.amount || 0))).join(" / ");
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UIcon = _sfc_main$J;
      const _component_NuxtLink = __nuxt_component_3$2;
      if (hasAnyData.value) {
        _push(`<section${ssrRenderAttrs(mergeProps({ class: "admin-surface mb-6 rounded-2xl p-5" }, _attrs))}><div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4"><div><h2 class="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:target-bold",
          class: "w-4 h-4 text-indigo-500"
        }, null, _parent));
        _push(`<span>${ssrInterpolate(isZh.value ? "\u8F6C\u5316\u76EE\u6807\u3001\u77ED\u94FE\u4E0E\u5185\u5BB9 ROI \u5F52\u56E0" : "Conversion Goals, Short-Link & Content ROI")}</span></h2><p class="text-xs text-gray-400 mt-0.5">${ssrInterpolate(isZh.value ? "\u8986\u76D6\u975E\u7535\u5546\u6838\u5FC3\u52A8\u4F5C\uFF08\u4E0B\u8F7D/\u590D\u5236\u547D\u4EE4/\u5B9A\u4EF7\u6D4F\u89C8/CTA/\u8BD5\u7528\uFF09\uFF0C\u5E76\u6253\u901A /go/:slug \u77ED\u94FE\u4E0E\u6587\u7AE0\u9875\u7684\u6CE8\u518C\u548C\u4ED8\u8D39\u5E26\u5355" : "Tracks non-commerce goals (downloads, CLI copy, pricing, CTA, trials) plus /go/:slug short-link & post conversion ROI")}</p></div><div class="flex items-center bg-gray-100 dark:bg-white/5 p-0.5 rounded-lg flex-wrap"><!--[-->`);
        ssrRenderList(tabs.value, (tab) => {
          _push(`<button type="button" class="${ssrRenderClass([effectiveTab.value === tab.value ? "bg-white dark:bg-[#1a1a1e] text-gray-900 dark:text-white shadow-xs" : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white", "px-2.5 py-1 rounded-md text-xs font-medium transition cursor-pointer inline-flex items-center gap-1"])}"><span>${ssrInterpolate(tab.label)}</span><span class="font-mono text-[10px] opacity-70">(${ssrInterpolate(tab.count)})</span></button>`);
        });
        _push(`<!--]--></div></div>`);
        if (effectiveTab.value === "goals") {
          _push(`<div class="overflow-x-auto">`);
          if (goalsList.value.length > 0) {
            _push(`<table class="min-w-full text-xs"><thead><tr class="border-b border-gray-200/80 dark:border-gray-800 text-left text-[11px] text-gray-400"><th class="pb-2.5 pr-3">${ssrInterpolate(isZh.value ? "\u8F6C\u5316\u76EE\u6807" : "Goal")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u89E6\u53D1\u8BBF\u5BA2 UV" : "Visitors")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u603B\u89E6\u53D1\u6B21\u6570" : "Events")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u5360\u5168\u7AD9 UV" : "Site Conv.")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u540E\u7EED\u4ED8\u8D39\u8F6C\u5316" : "Paid Follow-through")}</th><th class="pb-2.5">${ssrInterpolate(isZh.value ? "\u4E3B\u8981\u89E6\u53D1\u9875\u9762" : "Top Page")}</th></tr></thead><tbody class="divide-y divide-gray-100 dark:divide-gray-800/60"><!--[-->`);
            ssrRenderList(goalsList.value, (goal) => {
              _push(`<tr class="hover:bg-gray-50/70 dark:hover:bg-white/[0.02]"><td class="py-2.5 pr-3"><div class="font-medium text-gray-900 dark:text-white">${ssrInterpolate(labelGoal(goal.action))}</div><div class="text-[10px] font-mono text-gray-400">${ssrInterpolate(goal.action)}</div></td><td class="py-2.5 pr-3 text-right font-mono font-semibold text-gray-900 dark:text-white tabular-nums">${ssrInterpolate(__props.formatNumber(goal.visitors))}</td><td class="py-2.5 pr-3 text-right font-mono text-gray-600 dark:text-gray-300 tabular-nums">${ssrInterpolate(__props.formatNumber(goal.events))}</td><td class="py-2.5 pr-3 text-right font-mono text-indigo-600 dark:text-indigo-400 font-semibold tabular-nums">${ssrInterpolate(__props.formatPercent(goal.conversionRate))}</td><td class="py-2.5 pr-3 text-right font-mono tabular-nums">`);
              if (goal.paidVisitors > 0) {
                _push(`<span class="text-emerald-600 dark:text-emerald-400 font-semibold">${ssrInterpolate(goal.paidVisitors)} (${ssrInterpolate(__props.formatPercent(goal.goalToPayRate))}) </span>`);
              } else {
                _push(`<span class="text-gray-400">-</span>`);
              }
              _push(`</td><td class="py-2.5"><button type="button" class="font-mono text-[11px] text-cyan-600 dark:text-cyan-400 hover:underline max-w-[220px] truncate block cursor-pointer"${ssrRenderAttr("title", goal.topPath)}>${ssrInterpolate(goal.topPath)}</button></td></tr>`);
            });
            _push(`<!--]--></tbody></table>`);
          } else {
            _push(`<div class="py-6 text-center text-xs text-gray-400">${ssrInterpolate(isZh.value ? '\u672C\u5468\u671F\u6682\u65E0\u8F6C\u5316\u76EE\u6807\u4E8B\u4EF6\uFF08\u53EF\u5728\u4EFB\u610F\u6309\u94AE\u6DFB\u52A0 data-apay-goal="download_click" \u6216\u8C03\u7528 useConversionGoal() \u4E0A\u62A5\uFF09' : 'No goal events recorded yet (add data-apay-goal="..." or call useConversionGoal())')}</div>`);
          }
          _push(`</div>`);
        } else if (effectiveTab.value === "shortLinks") {
          _push(`<div class="overflow-x-auto">`);
          if (shortLinksList.value.length > 0) {
            _push(`<table class="min-w-full text-xs"><thead><tr class="border-b border-gray-200/80 dark:border-gray-800 text-left text-[11px] text-gray-400"><th class="pb-2.5 pr-3">${ssrInterpolate(isZh.value ? "\u77ED\u94FE / \u6807\u9898" : "Short Link")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u6709\u6548\u70B9\u51FB" : "Clicks")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u72EC\u7ACB\u8BBF\u5BA2" : "UV")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u5E26\u6765\u767B\u5F55/\u6CE8\u518C" : "Auth")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u8F6C\u5316\u4ED8\u8D39" : "Paid")}</th><th class="pb-2.5 text-right">${ssrInterpolate(isZh.value ? "\u5F52\u56E0\u5B9E\u6536" : "Revenue")}</th></tr></thead><tbody class="divide-y divide-gray-100 dark:divide-gray-800/60"><!--[-->`);
            ssrRenderList(shortLinksList.value, (link) => {
              _push(`<tr class="hover:bg-gray-50/70 dark:hover:bg-white/[0.02]"><td class="py-2.5 pr-3">`);
              _push(ssrRenderComponent(_component_NuxtLink, {
                to: "/admin/links",
                class: "font-medium text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 truncate max-w-[240px] block transition-colors",
                title: link.title
              }, {
                default: withCtx((_, _push2, _parent2, _scopeId) => {
                  if (_push2) {
                    _push2(`${ssrInterpolate(link.title || `/go/${link.slug}`)}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(link.title || `/go/${link.slug}`), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent));
              _push(`<div class="text-[10px] font-mono text-gray-400"> /go/${ssrInterpolate(link.slug)}`);
              if (link.groupName) {
                _push(`<!--[--> \xB7 ${ssrInterpolate(link.groupName)}<!--]-->`);
              } else {
                _push(`<!---->`);
              }
              _push(`</div></td><td class="py-2.5 pr-3 text-right font-mono text-gray-700 dark:text-gray-200 tabular-nums">${ssrInterpolate(__props.formatNumber(link.clicks))}</td><td class="py-2.5 pr-3 text-right font-mono text-gray-600 dark:text-gray-300 tabular-nums">${ssrInterpolate(__props.formatNumber(link.uniqueVisitors))}</td><td class="py-2.5 pr-3 text-right font-mono text-pink-600 dark:text-pink-400 tabular-nums">${ssrInterpolate(__props.formatNumber(link.authVisitors))}</td><td class="py-2.5 pr-3 text-right font-mono tabular-nums">`);
              if (link.paidVisitors > 0) {
                _push(`<span class="text-emerald-600 dark:text-emerald-400 font-semibold">${ssrInterpolate(link.paidVisitors)} (${ssrInterpolate(__props.formatPercent(link.conversionRate))}) </span>`);
              } else {
                _push(`<span class="text-gray-400">-</span>`);
              }
              _push(`</td><td class="py-2.5 text-right font-mono font-semibold text-emerald-600 dark:text-emerald-400 whitespace-nowrap tabular-nums">${ssrInterpolate(link.paidOrders > 0 ? formatTotals(link.revenueByCurrency) : "-")}</td></tr>`);
            });
            _push(`<!--]--></tbody></table>`);
          } else {
            _push(`<div class="py-6 text-center text-xs text-gray-400">${ssrInterpolate(isZh.value ? "\u5F53\u524D\u5468\u671F\u6682\u65E0\u77ED\u94FE\u70B9\u51FB\u8BB0\u5F55" : "No short-link clicks in this period")}</div>`);
          }
          _push(`</div>`);
        } else {
          _push(`<div class="overflow-x-auto">`);
          if (contentList.value.length > 0) {
            _push(`<table class="min-w-full text-xs"><thead><tr class="border-b border-gray-200/80 dark:border-gray-800 text-left text-[11px] text-gray-400"><th class="pb-2.5 pr-3">${ssrInterpolate(isZh.value ? "\u6587\u7AE0 / \u5185\u5BB9\u9875" : "Article / Content")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u9605\u8BFB PV" : "Views")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u8BFB\u8005 UV" : "Readers")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u534F\u52A9\u767B\u5F55/\u6CE8\u518C" : "Auth Assist")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u534F\u52A9\u4ED8\u8D39" : "Paid Assist")}</th><th class="pb-2.5 text-right">${ssrInterpolate(isZh.value ? "\u534F\u52A9\u5B9E\u6536" : "Assisted Revenue")}</th></tr></thead><tbody class="divide-y divide-gray-100 dark:divide-gray-800/60"><!--[-->`);
            ssrRenderList(contentList.value, (item) => {
              _push(`<tr class="hover:bg-gray-50/70 dark:hover:bg-white/[0.02] cursor-pointer"><td class="py-2.5 pr-3"><div class="font-medium text-gray-900 dark:text-white truncate max-w-[260px]"${ssrRenderAttr("title", item.title)}>${ssrInterpolate(item.title)}</div><div class="text-[10px] font-mono text-gray-400">${ssrInterpolate(item.type)} \xB7 ${ssrInterpolate(item.slug)}</div></td><td class="py-2.5 pr-3 text-right font-mono text-gray-700 dark:text-gray-200 tabular-nums">${ssrInterpolate(__props.formatNumber(item.views))}</td><td class="py-2.5 pr-3 text-right font-mono text-gray-600 dark:text-gray-300 tabular-nums">${ssrInterpolate(__props.formatNumber(item.visitors))}</td><td class="py-2.5 pr-3 text-right font-mono text-pink-600 dark:text-pink-400 tabular-nums">${ssrInterpolate(__props.formatNumber(item.authVisitors))}</td><td class="py-2.5 pr-3 text-right font-mono tabular-nums">`);
              if (item.paidVisitors > 0) {
                _push(`<span class="text-emerald-600 dark:text-emerald-400 font-semibold">${ssrInterpolate(item.paidVisitors)} (${ssrInterpolate(__props.formatPercent(item.assistConversionRate))}) </span>`);
              } else {
                _push(`<span class="text-gray-400">-</span>`);
              }
              _push(`</td><td class="py-2.5 text-right font-mono font-semibold text-emerald-600 dark:text-emerald-400 whitespace-nowrap tabular-nums">${ssrInterpolate(item.paidVisitors > 0 ? formatTotals(item.assistedRevenueByCurrency) : "-")}</td></tr>`);
            });
            _push(`<!--]--></tbody></table>`);
          } else {
            _push(`<div class="py-6 text-center text-xs text-gray-400">${ssrInterpolate(isZh.value ? "\u5F53\u524D\u5468\u671F\u6682\u65E0\u6587\u7AE0\u6D4F\u89C8\u5F52\u56E0\u6570\u636E" : "No content attribution data in this period")}</div>`);
          }
          _push(`</div>`);
        }
        _push(`</section>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/stats/GoalsAndAttributionPanel.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const StatsGoalsAndAttributionPanel = Object.assign(_sfc_main$4, { __name: "AdminStatsGoalsAndAttributionPanel" });
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "QualityAndRetentionPanel",
  __ssrInlineRender: true,
  props: {
    quality: {},
    formatNumber: { type: Function },
    formatPercent: { type: Function }
  },
  emits: ["pageClick"],
  setup(__props, { emit: __emit }) {
    const { locale } = useI18n();
    const isZh = computed(() => String(locale.value || "").toLowerCase().startsWith("zh"));
    const activeTab = ref("landing");
    const tabs = computed(() => [
      { value: "landing", label: isZh.value ? "\u843D\u5730\u9875\u8D28\u91CF" : "Landing Quality" },
      { value: "exits", label: isZh.value ? "\u4E3B\u8981\u9000\u51FA\u9875" : "Exit Pages" },
      { value: "cohorts", label: isZh.value ? "\u56DE\u8BBF\u7559\u5B58\u77E9\u9635" : "Cohort Retention" }
    ]);
    const retentionCellClass = (rate) => {
      if (rate === null) return "text-gray-400 bg-gray-50 dark:bg-white/[0.02]";
      if (rate >= 25) return "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 font-semibold";
      if (rate >= 10) return "bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 font-medium";
      if (rate > 0) return "bg-indigo-500/5 text-zinc-700 dark:text-zinc-300";
      return "bg-gray-100/80 dark:bg-white/5 text-gray-400";
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UIcon = _sfc_main$J;
      if (__props.quality) {
        _push(`<section${ssrRenderAttrs(mergeProps({ class: "admin-surface mb-6 rounded-2xl p-5" }, _attrs))}><div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4"><div><h2 class="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:heartbeat-bold",
          class: "w-4 h-4 text-cyan-500"
        }, null, _parent));
        _push(`<span>${ssrInterpolate(isZh.value ? "\u8BBF\u5BA2\u8D28\u91CF\u3001\u9000\u51FA\u8BCA\u65AD\u4E0E\u7559\u5B58" : "Traffic Quality, Exits & Retention")}</span></h2><p class="text-xs text-gray-400 mt-0.5">${ssrInterpolate(isZh.value ? "\u65B0\u8001\u8BBF\u5BA2\u7ED3\u6784\u3001\u843D\u5730\u9875\u8DF3\u51FA\u7387\u4E0E\u8F6C\u5316\u5BF9\u7167\u3001\u4E3B\u8981\u9000\u51FA\u8DEF\u5F84\u53CA\u8FD1 7 \u65E5\u9996\u8BBF\u56DE\u8BBF\u7559\u5B58\u77E9\u9635" : "New vs returning split, landing bounce vs conversion, exit pages, and 7-day cohort retention")}</p></div><div class="flex items-center bg-gray-100 dark:bg-white/5 p-0.5 rounded-lg flex-wrap"><!--[-->`);
        ssrRenderList(tabs.value, (tab) => {
          _push(`<button type="button" class="${ssrRenderClass([activeTab.value === tab.value ? "bg-white dark:bg-[#1a1a1e] text-gray-900 dark:text-white shadow-xs" : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white", "px-2.5 py-1 rounded-md text-xs font-medium transition cursor-pointer"])}">${ssrInterpolate(tab.label)}</button>`);
        });
        _push(`<!--]--></div></div><div class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5"><div class="rounded-xl border border-gray-100 dark:border-gray-800/80 bg-gray-50/50 dark:bg-white/[0.02] p-3.5"><div class="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400"><span>${ssrInterpolate(isZh.value ? "\u5355\u9875\u8DF3\u51FA\u7387" : "Bounce Rate")}</span>`);
        if (__props.quality.evaluatedVisitors > 0) {
          _push(`<span class="${ssrRenderClass([__props.quality.bounceRate >= 70 ? "bg-rose-500/10 text-rose-600 dark:text-rose-400" : __props.quality.bounceRate >= 45 ? "bg-amber-500/10 text-amber-600 dark:text-amber-400" : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400", "px-1.5 py-0.5 rounded-full text-[10px] font-semibold"])}">${ssrInterpolate(__props.quality.bounceRate >= 70 ? isZh.value ? "\u504F\u9AD8" : "High" : __props.quality.bounceRate >= 45 ? isZh.value ? "\u6B63\u5E38" : "Fair" : isZh.value ? "\u4F18\u79C0" : "Healthy")}</span>`);
        } else {
          _push(`<span class="px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-gray-100 dark:bg-white/5 text-gray-400">${ssrInterpolate(isZh.value ? "\u6682\u65E0\u6837\u672C" : "No data")}</span>`);
        }
        _push(`</div><div class="mt-1.5 text-xl font-bold text-gray-900 dark:text-white tabular-nums">${ssrInterpolate(__props.quality.evaluatedVisitors > 0 ? __props.formatPercent(__props.quality.bounceRate) : "\u2014")}</div><div class="mt-1 text-[11px] text-gray-400 tabular-nums">${ssrInterpolate(__props.formatNumber(__props.quality.bouncedVisitors))} / ${ssrInterpolate(__props.formatNumber(__props.quality.evaluatedVisitors))} ${ssrInterpolate(isZh.value ? "\u4F4D\u5355\u9875\u65E0\u4E92\u52A8\u8BBF\u5BA2" : "single-page visitors")}</div></div><div class="rounded-xl border border-gray-100 dark:border-gray-800/80 bg-gray-50/50 dark:bg-white/[0.02] p-3.5"><div class="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400"><span>${ssrInterpolate(isZh.value ? "\u65B0\u8BBF\u5BA2 (\u9996\u6B21\u8FDB\u7AD9)" : "New Visitors")}</span><span class="font-mono text-[11px] text-cyan-600 dark:text-cyan-400 font-semibold">${ssrInterpolate(__props.formatPercent(__props.quality.newVisitors.percentage))}</span></div><div class="mt-1.5 text-xl font-bold text-gray-900 dark:text-white tabular-nums">${ssrInterpolate(__props.formatNumber(__props.quality.newVisitors.visitors))}</div><div class="mt-1 text-[11px] text-gray-400 tabular-nums">${ssrInterpolate(isZh.value ? "\u6DF1\u5EA6\u6D4F\u89C8" : "Deep")} ${ssrInterpolate(__props.formatPercent(__props.quality.newVisitors.deepBrowseRate))} `);
        if (__props.quality.newVisitors.paidVisitors > 0) {
          _push(`<!--[--> \xB7 ${ssrInterpolate(isZh.value ? "\u8F6C\u5316" : "Conv.")} ${ssrInterpolate(__props.formatPercent(__props.quality.newVisitors.conversionRate))}<!--]-->`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div><div class="rounded-xl border border-gray-100 dark:border-gray-800/80 bg-gray-50/50 dark:bg-white/[0.02] p-3.5"><div class="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400"><span>${ssrInterpolate(isZh.value ? "\u56DE\u8BBF\u8001\u8BBF\u5BA2" : "Returning Visitors")}</span><span class="font-mono text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold">${ssrInterpolate(__props.formatPercent(__props.quality.returningVisitors.percentage))}</span></div><div class="mt-1.5 text-xl font-bold text-gray-900 dark:text-white tabular-nums">${ssrInterpolate(__props.formatNumber(__props.quality.returningVisitors.visitors))}</div><div class="mt-1 text-[11px] text-gray-400 tabular-nums">${ssrInterpolate(isZh.value ? "\u6DF1\u5EA6\u6D4F\u89C8" : "Deep")} ${ssrInterpolate(__props.formatPercent(__props.quality.returningVisitors.deepBrowseRate))} `);
        if (__props.quality.returningVisitors.paidVisitors > 0) {
          _push(`<!--[--> \xB7 ${ssrInterpolate(isZh.value ? "\u8F6C\u5316" : "Conv.")} ${ssrInterpolate(__props.formatPercent(__props.quality.returningVisitors.conversionRate))}<!--]-->`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div></div>`);
        if (activeTab.value === "landing") {
          _push(`<div class="overflow-x-auto">`);
          if (__props.quality.landingQuality.length > 0) {
            _push(`<table class="min-w-full text-xs"><thead><tr class="border-b border-gray-200/80 dark:border-gray-800 text-left text-[11px] text-gray-400"><th class="pb-2.5 pr-3">${ssrInterpolate(isZh.value ? "\u5165\u53E3\u843D\u5730\u9875" : "Landing Page")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u5165\u53E3 UV" : "Entrances")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u8DF3\u51FA\u4EBA\u6570" : "Bounces")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u8DF3\u51FA\u7387" : "Bounce %")}</th><th class="pb-2.5 text-right">${ssrInterpolate(isZh.value ? "\u4ED8\u8D39\u8F6C\u5316" : "Paid Conv.")}</th></tr></thead><tbody class="divide-y divide-gray-100 dark:divide-gray-800/60"><!--[-->`);
            ssrRenderList(__props.quality.landingQuality, (row) => {
              _push(`<tr class="hover:bg-gray-50/70 dark:hover:bg-white/[0.02] cursor-pointer"><td class="py-2.5 pr-3 font-mono text-gray-800 dark:text-gray-200 max-w-[260px] truncate"${ssrRenderAttr("title", row.path)}>${ssrInterpolate(row.path)}</td><td class="py-2.5 pr-3 text-right font-mono font-semibold text-gray-900 dark:text-white tabular-nums">${ssrInterpolate(__props.formatNumber(row.visitors))}</td><td class="py-2.5 pr-3 text-right font-mono text-gray-500 tabular-nums">${ssrInterpolate(__props.formatNumber(row.bounces))}</td><td class="py-2.5 pr-3 text-right font-mono tabular-nums"><span class="${ssrRenderClass([row.bounceRate >= 70 ? "bg-rose-500/10 text-rose-600 dark:text-rose-400" : row.bounceRate >= 45 ? "bg-amber-500/10 text-amber-600 dark:text-amber-400" : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400", "px-1.5 py-0.5 rounded text-[11px] font-semibold"])}">${ssrInterpolate(__props.formatPercent(row.bounceRate))}</span></td><td class="py-2.5 text-right font-mono tabular-nums">`);
              if (row.paidVisitors > 0) {
                _push(`<span class="text-emerald-600 dark:text-emerald-400 font-semibold">${ssrInterpolate(row.paidVisitors)} (${ssrInterpolate(__props.formatPercent(row.conversionRate))}) </span>`);
              } else {
                _push(`<span class="text-gray-400">-</span>`);
              }
              _push(`</td></tr>`);
            });
            _push(`<!--]--></tbody></table>`);
          } else {
            _push(`<div class="py-8 text-center text-xs text-gray-400">${ssrInterpolate(isZh.value ? "\u5F53\u524D\u5468\u671F\u6682\u65E0\u843D\u5730\u9875\u6570\u636E" : "No landing page data yet")}</div>`);
          }
          _push(`</div>`);
        } else if (activeTab.value === "exits") {
          _push(`<div class="overflow-x-auto">`);
          if (__props.quality.exitPages.length > 0) {
            _push(`<table class="min-w-full text-xs"><thead><tr class="border-b border-gray-200/80 dark:border-gray-800 text-left text-[11px] text-gray-400"><th class="pb-2.5 pr-3">${ssrInterpolate(isZh.value ? "\u6700\u540E\u79BB\u5F00\u9875\u9762 (Exit Page)" : "Exit Page")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u9000\u51FA\u8BBF\u5BA2" : "Exits")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u9000\u51FA\u5360\u6BD4" : "Exit Share")}</th><th class="pb-2.5 text-right">${ssrInterpolate(isZh.value ? "\u5176\u4E2D\u5355\u9875\u8DF3\u51FA" : "Single-Page Bounces")}</th></tr></thead><tbody class="divide-y divide-gray-100 dark:divide-gray-800/60"><!--[-->`);
            ssrRenderList(__props.quality.exitPages, (row) => {
              _push(`<tr class="hover:bg-gray-50/70 dark:hover:bg-white/[0.02] cursor-pointer"><td class="py-2.5 pr-3 font-mono text-gray-800 dark:text-gray-200 max-w-[280px] truncate"${ssrRenderAttr("title", row.path)}>${ssrInterpolate(row.path)}</td><td class="py-2.5 pr-3 text-right font-mono font-semibold text-gray-900 dark:text-white tabular-nums">${ssrInterpolate(__props.formatNumber(row.exits))}</td><td class="py-2.5 pr-3 text-right font-mono text-gray-600 dark:text-gray-300 tabular-nums">${ssrInterpolate(__props.formatPercent(row.exitRate))}</td><td class="py-2.5 text-right font-mono text-gray-500 tabular-nums">${ssrInterpolate(__props.formatNumber(row.bounceExits))}</td></tr>`);
            });
            _push(`<!--]--></tbody></table>`);
          } else {
            _push(`<div class="py-8 text-center text-xs text-gray-400">${ssrInterpolate(isZh.value ? "\u5F53\u524D\u5468\u671F\u6682\u65E0\u9000\u51FA\u9875\u6570\u636E" : "No exit page data yet")}</div>`);
          }
          _push(`</div>`);
        } else {
          _push(`<div class="overflow-x-auto">`);
          if (__props.quality.cohorts.length > 0) {
            _push(`<table class="min-w-full text-xs"><thead><tr class="border-b border-gray-200/80 dark:border-gray-800 text-left text-[11px] text-gray-400"><th class="pb-2.5 pr-3">${ssrInterpolate(isZh.value ? "\u9996\u8BBF\u65E5\u671F (Cohort)" : "Cohort Date")}</th><th class="pb-2.5 pr-3 text-right">${ssrInterpolate(isZh.value ? "\u5F53\u65E5\u65B0\u8BBF\u5BA2" : "New UV")}</th><th class="pb-2.5 px-2 text-center">${ssrInterpolate(isZh.value ? "\u6B21\u65E5\u7559\u5B58 (D1)" : "Day 1")}</th><th class="pb-2.5 px-2 text-center">${ssrInterpolate(isZh.value ? "3 \u65E5\u7559\u5B58 (D3)" : "Day 3")}</th><th class="pb-2.5 px-2 text-center">${ssrInterpolate(isZh.value ? "7 \u65E5\u7559\u5B58 (D7)" : "Day 7")}</th></tr></thead><tbody class="divide-y divide-gray-100 dark:divide-gray-800/60"><!--[-->`);
            ssrRenderList(__props.quality.cohorts, (row) => {
              _push(`<tr><td class="py-2 pr-3 font-mono text-gray-700 dark:text-gray-300">${ssrInterpolate(row.cohortDate)}</td><td class="py-2 pr-3 text-right font-mono font-semibold text-gray-900 dark:text-white tabular-nums">${ssrInterpolate(__props.formatNumber(row.cohortSize))}</td><td class="py-1.5 px-2 text-center"><span class="${ssrRenderClass([retentionCellClass(row.d1Rate), "inline-block min-w-[74px] px-2 py-1 rounded-md font-mono text-[11px] tabular-nums"])}"${ssrRenderAttr("title", row.d1Visitors !== null ? `${row.d1Visitors} / ${row.cohortSize}` : "")}>${ssrInterpolate(row.d1Rate === null ? "\u2014" : __props.formatPercent(row.d1Rate))}</span></td><td class="py-1.5 px-2 text-center"><span class="${ssrRenderClass([retentionCellClass(row.d3Rate), "inline-block min-w-[74px] px-2 py-1 rounded-md font-mono text-[11px] tabular-nums"])}"${ssrRenderAttr("title", row.d3Visitors !== null ? `${row.d3Visitors} / ${row.cohortSize}` : "")}>${ssrInterpolate(row.d3Rate === null ? "\u2014" : __props.formatPercent(row.d3Rate))}</span></td><td class="py-1.5 px-2 text-center"><span class="${ssrRenderClass([retentionCellClass(row.d7Rate), "inline-block min-w-[74px] px-2 py-1 rounded-md font-mono text-[11px] tabular-nums"])}"${ssrRenderAttr("title", row.d7Visitors !== null ? `${row.d7Visitors} / ${row.cohortSize}` : "")}>${ssrInterpolate(row.d7Rate === null ? "\u2014" : __props.formatPercent(row.d7Rate))}</span></td></tr>`);
            });
            _push(`<!--]--></tbody></table>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<p class="mt-2.5 text-[11px] text-gray-400">${ssrInterpolate(isZh.value ? "\u6309\u914D\u7F6E\u65F6\u533A\u7EDF\u8BA1\u6700\u8FD1 7 \u4E2A\u5B8C\u6574\u81EA\u7136\u65E5\u65B0\u8FDB\u7AD9\u8BBF\u5BA2\u5728 D+1 / D+3 / D+7 \u5F53\u65E5\u7684\u5B9E\u9645\u56DE\u8BBF\u7387\uFF1B\u672A\u5230\u89C2\u5BDF\u65E5\u7684\u683C\u5B50\u663E\u793A\u4E3A \u2014\u3002" : "Retention measures exact return rate on D+1 / D+3 / D+7 for each recent new-visitor cohort; unobserved future cells show \u2014.")}</p></div>`);
        }
        _push(`</section>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/stats/QualityAndRetentionPanel.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const StatsQualityAndRetentionPanel = Object.assign(_sfc_main$3, { __name: "AdminStatsQualityAndRetentionPanel" });
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "InsightsWorkspace",
  __ssrInlineRender: true,
  props: {
    preset: {},
    days: {},
    customFrom: {},
    customTo: {},
    crossFilter: {},
    section: {},
    formatNumber: { type: Function },
    formatPercent: { type: Function }
  },
  emits: ["loaded", "pageClick"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const { locale } = useI18n();
    const isZh = computed(() => String(locale.value || "").toLowerCase().startsWith("zh"));
    const effectiveSection = computed(() => props.section || "all");
    const showCommerce = computed(() => effectiveSection.value === "all" || effectiveSection.value === "commerce");
    const showAttribution = computed(() => effectiveSection.value === "all" || effectiveSection.value === "attribution");
    const showRetention = computed(() => effectiveSection.value === "all" || effectiveSection.value === "retention");
    const showAnySection = computed(() => showCommerce.value || showAttribution.value || showRetention.value);
    const requestUrl = computed(() => {
      const params = new URLSearchParams();
      if (props.preset === "custom" && props.customFrom && props.customTo) {
        params.set("from", props.customFrom);
        params.set("to", props.customTo);
      } else {
        params.set("preset", props.preset);
        params.set("days", String(props.days));
      }
      const f = props.crossFilter;
      if (f == null ? void 0 : f.country) params.set("country", f.country);
      if (f == null ? void 0 : f.deviceType) params.set("deviceType", f.deviceType);
      if (f == null ? void 0 : f.sourceType) params.set("sourceType", f.sourceType);
      if (f == null ? void 0 : f.sourceKey) params.set("sourceKey", f.sourceKey);
      if (f == null ? void 0 : f.landingPath) params.set("landingPath", f.landingPath);
      return `/api/admin/stats/insights?${params.toString()}`;
    });
    const { data: insights, pending, error, refresh } = useFetch(
      requestUrl,
      {
        server: false,
        lazy: true
      },
      "$iJm5Jgo-Wq"
      /* nuxt-injected */
    );
    const hasAttributionData = computed(
      () => {
        var _a, _b, _c, _d, _e, _f;
        return Boolean(
          (((_b = (_a = insights.value) == null ? void 0 : _a.goals) == null ? void 0 : _b.length) || 0) > 0 || (((_d = (_c = insights.value) == null ? void 0 : _c.shortLinksRoi) == null ? void 0 : _d.length) || 0) > 0 || (((_f = (_e = insights.value) == null ? void 0 : _e.contentRoi) == null ? void 0 : _f.length) || 0) > 0
        );
      }
    );
    watch(insights, (value) => {
      emit("loaded", value || null);
    }, { immediate: true });
    __expose({ refresh });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_UIcon = _sfc_main$J;
      const _component_UButton = _sfc_main$E;
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      if (unref(error) && !unref(pending) && showAnySection.value) {
        _push(`<div class="mb-6 rounded-2xl border border-amber-200/80 dark:border-amber-900/50 bg-amber-50/60 dark:bg-amber-950/20 px-4 py-3 flex items-center justify-between gap-3 text-xs"><div class="flex items-center gap-2 text-amber-800 dark:text-amber-300">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:warning-circle-bold",
          class: "w-4 h-4 shrink-0"
        }, null, _parent));
        _push(`<span>${ssrInterpolate(isZh.value ? "\u6DF1\u5EA6\u7ECF\u8425\u4E0E\u7559\u5B58\u6D1E\u5BDF\u52A0\u8F7D\u5931\u8D25\uFF0C\u4E3B\u6D41\u91CF\u62A5\u8868\u4E0D\u53D7\u5F71\u54CD\u3002" : "Failed to load deep commerce & retention insights.")}</span></div>`);
        _push(ssrRenderComponent(_component_UButton, {
          color: "neutral",
          variant: "outline",
          size: "xs",
          icon: "ph:arrows-clockwise",
          onClick: () => unref(refresh)()
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(isZh.value ? "\u91CD\u8BD5" : "Retry")}`);
            } else {
              return [
                createTextVNode(toDisplayString(isZh.value ? "\u91CD\u8BD5" : "Retry"), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else if (unref(pending) && !unref(insights) && showAnySection.value) {
        _push(`<div class="admin-surface mb-6 rounded-2xl p-5 flex items-center justify-center gap-2 text-xs text-zinc-400">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:spinner",
          class: "w-4 h-4 animate-spin text-indigo-500"
        }, null, _parent));
        _push(`<span>${ssrInterpolate(isZh.value ? "\u6B63\u5728\u6C47\u603B\u7ECF\u8425\u3001\u8DF3\u51FA\u7387\u4E0E\u7559\u5B58\u6D1E\u5BDF\u2026" : "Loading commerce, bounce & retention insights\u2026")}</span></div>`);
      } else if (unref(insights) && showAnySection.value) {
        _push(`<!--[-->`);
        if (showCommerce.value) {
          _push(`<!--[-->`);
          if ((_a = unref(insights).commerce) == null ? void 0 : _a.hasCommerceData) {
            _push(ssrRenderComponent(StatsCommerceInsightsPanel, {
              commerce: unref(insights).commerce,
              "format-number": __props.formatNumber,
              "format-percent": __props.formatPercent
            }, null, _parent));
          } else if (effectiveSection.value === "commerce") {
            _push(`<div class="admin-surface mb-6 rounded-2xl p-8 text-center text-xs text-zinc-400 space-y-1.5">`);
            _push(ssrRenderComponent(_component_UIcon, {
              name: "ph:chart-pie-slice",
              class: "w-7 h-7 mx-auto text-gray-300 dark:text-gray-600"
            }, null, _parent));
            _push(`<div class="font-medium text-gray-600 dark:text-gray-300">${ssrInterpolate(isZh.value ? "\u5F53\u524D\u7EDF\u8BA1\u8303\u56F4\u6682\u65E0\u5546\u4E1A\u4EA4\u6613\u6216\u8BA2\u9605\u6570\u636E" : "No commerce orders or subscriptions in this range")}</div><div>${ssrInterpolate(isZh.value ? "\u4EA7\u751F\u5546\u54C1\u6D4F\u89C8\u3001\u4E0B\u5355\u3001\u652F\u4ED8\u6216\u8BA2\u9605\u540E\uFF0C\u51C0\u6536\u6838\u7B97\u3001\u652F\u4ED8\u901A\u9053\u5065\u5EB7\u5EA6\u4E0E\u590D\u8D2D\u7ED3\u6784\u5C06\u81EA\u52A8\u51FA\u73B0\u3002" : "Revenue diagnostics, payment gateway health, MRR, and repeat buyer metrics appear automatically once orders or subscriptions occur.")}</div></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<!--]-->`);
        } else {
          _push(`<!---->`);
        }
        if (showAttribution.value) {
          _push(`<!--[-->`);
          if (hasAttributionData.value) {
            _push(ssrRenderComponent(StatsGoalsAndAttributionPanel, {
              goals: unref(insights).goals,
              "short-links-roi": unref(insights).shortLinksRoi,
              "content-roi": unref(insights).contentRoi,
              currency: unref(insights).currency,
              "format-number": __props.formatNumber,
              "format-percent": __props.formatPercent,
              onPageClick: ($event) => emit("pageClick", $event)
            }, null, _parent));
          } else if (effectiveSection.value === "attribution") {
            _push(`<div class="admin-surface mb-6 rounded-2xl p-8 text-center text-xs text-zinc-400 space-y-1.5">`);
            _push(ssrRenderComponent(_component_UIcon, {
              name: "ph:target",
              class: "w-7 h-7 mx-auto text-gray-300 dark:text-gray-600"
            }, null, _parent));
            _push(`<div class="font-medium text-gray-600 dark:text-gray-300">${ssrInterpolate(isZh.value ? "\u5F53\u524D\u7EDF\u8BA1\u8303\u56F4\u6682\u65E0\u76EE\u6807\u4E8B\u4EF6\u3001\u77ED\u94FE\u6216\u5185\u5BB9\u5F52\u56E0\u6570\u636E" : "No goal, short-link, or content attribution data yet")}</div><div>${ssrInterpolate(isZh.value ? "\u5728\u6309\u94AE\u4E0A\u6807\u8BB0 data-apay-goal\u3001\u53D1\u5E03 /go/:slug \u63A8\u5E7F\u77ED\u94FE\u6216\u53D1\u5E03\u535A\u5BA2\u5185\u5BB9\u540E\uFF0C\u6B64\u5904\u5C06\u81EA\u52A8\u7EDF\u8BA1\u8F6C\u5316\u4E0E\u52A9\u653B\u8425\u6536\u3002" : "Tag CTAs with data-apay-goal, share /go/:slug short links, or publish posts to track goal and assisted revenue attribution here.")}</div></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<!--]-->`);
        } else {
          _push(`<!---->`);
        }
        if (showRetention.value) {
          _push(ssrRenderComponent(StatsQualityAndRetentionPanel, {
            quality: unref(insights).quality,
            "format-number": __props.formatNumber,
            "format-percent": __props.formatPercent,
            onPageClick: ($event) => emit("pageClick", $event)
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/stats/InsightsWorkspace.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const StatsInsightsWorkspace = Object.assign(_sfc_main$2, { __name: "AdminStatsInsightsWorkspace" });
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "DigestModal",
  __ssrInlineRender: true,
  props: {
    open: { type: Boolean },
    canEdit: { type: Boolean }
  },
  emits: ["update:open"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const { locale } = useI18n();
    const toast = useToast();
    const isZh = computed(() => String(locale.value || "").toLowerCase().startsWith("zh"));
    const isOpen = computed({
      get: () => props.open,
      set: (val) => emit("update:open", val)
    });
    const period = ref("daily");
    const loading = ref(false);
    const sending = ref(false);
    const savingEmail = ref(false);
    const errorMsg = ref("");
    const recipientEmail = ref("");
    const digest = ref(null);
    const loadPreview = async () => {
      var _a, _b;
      loading.value = true;
      errorMsg.value = "";
      try {
        const res = await $fetch(`/api/admin/stats/digest?period=${period.value}`);
        digest.value = res;
        if (!recipientEmail.value && ((_a = res.deliveryConfig) == null ? void 0 : _a.configuredEmail)) {
          recipientEmail.value = res.deliveryConfig.configuredEmail;
        }
      } catch (err) {
        errorMsg.value = ((_b = err == null ? void 0 : err.data) == null ? void 0 : _b.statusMessage) || (err == null ? void 0 : err.message) || (isZh.value ? "\u751F\u6210\u7B80\u62A5\u5931\u8D25" : "Failed to build digest");
      } finally {
        loading.value = false;
      }
    };
    const switchPeriod = (next) => {
      if (period.value === next) return;
      period.value = next;
      void loadPreview();
    };
    watch(() => props.open, (opened) => {
      if (opened) void loadPreview();
    });
    const copyMarkdown = async () => {
      var _a;
      if (!((_a = digest.value) == null ? void 0 : _a.markdown)) return;
      await (void 0).clipboard.writeText(digest.value.markdown);
      toast.add({
        title: isZh.value ? "\u5DF2\u590D\u5236 Markdown \u7B80\u62A5" : "Markdown digest copied",
        color: "success"
      });
    };
    const saveDefaultEmail = async () => {
      var _a;
      if (!props.canEdit || savingEmail.value) return;
      savingEmail.value = true;
      try {
        const res = await $fetch("/api/admin/stats/digest", {
          method: "POST",
          body: {
            action: "save_recipient",
            recipientEmail: recipientEmail.value.trim()
          }
        });
        if (digest.value) {
          digest.value = {
            ...digest.value,
            deliveryConfig: {
              ...digest.value.deliveryConfig,
              configuredEmail: res.configuredEmail,
              effectiveEmail: res.effectiveEmail
            }
          };
        }
        toast.add({
          title: res.configuredEmail ? isZh.value ? `\u5DF2\u4FDD\u5B58\u9ED8\u8BA4\u7B80\u62A5\u90AE\u7BB1\uFF1A${res.configuredEmail}` : `Default digest email saved: ${res.configuredEmail}` : isZh.value ? "\u5DF2\u6E05\u7A7A\u4E13\u5C5E\u90AE\u7BB1\uFF08\u5C06\u56DE\u9000\u7AD9\u70B9\u9ED8\u8BA4\u8054\u7CFB\u90AE\u7BB1\uFF09" : "Custom digest email cleared",
          color: "success"
        });
      } catch (err) {
        toast.add({
          title: isZh.value ? "\u4FDD\u5B58\u90AE\u7BB1\u5931\u8D25" : "Failed to save email",
          description: ((_a = err == null ? void 0 : err.data) == null ? void 0 : _a.statusMessage) || String(err),
          color: "error"
        });
      } finally {
        savingEmail.value = false;
      }
    };
    const dispatchNow = async () => {
      var _a;
      if (!props.canEdit || sending.value) return;
      sending.value = true;
      try {
        const res = await $fetch("/api/admin/stats/digest", {
          method: "POST",
          body: {
            period: period.value,
            ...recipientEmail.value.trim() ? { recipientEmail: recipientEmail.value.trim() } : {}
          }
        });
        const details = [
          res.emailDelivered ? isZh.value ? `\u90AE\u4EF6\u5DF2\u53D1\u81F3 ${res.emailRecipient}` : `Email sent to ${res.emailRecipient}` : isZh.value ? "\u90AE\u4EF6\u672A\u9001\u8FBE\u6216\u672A\u914D\u7F6E SMTP/\u90AE\u7BB1" : "Email not delivered or unconfigured",
          res.webhookEmitted ? isZh.value ? `Webhook \u5DF2\u6295\u9012 (${res.webhookRulesMatched} \u6761)` : `Webhook delivered (${res.webhookRulesMatched})` : isZh.value ? `Webhook \u672A\u89E6\u53D1 (${res.webhookRulesMatched || 0} \u6761\u89C4\u5219)` : `Webhook skipped (${res.webhookRulesMatched || 0} rules)`
        ].join(" \xB7 ");
        toast.add({
          title: res.sent ? isZh.value ? "\u7ECF\u8425\u7B80\u62A5\u5DF2\u63A8\u9001" : "Executive digest dispatched" : isZh.value ? "\u672A\u9001\u8FBE\u4EFB\u4F55\u6E20\u9053\uFF08\u8BF7\u68C0\u67E5\u90AE\u4EF6\u6216 Webhook \u914D\u7F6E\uFF09" : "No channel delivered (check email or webhook config)",
          description: details,
          color: res.sent ? "success" : "warning"
        });
      } catch (err) {
        toast.add({
          title: isZh.value ? "\u63A8\u9001\u5931\u8D25" : "Dispatch failed",
          description: ((_a = err == null ? void 0 : err.data) == null ? void 0 : _a.statusMessage) || String(err),
          color: "error"
        });
      } finally {
        sending.value = false;
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_FullScreenModal = __nuxt_component_8;
      const _component_UButton = _sfc_main$E;
      const _component_UIcon = _sfc_main$J;
      const _component_UInput = _sfc_main$C;
      const _component_NuxtLink = __nuxt_component_3$2;
      _push(ssrRenderComponent(_component_FullScreenModal, mergeProps({
        modelValue: isOpen.value,
        "onUpdate:modelValue": ($event) => isOpen.value = $event,
        title: isZh.value ? "\u7ECF\u8425\u7B80\u62A5\u9884\u89C8\u4E0E\u63A8\u9001" : "Executive Digest Preview & Dispatch",
        "default-fullscreen": false,
        "max-width": "sm:max-w-2xl"
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
          if (_push2) {
            _push2(`<div class="space-y-4"${_scopeId}><div class="flex flex-wrap items-center justify-between gap-2"${_scopeId}><div class="inline-flex items-center rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-white/5 p-0.5 text-xs"${_scopeId}><button type="button" class="${ssrRenderClass([period.value === "daily" ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-2xs" : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white", "px-3 py-1 rounded-lg font-medium transition cursor-pointer"])}"${_scopeId}>${ssrInterpolate(isZh.value ? "\u6628\u65E5\u65E5\u62A5" : "Yesterday (Daily)")}</button><button type="button" class="${ssrRenderClass([period.value === "weekly" ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-2xs" : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white", "px-3 py-1 rounded-lg font-medium transition cursor-pointer"])}"${_scopeId}>${ssrInterpolate(isZh.value ? "\u8FD1 7 \u65E5\u5468\u62A5" : "Last 7d (Weekly)")}</button></div><div class="flex items-center gap-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "outline",
              size: "xs",
              icon: "ph:copy-simple",
              disabled: !((_a = digest.value) == null ? void 0 : _a.markdown),
              onClick: copyMarkdown
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(isZh.value ? "\u590D\u5236 Markdown" : "Copy Markdown")}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(isZh.value ? "\u590D\u5236 Markdown" : "Copy Markdown"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "ghost",
              size: "xs",
              icon: "ph:arrows-clockwise",
              loading: loading.value,
              onClick: loadPreview
            }, null, _parent2, _scopeId));
            _push2(`</div></div>`);
            if (loading.value && !digest.value) {
              _push2(`<div class="py-12 flex items-center justify-center gap-2 text-xs text-gray-400"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:spinner",
                class: "w-4 h-4 animate-spin text-indigo-500"
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>${ssrInterpolate(isZh.value ? "\u6B63\u5728\u751F\u6210\u7ECF\u8425\u7B80\u62A5\u2026" : "Building digest\u2026")}</span></div>`);
            } else if (errorMsg.value) {
              _push2(`<div class="rounded-xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/60 dark:bg-rose-950/20 p-3 text-xs text-rose-700 dark:text-rose-300"${_scopeId}>${ssrInterpolate(errorMsg.value)}</div>`);
            } else if (digest.value) {
              _push2(`<!--[--><div class="rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-black/25 p-4"${_scopeId}><div class="flex items-center justify-between text-[11px] text-gray-400 mb-2"${_scopeId}><span${_scopeId}>${ssrInterpolate(digest.value.siteName)} \xB7 ${ssrInterpolate(digest.value.rangeLabel)}</span><span class="font-mono"${_scopeId}>${ssrInterpolate(digest.value.timezone)}</span></div><pre class="whitespace-pre-wrap break-words font-sans text-xs leading-6 text-gray-800 dark:text-gray-200"${_scopeId}>${ssrInterpolate(digest.value.markdown)}</pre></div><div class="rounded-xl border border-gray-200/80 dark:border-gray-800/80 p-3.5 space-y-2.5"${_scopeId}><div class="flex flex-wrap items-center justify-between gap-2 text-xs"${_scopeId}><span class="font-semibold text-gray-800 dark:text-gray-200"${_scopeId}>${ssrInterpolate(isZh.value ? "\u6295\u9012\u901A\u9053\u4E0E\u6536\u4EF6\u90AE\u7BB1\u914D\u7F6E" : "Delivery Channels & Recipient")}</span><div class="flex flex-wrap items-center gap-1.5 text-[11px]"${_scopeId}><span class="${ssrRenderClass([((_b = digest.value.deliveryConfig) == null ? void 0 : _b.effectiveEmail) ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "bg-amber-500/10 text-amber-700 dark:text-amber-300", "px-2 py-0.5 rounded-full"])}"${_scopeId}>${ssrInterpolate(((_c = digest.value.deliveryConfig) == null ? void 0 : _c.effectiveEmail) ? isZh.value ? `\u9ED8\u8BA4\u90AE\u7BB1: ${digest.value.deliveryConfig.effectiveEmail}` : `Default: ${digest.value.deliveryConfig.effectiveEmail}` : isZh.value ? "\u672A\u914D\u7F6E\u6536\u4EF6\u90AE\u7BB1" : "No default email")}</span><span class="${ssrRenderClass([(((_d = digest.value.deliveryConfig) == null ? void 0 : _d.webhookRuleCount) || 0) > 0 ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "bg-gray-100 dark:bg-white/10 text-gray-500 dark:text-gray-400", "px-2 py-0.5 rounded-full"])}"${_scopeId}> Webhook: ${ssrInterpolate(((_e = digest.value.deliveryConfig) == null ? void 0 : _e.webhookRuleCount) || 0)} ${ssrInterpolate(isZh.value ? "\u6761\u89C4\u5219" : "rules")}</span></div></div><div class="flex flex-col sm:flex-row gap-2"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UInput, {
                modelValue: recipientEmail.value,
                "onUpdate:modelValue": ($event) => recipientEmail.value = $event,
                type: "email",
                size: "sm",
                class: "flex-1",
                placeholder: isZh.value ? "\u8F93\u5165\u4E13\u5C5E\u7B80\u62A5\u90AE\u7BB1\uFF08\u53EF\u4FDD\u5B58\u4E3A\u9ED8\u8BA4\u6216\u5355\u6B21\u6D4B\u8BD5\u63A8\u9001\uFF09" : "Digest recipient email (save as default or send test)"
              }, null, _parent2, _scopeId));
              _push2(ssrRenderComponent(_component_UButton, {
                color: "neutral",
                variant: "outline",
                size: "sm",
                icon: "ph:floppy-disk",
                loading: savingEmail.value,
                disabled: !__props.canEdit,
                onClick: saveDefaultEmail
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(isZh.value ? "\u8BBE\u4E3A\u9ED8\u8BA4" : "Save Default")}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(isZh.value ? "\u8BBE\u4E3A\u9ED8\u8BA4" : "Save Default"), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(ssrRenderComponent(_component_UButton, {
                color: "primary",
                size: "sm",
                icon: "ph:paper-plane-tilt-bold",
                loading: sending.value,
                disabled: !__props.canEdit,
                onClick: dispatchNow
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(isZh.value ? "\u7ACB\u5373\u63A8\u9001" : "Send Now")}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(isZh.value ? "\u7ACB\u5373\u63A8\u9001" : "Send Now"), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div><p class="text-[11px] text-gray-400"${_scopeId}>${ssrInterpolate(isZh.value ? "\u5982\u9700\u6BCF\u5929/\u6BCF\u5468\u81EA\u52A8\u53D1\u9001\uFF0C\u53EF\u524D\u5F80" : "To automate daily/weekly delivery, visit")} `);
              _push2(ssrRenderComponent(_component_NuxtLink, {
                to: "/admin/settings",
                class: "text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(isZh.value ? "\u7CFB\u7EDF\u8BBE\u7F6E \u2192 \u5B9A\u65F6\u4EFB\u52A1 / \u81EA\u52A8\u5316\u89C4\u5219" : "Settings \u2192 Scheduler & Automations")}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(isZh.value ? "\u7CFB\u7EDF\u8BBE\u7F6E \u2192 \u5B9A\u65F6\u4EFB\u52A1 / \u81EA\u52A8\u5316\u89C4\u5219" : "Settings \u2192 Scheduler & Automations"), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(isZh.value ? "\u4E00\u952E\u6DFB\u52A0\u300C\u6BCF\u65E5/\u6BCF\u5468\u7ECF\u8425\u7B80\u62A5\u63A8\u9001\u300D\u6A21\u677F\u6216\u8BA2\u9605 stats.digest_ready Webhook\u3002" : "to add the digest cron template or subscribe a stats.digest_ready webhook.")}</p></div><!--]-->`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-4" }, [
                createVNode("div", { class: "flex flex-wrap items-center justify-between gap-2" }, [
                  createVNode("div", { class: "inline-flex items-center rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-white/5 p-0.5 text-xs" }, [
                    createVNode("button", {
                      type: "button",
                      class: ["px-3 py-1 rounded-lg font-medium transition cursor-pointer", period.value === "daily" ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-2xs" : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"],
                      onClick: ($event) => switchPeriod("daily")
                    }, toDisplayString(isZh.value ? "\u6628\u65E5\u65E5\u62A5" : "Yesterday (Daily)"), 11, ["onClick"]),
                    createVNode("button", {
                      type: "button",
                      class: ["px-3 py-1 rounded-lg font-medium transition cursor-pointer", period.value === "weekly" ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-2xs" : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"],
                      onClick: ($event) => switchPeriod("weekly")
                    }, toDisplayString(isZh.value ? "\u8FD1 7 \u65E5\u5468\u62A5" : "Last 7d (Weekly)"), 11, ["onClick"])
                  ]),
                  createVNode("div", { class: "flex items-center gap-2" }, [
                    createVNode(_component_UButton, {
                      color: "neutral",
                      variant: "outline",
                      size: "xs",
                      icon: "ph:copy-simple",
                      disabled: !((_f = digest.value) == null ? void 0 : _f.markdown),
                      onClick: copyMarkdown
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(isZh.value ? "\u590D\u5236 Markdown" : "Copy Markdown"), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"]),
                    createVNode(_component_UButton, {
                      color: "neutral",
                      variant: "ghost",
                      size: "xs",
                      icon: "ph:arrows-clockwise",
                      loading: loading.value,
                      onClick: loadPreview
                    }, null, 8, ["loading"])
                  ])
                ]),
                loading.value && !digest.value ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "py-12 flex items-center justify-center gap-2 text-xs text-gray-400"
                }, [
                  createVNode(_component_UIcon, {
                    name: "ph:spinner",
                    class: "w-4 h-4 animate-spin text-indigo-500"
                  }),
                  createVNode("span", null, toDisplayString(isZh.value ? "\u6B63\u5728\u751F\u6210\u7ECF\u8425\u7B80\u62A5\u2026" : "Building digest\u2026"), 1)
                ])) : errorMsg.value ? (openBlock(), createBlock("div", {
                  key: 1,
                  class: "rounded-xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/60 dark:bg-rose-950/20 p-3 text-xs text-rose-700 dark:text-rose-300"
                }, toDisplayString(errorMsg.value), 1)) : digest.value ? (openBlock(), createBlock(Fragment, { key: 2 }, [
                  createVNode("div", { class: "rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-black/25 p-4" }, [
                    createVNode("div", { class: "flex items-center justify-between text-[11px] text-gray-400 mb-2" }, [
                      createVNode("span", null, toDisplayString(digest.value.siteName) + " \xB7 " + toDisplayString(digest.value.rangeLabel), 1),
                      createVNode("span", { class: "font-mono" }, toDisplayString(digest.value.timezone), 1)
                    ]),
                    createVNode("pre", { class: "whitespace-pre-wrap break-words font-sans text-xs leading-6 text-gray-800 dark:text-gray-200" }, toDisplayString(digest.value.markdown), 1)
                  ]),
                  createVNode("div", { class: "rounded-xl border border-gray-200/80 dark:border-gray-800/80 p-3.5 space-y-2.5" }, [
                    createVNode("div", { class: "flex flex-wrap items-center justify-between gap-2 text-xs" }, [
                      createVNode("span", { class: "font-semibold text-gray-800 dark:text-gray-200" }, toDisplayString(isZh.value ? "\u6295\u9012\u901A\u9053\u4E0E\u6536\u4EF6\u90AE\u7BB1\u914D\u7F6E" : "Delivery Channels & Recipient"), 1),
                      createVNode("div", { class: "flex flex-wrap items-center gap-1.5 text-[11px]" }, [
                        createVNode("span", {
                          class: ["px-2 py-0.5 rounded-full", ((_g = digest.value.deliveryConfig) == null ? void 0 : _g.effectiveEmail) ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "bg-amber-500/10 text-amber-700 dark:text-amber-300"]
                        }, toDisplayString(((_h = digest.value.deliveryConfig) == null ? void 0 : _h.effectiveEmail) ? isZh.value ? `\u9ED8\u8BA4\u90AE\u7BB1: ${digest.value.deliveryConfig.effectiveEmail}` : `Default: ${digest.value.deliveryConfig.effectiveEmail}` : isZh.value ? "\u672A\u914D\u7F6E\u6536\u4EF6\u90AE\u7BB1" : "No default email"), 3),
                        createVNode("span", {
                          class: ["px-2 py-0.5 rounded-full", (((_i = digest.value.deliveryConfig) == null ? void 0 : _i.webhookRuleCount) || 0) > 0 ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "bg-gray-100 dark:bg-white/10 text-gray-500 dark:text-gray-400"]
                        }, " Webhook: " + toDisplayString(((_j = digest.value.deliveryConfig) == null ? void 0 : _j.webhookRuleCount) || 0) + " " + toDisplayString(isZh.value ? "\u6761\u89C4\u5219" : "rules"), 3)
                      ])
                    ]),
                    createVNode("div", { class: "flex flex-col sm:flex-row gap-2" }, [
                      createVNode(_component_UInput, {
                        modelValue: recipientEmail.value,
                        "onUpdate:modelValue": ($event) => recipientEmail.value = $event,
                        type: "email",
                        size: "sm",
                        class: "flex-1",
                        placeholder: isZh.value ? "\u8F93\u5165\u4E13\u5C5E\u7B80\u62A5\u90AE\u7BB1\uFF08\u53EF\u4FDD\u5B58\u4E3A\u9ED8\u8BA4\u6216\u5355\u6B21\u6D4B\u8BD5\u63A8\u9001\uFF09" : "Digest recipient email (save as default or send test)"
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"]),
                      createVNode(_component_UButton, {
                        color: "neutral",
                        variant: "outline",
                        size: "sm",
                        icon: "ph:floppy-disk",
                        loading: savingEmail.value,
                        disabled: !__props.canEdit,
                        onClick: saveDefaultEmail
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(isZh.value ? "\u8BBE\u4E3A\u9ED8\u8BA4" : "Save Default"), 1)
                        ]),
                        _: 1
                      }, 8, ["loading", "disabled"]),
                      createVNode(_component_UButton, {
                        color: "primary",
                        size: "sm",
                        icon: "ph:paper-plane-tilt-bold",
                        loading: sending.value,
                        disabled: !__props.canEdit,
                        onClick: dispatchNow
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(isZh.value ? "\u7ACB\u5373\u63A8\u9001" : "Send Now"), 1)
                        ]),
                        _: 1
                      }, 8, ["loading", "disabled"])
                    ]),
                    createVNode("p", { class: "text-[11px] text-gray-400" }, [
                      createTextVNode(toDisplayString(isZh.value ? "\u5982\u9700\u6BCF\u5929/\u6BCF\u5468\u81EA\u52A8\u53D1\u9001\uFF0C\u53EF\u524D\u5F80" : "To automate daily/weekly delivery, visit") + " ", 1),
                      createVNode(_component_NuxtLink, {
                        to: "/admin/settings",
                        class: "text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(isZh.value ? "\u7CFB\u7EDF\u8BBE\u7F6E \u2192 \u5B9A\u65F6\u4EFB\u52A1 / \u81EA\u52A8\u5316\u89C4\u5219" : "Settings \u2192 Scheduler & Automations"), 1)
                        ]),
                        _: 1
                      }),
                      createTextVNode(" " + toDisplayString(isZh.value ? "\u4E00\u952E\u6DFB\u52A0\u300C\u6BCF\u65E5/\u6BCF\u5468\u7ECF\u8425\u7B80\u62A5\u63A8\u9001\u300D\u6A21\u677F\u6216\u8BA2\u9605 stats.digest_ready Webhook\u3002" : "to add the digest cron template or subscribe a stats.digest_ready webhook."), 1)
                    ])
                  ])
                ], 64)) : createCommentVNode("", true)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/stats/DigestModal.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const StatsDigestModal = Object.assign(_sfc_main$1, { __name: "AdminStatsDigestModal" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "stats",
  __ssrInlineRender: true,
  setup(__props) {
    var _a, _b, _c;
    const router = useRouter();
    const { t, locale } = useI18n();
    const isZh = computed(() => String(locale.value || "").toLowerCase().startsWith("zh"));
    const copy = computed(() => getVisitorStatsCopy(locale.value));
    const currentRoute = typeof useRoute === "function" ? useRoute() : null;
    const DATE_KEY_RE = /^\d{4}-\d{2}-\d{2}$/;
    const initialFrom = typeof ((_a = currentRoute == null ? void 0 : currentRoute.query) == null ? void 0 : _a.from) === "string" && DATE_KEY_RE.test(currentRoute.query.from) ? currentRoute.query.from : "";
    const initialTo = typeof ((_b = currentRoute == null ? void 0 : currentRoute.query) == null ? void 0 : _b.to) === "string" && DATE_KEY_RE.test(currentRoute.query.to) ? currentRoute.query.to : "";
    const initialPreset = initialFrom && initialTo ? "custom" : typeof ((_c = currentRoute == null ? void 0 : currentRoute.query) == null ? void 0 : _c.preset) === "string" && ["today", "yesterday", "7d", "30d", "90d"].includes(currentRoute.query.preset) ? currentRoute.query.preset : "today";
    const preset = ref(initialPreset);
    const formatLocalCalendarDate = (date) => {
      const y = date.getFullYear();
      const m = String(date.getMonth() + 1).padStart(2, "0");
      const d = String(date.getDate()).padStart(2, "0");
      return `${y}-${m}-${d}`;
    };
    const todayDateKey = formatLocalCalendarDate(/* @__PURE__ */ new Date());
    const sevenDaysAgoKey = formatLocalCalendarDate(new Date(Date.now() - 6 * 864e5));
    const customFrom = ref(initialFrom);
    const customTo = ref(initialTo);
    const draftFrom = ref(initialFrom || sevenDaysAgoKey);
    const draftTo = ref(initialTo || todayDateKey);
    const showCustomPicker = ref(initialPreset === "custom");
    const digestModalOpen = ref(false);
    const insightsData = ref(null);
    const insightsWorkspaceRef = ref(null);
    const VALID_SECTIONS = ["channels", "commerce", "attribution", "retention", "all"];
    const queryStringParam = (key) => {
      var _a2;
      const val = (_a2 = currentRoute == null ? void 0 : currentRoute.query) == null ? void 0 : _a2[key];
      return typeof val === "string" ? val.trim() : "";
    };
    const initialSectionRaw = queryStringParam("view");
    const activeSection = ref(
      VALID_SECTIONS.includes(initialSectionRaw) ? initialSectionRaw : "channels"
    );
    const filterCountry = ref(queryStringParam("country"));
    const filterDevice = ref(queryStringParam("deviceType"));
    const filterSourceType = ref(queryStringParam("sourceType"));
    const filterSourceKey = ref(queryStringParam("sourceKey"));
    const filterSourceLabel = ref(queryStringParam("sourceLabel"));
    const filterLandingPath = ref(queryStringParam("landingPath"));
    const sectionTabs = computed(() => {
      var _a2, _b2, _c2, _d, _e, _f, _g, _h, _i, _j, _k;
      const paidOrders = ((_c2 = (_b2 = (_a2 = insightsData.value) == null ? void 0 : _a2.commerce) == null ? void 0 : _b2.financials) == null ? void 0 : _c2.paidOrders) || 0;
      const attributionItems = (((_e = (_d = insightsData.value) == null ? void 0 : _d.goals) == null ? void 0 : _e.length) || 0) + (((_g = (_f = insightsData.value) == null ? void 0 : _f.shortLinksRoi) == null ? void 0 : _g.length) || 0) + (((_i = (_h = insightsData.value) == null ? void 0 : _h.contentRoi) == null ? void 0 : _i.length) || 0);
      const bounceRate = ((_k = (_j = insightsData.value) == null ? void 0 : _j.quality) == null ? void 0 : _k.evaluatedVisitors) ? formatPercent(insightsData.value.quality.bounceRate) : "";
      return [
        {
          value: "channels",
          label: isZh.value ? "\u6E20\u9053\u4E0E\u5730\u57DF" : "Channels & Geo",
          icon: "ph:compass-bold",
          badge: ""
        },
        {
          value: "commerce",
          label: isZh.value ? "\u5546\u4E1A\u4E0E\u53D8\u73B0" : "Commerce",
          icon: "ph:chart-pie-slice-bold",
          badge: paidOrders > 0 ? `${formatNumber(paidOrders)}${isZh.value ? "\u5355" : ""}` : ""
        },
        {
          value: "attribution",
          label: isZh.value ? "\u76EE\u6807\u4E0E\u5F52\u56E0" : "Goals & ROI",
          icon: "ph:target-bold",
          badge: attributionItems > 0 ? String(attributionItems) : ""
        },
        {
          value: "retention",
          label: isZh.value ? "\u8D28\u91CF\u4E0E\u7559\u5B58" : "Quality & Retention",
          icon: "ph:heartbeat-bold",
          badge: bounceRate
        },
        {
          value: "all",
          label: isZh.value ? "\u5168\u90E8\u89C6\u56FE" : "All",
          icon: "ph:squares-four-bold",
          badge: ""
        }
      ];
    });
    let lastSyncedQueryKey = "";
    watch(
      [preset, customFrom, customTo, activeSection, filterCountry, filterDevice, filterSourceType, filterSourceKey, filterSourceLabel, filterLandingPath],
      () => {
        if (typeof (router == null ? void 0 : router.replace) !== "function") return;
        const nextQuery = {};
        if (preset.value === "custom" && customFrom.value && customTo.value) {
          nextQuery.from = customFrom.value;
          nextQuery.to = customTo.value;
        } else if (preset.value !== "today") {
          nextQuery.preset = preset.value;
        }
        if (activeSection.value !== "channels") nextQuery.view = activeSection.value;
        if (filterCountry.value) nextQuery.country = filterCountry.value;
        if (filterDevice.value) nextQuery.deviceType = filterDevice.value;
        if (filterSourceType.value) nextQuery.sourceType = filterSourceType.value;
        if (filterSourceKey.value) {
          nextQuery.sourceKey = filterSourceKey.value;
          if (filterSourceLabel.value) nextQuery.sourceLabel = filterSourceLabel.value;
        }
        if (filterLandingPath.value) nextQuery.landingPath = filterLandingPath.value;
        const serialized = new URLSearchParams(nextQuery).toString();
        if (serialized === lastSyncedQueryKey) return;
        lastSyncedQueryKey = serialized;
        void router.replace({ query: nextQuery });
      }
    );
    const activeCrossFilter = computed(() => {
      if (!filterCountry.value && !filterDevice.value && !filterSourceType.value && !filterSourceKey.value && !filterLandingPath.value) {
        return null;
      }
      return {
        ...filterCountry.value ? { country: filterCountry.value } : {},
        ...filterDevice.value ? { deviceType: filterDevice.value } : {},
        ...filterSourceType.value ? { sourceType: filterSourceType.value } : {},
        ...filterSourceKey.value ? { sourceKey: filterSourceKey.value } : {},
        ...filterLandingPath.value ? { landingPath: filterLandingPath.value } : {}
      };
    });
    const hasCrossFilters = computed(() => Boolean(activeCrossFilter.value));
    const activeFilterChips = computed(() => {
      const chips = [];
      if (filterCountry.value) chips.push({ key: "country", label: isZh.value ? "\u56FD\u5BB6/\u5730\u533A" : "Country", value: filterCountry.value });
      if (filterDevice.value) chips.push({ key: "deviceType", label: isZh.value ? "\u8BBE\u5907" : "Device", value: filterDevice.value });
      if (filterSourceType.value) chips.push({ key: "sourceType", label: isZh.value ? "\u6E20\u9053" : "Channel", value: formatSourceLabel(filterSourceType.value) });
      if (filterSourceKey.value) chips.push({ key: "sourceKey", label: isZh.value ? "\u6765\u6E90" : "Source", value: formatSourceLabel(filterSourceLabel.value || filterSourceKey.value) });
      if (filterLandingPath.value) chips.push({ key: "landingPath", label: isZh.value ? "\u843D\u5730\u9875" : "Landing", value: filterLandingPath.value });
      return chips;
    });
    const applyCountryCrossFilter = (country) => {
      filterCountry.value = filterCountry.value === country ? "" : country;
    };
    const applyDeviceCrossFilter = (device) => {
      filterDevice.value = filterDevice.value === device ? "" : device;
    };
    const applyCategoryCrossFilter = (category) => {
      filterSourceKey.value = "";
      filterSourceLabel.value = "";
      filterSourceType.value = filterSourceType.value === category ? "" : category;
    };
    const applySourceCrossFilter = (item) => {
      filterSourceType.value = "";
      if (filterSourceKey.value === item.key) {
        filterSourceKey.value = "";
        filterSourceLabel.value = "";
      } else {
        filterSourceKey.value = item.key;
        filterSourceLabel.value = item.label;
      }
    };
    const applyLandingCrossFilter = (path) => {
      filterLandingPath.value = filterLandingPath.value === path ? "" : path;
    };
    const clearAllCrossFilters = () => {
      filterCountry.value = "";
      filterDevice.value = "";
      filterSourceType.value = "";
      filterSourceKey.value = "";
      filterSourceLabel.value = "";
      filterLandingPath.value = "";
    };
    const applyCustomRange = () => {
      if (!DATE_KEY_RE.test(draftFrom.value) || !DATE_KEY_RE.test(draftTo.value)) return;
      const [fromVal, toVal] = draftFrom.value <= draftTo.value ? [draftFrom.value, draftTo.value] : [draftTo.value, draftFrom.value];
      customFrom.value = fromVal;
      customTo.value = toVal;
      preset.value = "custom";
    };
    const rangeDays = computed(() => {
      if (preset.value === "custom" && customFrom.value && customTo.value) {
        const startMs = Date.parse(`${customFrom.value}T00:00:00Z`);
        const endMs = Date.parse(`${customTo.value}T00:00:00Z`);
        if (Number.isFinite(startMs) && Number.isFinite(endMs) && endMs >= startMs) {
          return Math.min(90, Math.max(1, Math.round((endMs - startMs) / 864e5) + 1));
        }
      }
      if (preset.value === "today" || preset.value === "yesterday") {
        return 1;
      }
      return Number.parseInt(preset.value.replace("d", ""), 10) || 7;
    });
    const dayOptions = computed(() => [
      { value: "today", label: t("admin.stats.today") },
      { value: "yesterday", label: t("admin.stats.yesterday") },
      { value: "7d", label: t("admin.stats.last7Days") },
      { value: "30d", label: t("admin.stats.last30Days") },
      { value: "90d", label: t("admin.stats.last90Days") }
    ]);
    const statsUrl = computed(() => {
      const params = new URLSearchParams();
      if (preset.value === "custom" && customFrom.value && customTo.value) {
        params.set("from", customFrom.value);
        params.set("to", customTo.value);
      } else {
        params.set("preset", preset.value);
        params.set("days", String(rangeDays.value));
      }
      params.set("limit", "50");
      const f = activeCrossFilter.value;
      if (f == null ? void 0 : f.country) params.set("country", f.country);
      if (f == null ? void 0 : f.deviceType) params.set("deviceType", f.deviceType);
      if (f == null ? void 0 : f.sourceType) params.set("sourceType", f.sourceType);
      if (f == null ? void 0 : f.sourceKey) params.set("sourceKey", f.sourceKey);
      if (f == null ? void 0 : f.landingPath) params.set("landingPath", f.landingPath);
      return `/api/admin/stats?${params.toString()}`;
    });
    const buildRangeQuery = () => {
      if (preset.value === "custom" && customFrom.value && customTo.value) {
        return { from: customFrom.value, to: customTo.value };
      }
      return { preset: preset.value };
    };
    const visitorsRangeQuery = computed(() => new URLSearchParams(buildRangeQuery()).toString());
    const visitorsPageLink = computed(() => {
      const params = new URLSearchParams(buildRangeQuery());
      if (filterSourceType.value) params.set("sourceType", filterSourceType.value);
      if (filterSourceKey.value) {
        params.set("sourceKey", filterSourceKey.value);
        if (filterSourceLabel.value) params.set("sourceLabel", filterSourceLabel.value);
      }
      const searchToken = filterCountry.value || filterLandingPath.value || filterDevice.value;
      if (searchToken) params.set("search", searchToken);
      return `/admin/stats/visitors?${params.toString()}`;
    });
    const dropoffPanelRef = ref(null);
    const { data, pending, refresh, error } = useFetch(
      statsUrl,
      {
        // 访客统计是重接口:不阻塞 SSR,先渲染骨架,数据到客户端再拉。
        server: false,
        lazy: true
      },
      "$tlqLiy-3-w"
      /* nuxt-injected */
    );
    const refreshAll = async () => {
      var _a2, _b2, _c2, _d;
      await Promise.all([
        refresh(),
        (_b2 = (_a2 = insightsWorkspaceRef.value) == null ? void 0 : _a2.refresh) == null ? void 0 : _b2.call(_a2),
        (_d = (_c2 = dropoffPanelRef.value) == null ? void 0 : _c2.refresh) == null ? void 0 : _d.call(_c2)
      ]);
    };
    watch(error, (value) => {
      if ((value == null ? void 0 : value.statusCode) === 401) {
        router.push("/admin/login");
      }
    });
    const overview = computed(() => {
      var _a2;
      return ((_a2 = data.value) == null ? void 0 : _a2.overview) || {};
    });
    const rollupPendingDays = computed(() => {
      var _a2, _b2;
      return Array.isArray((_b2 = (_a2 = data.value) == null ? void 0 : _a2.rollup) == null ? void 0 : _b2.pendingDays) ? data.value.rollup.pendingDays.length : 0;
    });
    const trend = computed(() => {
      var _a2;
      return ((_a2 = data.value) == null ? void 0 : _a2.trend) || [];
    });
    const hourlyTrend = computed(() => {
      var _a2;
      return ((_a2 = data.value) == null ? void 0 : _a2.hourlyTrend) || [];
    });
    const topPages = computed(() => {
      var _a2;
      return ((_a2 = data.value) == null ? void 0 : _a2.topPages) || [];
    });
    const topLandingPages = computed(() => {
      var _a2;
      return ((_a2 = data.value) == null ? void 0 : _a2.topLandingPages) || [];
    });
    const geography = computed(() => {
      var _a2;
      return ((_a2 = data.value) == null ? void 0 : _a2.geography) || [];
    });
    const geoConversions = computed(() => {
      var _a2;
      return ((_a2 = data.value) == null ? void 0 : _a2.geoConversions) || [];
    });
    const devices = computed(() => {
      var _a2;
      return ((_a2 = data.value) == null ? void 0 : _a2.devices) || [];
    });
    const browsers = computed(() => {
      var _a2;
      return ((_a2 = data.value) == null ? void 0 : _a2.browsers) || [];
    });
    const operatingSystems = computed(() => {
      var _a2;
      return ((_a2 = data.value) == null ? void 0 : _a2.operatingSystems) || [];
    });
    const sourceCategories = computed(() => {
      var _a2, _b2;
      return ((_b2 = (_a2 = data.value) == null ? void 0 : _a2.sources) == null ? void 0 : _b2.categories) || [];
    });
    const externalSources = computed(() => {
      var _a2, _b2;
      return ((_b2 = (_a2 = data.value) == null ? void 0 : _a2.sources) == null ? void 0 : _b2.external) || [];
    });
    const firstTouchSources = computed(() => {
      var _a2, _b2;
      return ((_b2 = (_a2 = data.value) == null ? void 0 : _a2.sources) == null ? void 0 : _b2.firstTouch) || [];
    });
    const lastTouchSources = computed(() => {
      var _a2, _b2;
      return ((_b2 = (_a2 = data.value) == null ? void 0 : _a2.sources) == null ? void 0 : _b2.lastTouch) || [];
    });
    const overviewCards = computed(() => buildStatsOverviewCards(
      overview.value,
      translateStatsCard,
      formatNumber,
      formatPercent
    ));
    function handleCardClick(key) {
      const config = resolveStatsModal(key, translateStatsCard);
      if (!config) return;
      const query = buildRangeQuery();
      if (config.source === "pageVisits") {
        query.tab = "pageVisits";
      } else if (config.source === "events") {
        query.tab = "ips";
      } else {
        if (config.eventType) query.type = config.eventType;
        if (config.quality) query.quality = config.quality;
        const resolvedSourceType = key === "campaignVisitors" ? "tagged" : config.sourceType;
        if (resolvedSourceType) query.sourceType = resolvedSourceType;
      }
      void router.push({ path: "/admin/stats/visitors", query });
    }
    function navigateToCategoryVisitors(categoryKey, count) {
      if (count <= 0) return;
      void router.push({
        path: "/admin/stats/visitors",
        query: {
          ...buildRangeQuery(),
          attribution: "last",
          sourceType: categoryKey
        }
      });
    }
    function navigateToSourceVisitors(item, mode) {
      if (item.count <= 0) return;
      void router.push({
        path: "/admin/stats/visitors",
        query: {
          ...buildRangeQuery(),
          attribution: mode,
          sourceKey: item.key,
          sourceLabel: item.label
        }
      });
    }
    function navigateToPageVisits(path) {
      if (!path) return;
      void router.push({
        path: "/admin/stats/visitors",
        query: {
          ...buildRangeQuery(),
          tab: "pageVisits",
          search: path
        }
      });
    }
    function navigateToDateVisitors(dateKey) {
      if (!DATE_KEY_RE.test(dateKey)) return;
      void router.push({
        path: "/admin/stats/visitors",
        query: {
          from: dateKey,
          to: dateKey
        }
      });
    }
    function exportCsv() {
      if (!data.value || true) return;
    }
    function translateStatsCard(key) {
      const overrides = {
        "admin.stats.verifiedVisitors": copy.value.verifiedVisitors,
        "admin.stats.unverifiedVisitors": copy.value.unverifiedVisitors,
        "admin.stats.campaignVisitors": copy.value.campaign,
        "admin.stats.campaignVisitorsTip": copy.value.campaignTip,
        "admin.stats.campaignVisitorsModalTitle": copy.value.campaign,
        "admin.stats.authVisitorsTip": copy.value.authTip,
        "admin.stats.uniqueVisitorsTip": copy.value.visitorTip,
        "admin.stats.paidVisitorsTip": copy.value.paidTip,
        "admin.stats.vsYesterdaySameTime": copy.value.vsYesterdaySameTime,
        "admin.stats.yesterdayFullDay": copy.value.yesterdayFullDay,
        "admin.stats.predictedToday": copy.value.predictedToday,
        "admin.stats.vsDayBeforeYesterday": copy.value.vsDayBeforeYesterday,
        "admin.stats.vsPreviousDays": copy.value.vsPreviousDays,
        "admin.stats.newGrowth": copy.value.newGrowth
      };
      return overrides[key] || t(key);
    }
    function formatRevenue(item) {
      var _a2, _b2;
      const amounts = ((_a2 = item.revenueByCurrency) == null ? void 0 : _a2.length) ? item.revenueByCurrency : [{ currency: ((_b2 = data.value) == null ? void 0 : _b2.currency) || "USD", amount: 0 }];
      return amounts.map(({ currency, amount }) => new Intl.NumberFormat(locale.value, {
        style: "currency",
        currency,
        currencyDisplay: "code",
        maximumFractionDigits: 2
      }).format(amount)).join(" / ");
    }
    function formatNumber(value) {
      return formatStatsNumber(value, locale.value);
    }
    function formatPercent(value) {
      return formatStatsPercent(value);
    }
    function formatSourceLabel(value) {
      if (!value) return "-";
      const normalized = value.toLowerCase();
      if (normalized === "direct") return copy.value.direct;
      if (normalized === "unknown") return copy.value.unknown;
      if (normalized.startsWith("unknown \xB7 ")) return `${copy.value.unknown}${value.slice("unknown".length)}`;
      if (normalized === "search") return t("admin.stats.search");
      if (normalized === "social") return t("admin.stats.social");
      if (normalized === "ai") return t("admin.stats.ai") || "AI";
      if (normalized === "campaign") return copy.value.campaign;
      if (normalized === "affiliate") return t("admin.stats.affiliate") || "Affiliate";
      if (normalized === "email") return t("admin.stats.email") || "Email";
      if (normalized === "referral") return t("admin.stats.referral");
      return value;
    }
    const cleanupDays = ref(90);
    const isCleaningUp = ref(false);
    const { confirm } = useConfirm();
    const { hasPerm: hasAdminPerm } = useAdminPermissions();
    async function confirmCleanup() {
      const confirmed = await confirm({
        title: t("admin.dataCleanup.confirmTitle"),
        description: t("admin.dataCleanup.confirmMessage", { days: cleanupDays.value })
      });
      if (!confirmed) return;
      isCleaningUp.value = true;
      try {
        const result = await $fetch("/api/admin/stats/cleanup", {
          method: "POST",
          body: { days: cleanupDays.value }
        });
        useToast().add({
          title: t("admin.dataCleanup.success", { count: result.deletedCount, days: cleanupDays.value }),
          color: "success"
        });
      } catch (e) {
        useToast().add({
          title: t("admin.dataCleanup.error"),
          color: "error",
          description: String(e)
        });
      } finally {
        isCleaningUp.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      var _a2, _b2, _c2, _d, _e, _f, _g;
      const _component_UIcon = _sfc_main$J;
      const _component_UButton = _sfc_main$E;
      const _component_PageRequestError = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-[calc(100vh-7.5rem)] pb-8" }, _attrs))}><div class="flex flex-col gap-3 md:flex-row md:items-end md:justify-between mb-5"><div><h1 class="admin-page-title">${ssrInterpolate(unref(t)("admin.stats.title"))}</h1><p class="admin-page-subtitle">${ssrInterpolate(unref(t)("admin.stats.subtitle"))}</p></div><div class="flex flex-wrap items-center gap-2"><div class="admin-segment"><!--[-->`);
      ssrRenderList(unref(dayOptions), (option) => {
        _push(`<button type="button" class="admin-segment-item"${ssrRenderAttr("data-active", unref(preset) === option.value)}>${ssrInterpolate(option.label)}</button>`);
      });
      _push(`<!--]--><button type="button" class="admin-segment-item"${ssrRenderAttr("data-active", unref(preset) === "custom" || unref(showCustomPicker))}>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:calendar-blank",
        class: "w-3.5 h-3.5"
      }, null, _parent));
      _push(`<span>${ssrInterpolate(unref(isZh) ? "\u81EA\u5B9A\u4E49" : "Custom")}</span></button></div>`);
      _push(ssrRenderComponent(_component_UButton, {
        to: unref(visitorsPageLink),
        color: "primary",
        variant: "soft",
        size: "sm",
        icon: "ph:users-three",
        class: "rounded-lg"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(copy).openVisitorsPage)}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(copy).openVisitorsPage), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UButton, {
        color: "neutral",
        variant: "outline",
        size: "sm",
        icon: "ph:newspaper-clipping",
        class: "rounded-lg",
        onClick: ($event) => digestModalOpen.value = true
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(isZh) ? "\u7ECF\u8425\u7B80\u62A5" : "Digest")}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(isZh) ? "\u7ECF\u8425\u7B80\u62A5" : "Digest"), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UButton, {
        color: "neutral",
        variant: "outline",
        size: "sm",
        icon: "ph:download-simple",
        class: "rounded-lg",
        disabled: !unref(data),
        onClick: exportCsv
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(isZh) ? "\u5BFC\u51FA CSV" : "Export CSV")}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(isZh) ? "\u5BFC\u51FA CSV" : "Export CSV"), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UButton, {
        color: "neutral",
        variant: "outline",
        size: "sm",
        icon: "ph:arrows-clockwise",
        class: "rounded-lg",
        loading: unref(pending),
        onClick: refreshAll
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("admin.stats.refresh"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("admin.stats.refresh")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
      if (unref(showCustomPicker) || unref(preset) === "custom") {
        _push(`<div class="mb-4 rounded-xl border border-indigo-500/20 bg-indigo-500/[0.04] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"><div class="flex flex-wrap items-center gap-2"><span class="font-medium text-zinc-700 dark:text-zinc-200">${ssrInterpolate(unref(isZh) ? "\u81EA\u5B9A\u4E49\u7EDF\u8BA1\u533A\u95F4" : "Custom Range")}</span><input${ssrRenderAttr("value", unref(draftFrom))} type="date"${ssrRenderAttr("max", unref(todayDateKey))} class="h-8 px-2.5 rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111113] text-zinc-800 dark:text-zinc-200 font-mono text-xs"><span class="text-zinc-400">~</span><input${ssrRenderAttr("value", unref(draftTo))} type="date"${ssrRenderAttr("min", unref(draftFrom))}${ssrRenderAttr("max", unref(todayDateKey))} class="h-8 px-2.5 rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111113] text-zinc-800 dark:text-zinc-200 font-mono text-xs">`);
        _push(ssrRenderComponent(_component_UButton, {
          color: "primary",
          size: "xs",
          class: "admin-btn-primary rounded-lg",
          disabled: !unref(draftFrom) || !unref(draftTo),
          onClick: applyCustomRange
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(isZh) ? "\u5E94\u7528\u533A\u95F4" : "Apply")}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(isZh) ? "\u5E94\u7528\u533A\u95F4" : "Apply"), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div><span class="text-[11px] text-zinc-400">${ssrInterpolate(unref(isZh) ? "\u6309\u7AD9\u70B9\u914D\u7F6E\u65F6\u533A\u95ED\u533A\u95F4\u7EDF\u8BA1\uFF0C\u6700\u957F 90 \u5929" : "Inclusive site-timezone range, max 90 days")}</span></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(StatsLivePulseBar, {
        "live-pulse": (_a2 = unref(insightsData)) == null ? void 0 : _a2.livePulse,
        "format-number": formatNumber,
        onPageClick: navigateToPageVisits
      }, null, _parent));
      if (unref(hasCrossFilters)) {
        _push(`<div class="mb-4 rounded-xl border border-indigo-500/25 bg-indigo-500/[0.06] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"><div class="flex flex-wrap items-center gap-2"><span class="inline-flex items-center gap-1 font-semibold text-indigo-700 dark:text-indigo-300">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:funnel-simple-bold",
          class: "w-3.5 h-3.5"
        }, null, _parent));
        _push(`<span>${ssrInterpolate(unref(isZh) ? "\u5DF2\u542F\u7528\u4EA4\u53C9\u7B5B\u9009" : "Active Cross-Filters")}</span></span><!--[-->`);
        ssrRenderList(unref(activeFilterChips), (chip) => {
          _push(`<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white dark:bg-[#18181b] border border-indigo-500/25 text-zinc-800 dark:text-zinc-200 font-mono text-[11px]"><span class="text-zinc-400 font-sans">${ssrInterpolate(chip.label)}:</span><span>${ssrInterpolate(chip.value)}</span><button type="button" class="text-zinc-400 hover:text-rose-500 cursor-pointer">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:x-bold",
            class: "w-3 h-3"
          }, null, _parent));
          _push(`</button></span>`);
        });
        _push(`<!--]--></div>`);
        _push(ssrRenderComponent(_component_UButton, {
          color: "neutral",
          variant: "ghost",
          size: "xs",
          icon: "ph:funnel-x",
          onClick: clearAllCrossFilters
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(isZh) ? "\u6E05\u7A7A\u7B5B\u9009" : "Clear All")}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(isZh) ? "\u6E05\u7A7A\u7B5B\u9009" : "Clear All"), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(error) && !unref(pending)) {
        _push(ssrRenderComponent(_component_PageRequestError, {
          error: unref(error),
          retry: unref(refresh)
        }, null, _parent));
      } else {
        _push(`<!--[-->`);
        if (unref(rollupPendingDays) > 0) {
          _push(`<div class="mb-3 rounded-xl border border-sky-200 dark:border-sky-800/60 bg-sky-50/70 dark:bg-sky-950/20 px-4 py-2.5 text-xs text-sky-700 dark:text-sky-300">${ssrInterpolate(unref(copy).rollupPending.replace("{days}", String(unref(rollupPendingDays))))}</div>`);
        } else {
          _push(`<!---->`);
        }
        if ((_c2 = (_b2 = unref(data)) == null ? void 0 : _b2.rollup) == null ? void 0 : _c2.multiDayDimensionsAreVisitorDays) {
          _push(`<div class="mb-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-white/5 px-4 py-2.5 text-xs text-gray-600 dark:text-gray-400">${ssrInterpolate(unref(copy).rollupVisitorDays)}</div>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(overview).unattributedPaidOrders > 0) {
          _push(`<div class="mb-4 rounded-xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/20 px-4 py-2.5 text-xs text-amber-700 dark:text-amber-300">${ssrInterpolate(unref(copy).unlinked)} ${ssrInterpolate(formatNumber(unref(overview).unattributedPaidOrders))} ${ssrInterpolate(unref(copy).orders)} \xB7 ${ssrInterpolate(formatRevenue({ revenueByCurrency: unref(overview).unattributedRevenueByCurrency }))}</div>`);
        } else {
          _push(`<!---->`);
        }
        if ((_d = unref(insightsData)) == null ? void 0 : _d.truncated) {
          _push(`<div class="mb-4 rounded-xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/20 px-4 py-2.5 text-xs text-amber-700 dark:text-amber-300 flex items-center gap-2">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:warning-circle-bold",
            class: "w-4 h-4 shrink-0"
          }, null, _parent));
          _push(`<span>${ssrInterpolate(unref(isZh) ? "\u5F53\u524D\u67E5\u8BE2\u533A\u95F4\u4E8B\u4EF6\u91CF\u89E6\u53D1\u5B89\u5168\u91C7\u6837\u4E0A\u9650\uFF0C\u6DF1\u5EA6\u6D1E\u5BDF\u660E\u7EC6\u4E3A\u8FD1\u4F3C\u7EDF\u8BA1\uFF1B\u5EFA\u8BAE\u7F29\u77ED\u65E5\u671F\u533A\u95F4\u6216\u7F29\u5C0F\u7B5B\u9009\u8303\u56F4\u4EE5\u67E5\u770B\u5B8C\u6574\u7CBE\u786E\u503C\u3002" : "Query hit the safety row cap for this large window; deep insight breakdowns are approximate. Narrow the date range or filter for exact totals.")}</span></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(ssrRenderComponent(StatsOverviewCardsGrid, {
          "overview-cards": unref(overviewCards),
          overview: unref(overview),
          "format-number": formatNumber,
          "format-percent": formatPercent,
          onCardClick: handleCardClick
        }, null, _parent));
        _push(ssrRenderComponent(StatsTrafficTrendPanel, {
          trend: unref(trend),
          "hourly-trend": unref(hourlyTrend),
          overview: unref(overview),
          preset: unref(preset),
          "visitors-range-query": unref(visitorsRangeQuery),
          copy: unref(copy),
          annotations: (_e = unref(insightsData)) == null ? void 0 : _e.annotations,
          "sequential-funnel": (_f = unref(insightsData)) == null ? void 0 : _f.funnel,
          "comparison-series": (_g = unref(insightsData)) == null ? void 0 : _g.comparisonSeries,
          "translate-stats-card": translateStatsCard,
          "format-number": formatNumber,
          "format-percent": formatPercent,
          onCardClick: handleCardClick,
          onDateClick: navigateToDateVisitors
        }, null, _parent));
        _push(`<div class="admin-surface mb-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl p-1.5"><div class="flex flex-wrap items-center gap-1"><!--[-->`);
        ssrRenderList(unref(sectionTabs), (tab) => {
          _push(`<button type="button" class="${ssrRenderClass([unref(activeSection) === tab.value ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-2xs" : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100/80 dark:hover:bg-white/5", "px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5"])}">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: tab.icon,
            class: "w-3.5 h-3.5"
          }, null, _parent));
          _push(`<span>${ssrInterpolate(tab.label)}</span>`);
          if (tab.badge) {
            _push(`<span class="${ssrRenderClass([unref(activeSection) === tab.value ? "bg-white/20 text-white" : "bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300", "px-1.5 py-0.2 rounded-full text-[10px] font-mono tabular-nums"])}">${ssrInterpolate(tab.badge)}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</button>`);
        });
        _push(`<!--]--></div><span class="hidden lg:inline-block px-2 text-[11px] text-gray-400">${ssrInterpolate(unref(isZh) ? "\u70B9\u51FB\u56FD\u5BB6 / \u8BBE\u5907 / \u6765\u6E90\u6F0F\u6597\u53EF\u539F\u4F4D\u4E0B\u94BB\uFF0C\u7B5B\u9009\u72B6\u6001\u81EA\u52A8\u540C\u6B65\u5230 URL" : "Click country, device, or source funnel to cross-filter in place; state syncs to URL")}</span></div>`);
        _push(ssrRenderComponent(StatsInsightsWorkspace, {
          ref_key: "insightsWorkspaceRef",
          ref: insightsWorkspaceRef,
          preset: unref(preset),
          days: unref(rangeDays),
          "custom-from": unref(customFrom),
          "custom-to": unref(customTo),
          "cross-filter": unref(activeCrossFilter),
          section: unref(activeSection),
          "format-number": formatNumber,
          "format-percent": formatPercent,
          onLoaded: ($event) => insightsData.value = $event,
          onPageClick: navigateToPageVisits
        }, null, _parent));
        if (unref(activeSection) === "channels" || unref(activeSection) === "all") {
          _push(ssrRenderComponent(StatsSourcesAndPagesGrid, {
            "first-touch-sources": unref(firstTouchSources),
            "last-touch-sources": unref(lastTouchSources),
            "source-categories": unref(sourceCategories),
            "external-sources": unref(externalSources),
            "top-pages": unref(topPages),
            "top-landing-pages": unref(topLandingPages),
            preset: unref(preset),
            "visitors-range-query": unref(visitorsRangeQuery),
            copy: unref(copy),
            "format-number": formatNumber,
            "format-percent": formatPercent,
            "format-revenue": formatRevenue,
            "format-source-label": formatSourceLabel,
            onSourceClick: navigateToSourceVisitors,
            onCategoryClick: navigateToCategoryVisitors,
            onPageClick: navigateToPageVisits,
            onFilterSource: applySourceCrossFilter,
            onFilterCategory: applyCategoryCrossFilter,
            onFilterLanding: applyLandingCrossFilter
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        if (unref(activeSection) === "commerce" || unref(activeSection) === "all") {
          _push(ssrRenderComponent(StatsDropoffFeedbackPanel, {
            ref_key: "dropoffPanelRef",
            ref: dropoffPanelRef,
            preset: unref(preset),
            days: unref(rangeDays),
            "custom-from": unref(customFrom),
            "custom-to": unref(customTo),
            "format-number": formatNumber,
            "format-percent": formatPercent
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        if (unref(activeSection) === "channels" || unref(activeSection) === "all") {
          _push(ssrRenderComponent(StatsGeoAndDevicesGrid, {
            "cleanup-days": unref(cleanupDays),
            "onUpdate:cleanupDays": ($event) => isRef(cleanupDays) ? cleanupDays.value = $event : null,
            geography: unref(geography),
            "geo-conversions": unref(geoConversions),
            devices: unref(devices),
            browsers: unref(browsers),
            "operating-systems": unref(operatingSystems),
            preset: unref(preset),
            "visitors-range-query": unref(visitorsRangeQuery),
            "is-cleaning-up": unref(isCleaningUp),
            "can-cleanup": unref(hasAdminPerm)("stats:edit"),
            "format-number": formatNumber,
            "format-percent": formatPercent,
            "format-revenue": formatRevenue,
            onConfirmCleanup: confirmCleanup,
            onFilterCountry: applyCountryCrossFilter,
            onFilterDevice: applyDeviceCrossFilter
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`<!--]-->`);
      }
      _push(ssrRenderComponent(StatsDigestModal, {
        open: unref(digestModalOpen),
        "onUpdate:open": ($event) => isRef(digestModalOpen) ? digestModalOpen.value = $event : null,
        "can-edit": unref(hasAdminPerm)("stats:edit")
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/stats.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=stats-Ze9FQIGo.mjs.map
