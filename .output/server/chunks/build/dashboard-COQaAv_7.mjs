import { ai as useRouter, aq as useFetch, aj as __nuxt_component_3$2, e as _sfc_main$E, u as useI18n, n as _sfc_main$J, _ as _sfc_main$z } from './server.mjs';
import { defineComponent, ref, computed, mergeProps, withCtx, createVNode, openBlock, createBlock, createCommentVNode, toDisplayString, unref, createTextVNode, withModifiers, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderClass, ssrRenderList, ssrRenderAttr, ssrRenderStyle } from 'vue/server-renderer';
import { u as useCurrencyFormat } from './useCurrencyFormat-Gk700AhJ.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import { u as useFormatTime } from './useFormatTime-BCbC7BD0.mjs';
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

const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "KpiCardsGrid",
  __ssrInlineRender: true,
  props: {
    stats: {},
    actionItems: {},
    selectedRange: {},
    isCommerceActive: { type: Boolean }
  },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const router = useRouter();
    const { formatCurrencyAmount, formatCurrencyTotals } = useCurrencyFormat();
    const performanceCardTitle = computed(() => {
      if (props.selectedRange === "7d") return t("admin.dashboard.performance7d", "\u8FD1 7 \u5929\u7ECF\u8425\u4E1A\u7EE9");
      if (props.selectedRange === "30d") return t("admin.dashboard.performance30d", "\u8FD1 30 \u5929\u7ECF\u8425\u4E1A\u7EE9");
      return t("admin.dashboard.todayPerformance", "\u4ECA\u65E5\u7ECF\u8425\u4E1A\u7EE9");
    });
    const trafficCardTitle = computed(() => {
      if (props.selectedRange === "7d") return t("admin.dashboard.traffic7d", "\u8FD1 7 \u5929\u8BBF\u5BA2\u4E0E\u8F6C\u5316");
      if (props.selectedRange === "30d") return t("admin.dashboard.traffic30d", "\u8FD1 30 \u5929\u8BBF\u5BA2\u4E0E\u8F6C\u5316");
      return t("admin.dashboard.todayTraffic", "\u4ECA\u65E5\u8BBF\u5BA2\u4E0E\u8F6C\u5316");
    });
    const ordersBadgeLabel = computed(() => {
      var _a, _b, _c, _d;
      const count = (_d = (_c = (_a = props.stats) == null ? void 0 : _a.todayPaidOrders) != null ? _c : (_b = props.stats) == null ? void 0 : _b.todayOrders) != null ? _d : 0;
      if (props.selectedRange === "7d") return `${count} \u7B14\u8BA2\u5355 (7\u5929)`;
      if (props.selectedRange === "30d") return `${count} \u7B14\u8BA2\u5355 (30\u5929)`;
      return `${count} \u7B14\u8BA2\u5355`;
    });
    const systemHealthAlertCount = computed(() => {
      const ai = props.actionItems;
      return ((ai == null ? void 0 : ai.failedEmails24h) || 0) + ((ai == null ? void 0 : ai.errorLogs24h) || 0) + ((ai == null ? void 0 : ai.paymentFailures24h) || 0);
    });
    const comparisonHint = computed(() => {
      if (props.selectedRange === "7d") return "\u73AF\u6BD4\u524D 7 \u5929";
      if (props.selectedRange === "30d") return "\u73AF\u6BD4\u524D 30 \u5929";
      return "\u73AF\u6BD4\u6628\u65E5\u540C\u65F6\u6BB5";
    });
    const buildComparisonBadge = (comp) => {
      if (!comp || typeof comp !== "object") return null;
      const current = Number(comp.current || 0);
      const previous = Number(comp.previous || 0);
      if (current === 0 && previous === 0) return null;
      const trend = comp.trend === "up" || comp.trend === "down" ? comp.trend : "flat";
      const text = comp.deltaPercent === null ? "\u65B0\u589E" : trend === "up" ? `+${comp.deltaPercent}%` : trend === "down" ? `${comp.deltaPercent}%` : "0%";
      const cls = trend === "up" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : trend === "down" ? "bg-rose-500/10 text-rose-600 dark:text-rose-400" : "bg-zinc-100 text-zinc-500 dark:bg-white/[0.06] dark:text-zinc-400";
      const icon = trend === "up" ? "ph:trend-up-bold" : trend === "down" ? "ph:trend-down-bold" : "ph:minus-bold";
      return { text, cls, icon };
    };
    const revenueBadge = computed(() => {
      var _a, _b;
      return buildComparisonBadge((_b = (_a = props.stats) == null ? void 0 : _a.comparisons) == null ? void 0 : _b.revenue);
    });
    const visitorsBadge = computed(() => {
      var _a, _b;
      return buildComparisonBadge((_b = (_a = props.stats) == null ? void 0 : _a.comparisons) == null ? void 0 : _b.visitors);
    });
    const newUsersBadge = computed(() => {
      var _a, _b;
      return buildComparisonBadge((_b = (_a = props.stats) == null ? void 0 : _a.comparisons) == null ? void 0 : _b.newUsers);
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_3$2;
      const _component_UIcon = _sfc_main$J;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/orders",
        class: "admin-surface-interactive rounded-2xl p-5 group flex flex-col justify-between cursor-pointer"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v;
          if (_push2) {
            _push2(`<div${_scopeId}><div class="flex items-center justify-between gap-2 mb-3"${_scopeId}><span class="text-xs font-medium text-zinc-500 dark:text-zinc-400"${_scopeId}>${ssrInterpolate(performanceCardTitle.value)}</span><div class="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-100/90 text-zinc-500 ring-1 ring-inset ring-zinc-950/[0.04] dark:bg-white/[0.04] dark:text-zinc-400 dark:ring-white/[0.06]"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:currency-dollar",
              class: "w-4 h-4"
            }, null, _parent2, _scopeId));
            _push2(`</div></div><div class="flex items-baseline justify-between gap-2 flex-wrap"${_scopeId}><div class="text-[26px] leading-tight font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight tabular-nums"${_scopeId}>${ssrInterpolate(unref(formatCurrencyTotals)((_a = __props.stats) == null ? void 0 : _a.todayRevenueByCurrency, (_b = __props.stats) == null ? void 0 : _b.currency))}</div>`);
            if (revenueBadge.value) {
              _push2(`<span class="${ssrRenderClass([revenueBadge.value.cls, "inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[11px] font-medium tabular-nums"])}"${ssrRenderAttr("title", comparisonHint.value)}${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: revenueBadge.value.icon,
                class: "w-3 h-3 shrink-0"
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>${ssrInterpolate(revenueBadge.value.text)}</span></span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="mt-3 flex items-center gap-x-3 gap-y-1 flex-wrap text-[11.5px] text-zinc-500 dark:text-zinc-400 tabular-nums"${_scopeId}><span${_scopeId}><strong class="font-medium text-zinc-800 dark:text-zinc-200"${_scopeId}>${ssrInterpolate(ordersBadgeLabel.value)}</strong></span><span class="text-zinc-300 dark:text-zinc-700"${_scopeId}>\xB7</span><span${_scopeId}> \u5BA2\u5355 <strong class="font-medium text-zinc-800 dark:text-zinc-200"${_scopeId}>${ssrInterpolate(unref(formatCurrencyAmount)(((_c = __props.stats) == null ? void 0 : _c.todayAov) || 0, (_d = __props.stats) == null ? void 0 : _d.currency))}</strong></span>`);
            if ((((_e = __props.stats) == null ? void 0 : _e.periodRefundCount) || 0) > 0) {
              _push2(`<span role="link" class="inline-flex items-center gap-1 rounded-md bg-rose-500/10 px-1.5 py-0.5 text-[11px] font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-500/15 transition-colors"${ssrRenderAttr("title", `\u9000\u6B3E\u603B\u989D: ${unref(formatCurrencyTotals)((_f = __props.stats) == null ? void 0 : _f.periodRefundedByCurrency, (_g = __props.stats) == null ? void 0 : _g.currency)}`)}${_scopeId}> \u9000\u6B3E ${ssrInterpolate((_h = __props.stats) == null ? void 0 : _h.periodRefundCount)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div><div class="mt-4 pt-3 border-t border-zinc-100 dark:border-white/[0.06] text-[11.5px] text-zinc-400 dark:text-zinc-500 flex justify-between items-center gap-2"${_scopeId}><span class="truncate tabular-nums"${_scopeId}>\u7D2F\u8BA1 ${ssrInterpolate(unref(formatCurrencyTotals)((_i = __props.stats) == null ? void 0 : _i.totalRevenueByCurrency, (_j = __props.stats) == null ? void 0 : _j.currency))}</span><span class="shrink-0 inline-flex items-center gap-1 font-medium text-zinc-600 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors tabular-nums"${_scopeId}><span${_scopeId}>${ssrInterpolate((((_k = __props.stats) == null ? void 0 : _k.totalOrders) || 0).toLocaleString())} \u7B14</span>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:arrow-right",
              class: "w-3 h-3 transition-transform group-hover:translate-x-0.5"
            }, null, _parent2, _scopeId));
            _push2(`</span></div>`);
          } else {
            return [
              createVNode("div", null, [
                createVNode("div", { class: "flex items-center justify-between gap-2 mb-3" }, [
                  createVNode("span", { class: "text-xs font-medium text-zinc-500 dark:text-zinc-400" }, toDisplayString(performanceCardTitle.value), 1),
                  createVNode("div", { class: "flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-100/90 text-zinc-500 ring-1 ring-inset ring-zinc-950/[0.04] dark:bg-white/[0.04] dark:text-zinc-400 dark:ring-white/[0.06]" }, [
                    createVNode(_component_UIcon, {
                      name: "ph:currency-dollar",
                      class: "w-4 h-4"
                    })
                  ])
                ]),
                createVNode("div", { class: "flex items-baseline justify-between gap-2 flex-wrap" }, [
                  createVNode("div", { class: "text-[26px] leading-tight font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight tabular-nums" }, toDisplayString(unref(formatCurrencyTotals)((_l = __props.stats) == null ? void 0 : _l.todayRevenueByCurrency, (_m = __props.stats) == null ? void 0 : _m.currency)), 1),
                  revenueBadge.value ? (openBlock(), createBlock("span", {
                    key: 0,
                    class: ["inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[11px] font-medium tabular-nums", revenueBadge.value.cls],
                    title: comparisonHint.value
                  }, [
                    createVNode(_component_UIcon, {
                      name: revenueBadge.value.icon,
                      class: "w-3 h-3 shrink-0"
                    }, null, 8, ["name"]),
                    createVNode("span", null, toDisplayString(revenueBadge.value.text), 1)
                  ], 10, ["title"])) : createCommentVNode("", true)
                ]),
                createVNode("div", { class: "mt-3 flex items-center gap-x-3 gap-y-1 flex-wrap text-[11.5px] text-zinc-500 dark:text-zinc-400 tabular-nums" }, [
                  createVNode("span", null, [
                    createVNode("strong", { class: "font-medium text-zinc-800 dark:text-zinc-200" }, toDisplayString(ordersBadgeLabel.value), 1)
                  ]),
                  createVNode("span", { class: "text-zinc-300 dark:text-zinc-700" }, "\xB7"),
                  createVNode("span", null, [
                    createTextVNode(" \u5BA2\u5355 "),
                    createVNode("strong", { class: "font-medium text-zinc-800 dark:text-zinc-200" }, toDisplayString(unref(formatCurrencyAmount)(((_n = __props.stats) == null ? void 0 : _n.todayAov) || 0, (_o = __props.stats) == null ? void 0 : _o.currency)), 1)
                  ]),
                  (((_p = __props.stats) == null ? void 0 : _p.periodRefundCount) || 0) > 0 ? (openBlock(), createBlock("span", {
                    key: 0,
                    role: "link",
                    class: "inline-flex items-center gap-1 rounded-md bg-rose-500/10 px-1.5 py-0.5 text-[11px] font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-500/15 transition-colors",
                    title: `\u9000\u6B3E\u603B\u989D: ${unref(formatCurrencyTotals)((_q = __props.stats) == null ? void 0 : _q.periodRefundedByCurrency, (_r = __props.stats) == null ? void 0 : _r.currency)}`,
                    onClick: withModifiers(($event) => unref(router).push("/admin/orders?tab=refunds"), ["stop", "prevent"])
                  }, " \u9000\u6B3E " + toDisplayString((_s = __props.stats) == null ? void 0 : _s.periodRefundCount), 9, ["title", "onClick"])) : createCommentVNode("", true)
                ])
              ]),
              createVNode("div", { class: "mt-4 pt-3 border-t border-zinc-100 dark:border-white/[0.06] text-[11.5px] text-zinc-400 dark:text-zinc-500 flex justify-between items-center gap-2" }, [
                createVNode("span", { class: "truncate tabular-nums" }, "\u7D2F\u8BA1 " + toDisplayString(unref(formatCurrencyTotals)((_t = __props.stats) == null ? void 0 : _t.totalRevenueByCurrency, (_u = __props.stats) == null ? void 0 : _u.currency)), 1),
                createVNode("span", { class: "shrink-0 inline-flex items-center gap-1 font-medium text-zinc-600 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors tabular-nums" }, [
                  createVNode("span", null, toDisplayString((((_v = __props.stats) == null ? void 0 : _v.totalOrders) || 0).toLocaleString()) + " \u7B14", 1),
                  createVNode(_component_UIcon, {
                    name: "ph:arrow-right",
                    class: "w-3 h-3 transition-transform group-hover:translate-x-0.5"
                  })
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: `/admin/stats/visitors?preset=${__props.selectedRange}`,
        class: "admin-surface-interactive rounded-2xl p-5 group flex flex-col justify-between cursor-pointer"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v;
          if (_push2) {
            _push2(`<div${_scopeId}><div class="flex items-center justify-between gap-2 mb-3"${_scopeId}><span class="text-xs font-medium text-zinc-500 dark:text-zinc-400"${_scopeId}>${ssrInterpolate(trafficCardTitle.value)}</span><div class="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-100/90 text-zinc-500 ring-1 ring-inset ring-zinc-950/[0.04] dark:bg-white/[0.04] dark:text-zinc-400 dark:ring-white/[0.06]"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:users-three",
              class: "w-4 h-4"
            }, null, _parent2, _scopeId));
            _push2(`</div></div><div class="flex items-baseline justify-between gap-2 flex-wrap"${_scopeId}><div class="text-[26px] leading-tight font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight flex items-baseline gap-1.5 tabular-nums"${_scopeId}>${ssrInterpolate((((_a = __props.stats) == null ? void 0 : _a.todayVisitors) || 0).toLocaleString())} <span class="text-xs font-normal text-zinc-400 dark:text-zinc-500"${_scopeId}>UV</span></div>`);
            if (visitorsBadge.value) {
              _push2(`<span class="${ssrRenderClass([visitorsBadge.value.cls, "inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[11px] font-medium tabular-nums"])}"${ssrRenderAttr("title", comparisonHint.value)}${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: visitorsBadge.value.icon,
                class: "w-3 h-3 shrink-0"
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>${ssrInterpolate(visitorsBadge.value.text)}</span></span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="mt-3 flex items-center gap-x-2.5 gap-y-1 flex-wrap text-[11.5px] text-zinc-500 dark:text-zinc-400 tabular-nums"${_scopeId}><span role="link" class="hover:text-zinc-950 dark:hover:text-white transition-colors"${_scopeId}> \u771F\u4EBA <strong class="font-medium text-zinc-800 dark:text-zinc-200"${_scopeId}>${ssrInterpolate(((_e = (_d = (_b = __props.stats) == null ? void 0 : _b.todayVerifiedVisitors) != null ? _d : (_c = __props.stats) == null ? void 0 : _c.todayVisitors) != null ? _e : 0).toLocaleString())}</strong></span><span class="text-zinc-300 dark:text-zinc-700"${_scopeId}>\xB7</span><span role="link" class="hover:text-zinc-950 dark:hover:text-white transition-colors"${_scopeId}><strong class="font-medium text-zinc-800 dark:text-zinc-200"${_scopeId}>${ssrInterpolate((((_f = __props.stats) == null ? void 0 : _f.todayIps) || 0).toLocaleString())}</strong> IP </span><span class="text-zinc-300 dark:text-zinc-700"${_scopeId}>\xB7</span><span role="link" class="hover:text-zinc-950 dark:hover:text-white transition-colors"${_scopeId}><strong class="font-medium text-zinc-800 dark:text-zinc-200"${_scopeId}>${ssrInterpolate((((_g = __props.stats) == null ? void 0 : _g.todayPageViews) || 0).toLocaleString())}</strong> PV </span>`);
            if (__props.isCommerceActive) {
              _push2(`<span class="inline-flex items-center rounded-md bg-indigo-500/10 px-1.5 py-0.5 text-[11px] font-medium text-indigo-600 dark:text-indigo-400"${_scopeId}>${ssrInterpolate((((_h = __props.stats) == null ? void 0 : _h.todayUnverifiedVisitors) || 0) > 0 ? `\u51C0\u8F6C\u5316 ${((_i = __props.stats) == null ? void 0 : _i.todayVerifiedConversionRate) || 0}%` : `\u8F6C\u5316 ${((_j = __props.stats) == null ? void 0 : _j.todayConversionRate) || 0}%`)}</span>`);
            } else {
              _push2(`<span class="text-zinc-500 dark:text-zinc-400"${_scopeId}> \xB7 \u5916\u94FE <strong class="font-medium text-zinc-800 dark:text-zinc-200"${_scopeId}>${ssrInterpolate((((_k = __props.stats) == null ? void 0 : _k.periodExternalVisitors) || 0).toLocaleString())}</strong></span>`);
            }
            _push2(`</div></div><div class="mt-4 pt-3 border-t border-zinc-100 dark:border-white/[0.06] text-[11.5px] flex items-center justify-between gap-2"${_scopeId}><span class="inline-flex items-center gap-1 font-medium text-zinc-600 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors"${_scopeId}><span${_scopeId}>${ssrInterpolate(_ctx.$t("admin.stats.uniqueVisitors", "\u8BBF\u5BA2\u660E\u7EC6"))}</span>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:arrow-right",
              class: "w-3 h-3 transition-transform group-hover:translate-x-0.5"
            }, null, _parent2, _scopeId));
            _push2(`</span><span role="link" class="text-zinc-400 hover:text-zinc-800 dark:text-zinc-500 dark:hover:text-zinc-200 transition-colors"${_scopeId}>${ssrInterpolate(_ctx.$t("admin.dashboard.viewTrafficStats", "\u7EDF\u8BA1\u6982\u89C8"))}</span></div>`);
          } else {
            return [
              createVNode("div", null, [
                createVNode("div", { class: "flex items-center justify-between gap-2 mb-3" }, [
                  createVNode("span", { class: "text-xs font-medium text-zinc-500 dark:text-zinc-400" }, toDisplayString(trafficCardTitle.value), 1),
                  createVNode("div", { class: "flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-100/90 text-zinc-500 ring-1 ring-inset ring-zinc-950/[0.04] dark:bg-white/[0.04] dark:text-zinc-400 dark:ring-white/[0.06]" }, [
                    createVNode(_component_UIcon, {
                      name: "ph:users-three",
                      class: "w-4 h-4"
                    })
                  ])
                ]),
                createVNode("div", { class: "flex items-baseline justify-between gap-2 flex-wrap" }, [
                  createVNode("div", { class: "text-[26px] leading-tight font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight flex items-baseline gap-1.5 tabular-nums" }, [
                    createTextVNode(toDisplayString((((_l = __props.stats) == null ? void 0 : _l.todayVisitors) || 0).toLocaleString()) + " ", 1),
                    createVNode("span", { class: "text-xs font-normal text-zinc-400 dark:text-zinc-500" }, "UV")
                  ]),
                  visitorsBadge.value ? (openBlock(), createBlock("span", {
                    key: 0,
                    class: ["inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[11px] font-medium tabular-nums", visitorsBadge.value.cls],
                    title: comparisonHint.value
                  }, [
                    createVNode(_component_UIcon, {
                      name: visitorsBadge.value.icon,
                      class: "w-3 h-3 shrink-0"
                    }, null, 8, ["name"]),
                    createVNode("span", null, toDisplayString(visitorsBadge.value.text), 1)
                  ], 10, ["title"])) : createCommentVNode("", true)
                ]),
                createVNode("div", { class: "mt-3 flex items-center gap-x-2.5 gap-y-1 flex-wrap text-[11.5px] text-zinc-500 dark:text-zinc-400 tabular-nums" }, [
                  createVNode("span", {
                    role: "link",
                    class: "hover:text-zinc-950 dark:hover:text-white transition-colors",
                    onClick: withModifiers(($event) => unref(router).push(`/admin/stats/visitors?preset=${__props.selectedRange}&quality=verified`), ["stop", "prevent"])
                  }, [
                    createTextVNode(" \u771F\u4EBA "),
                    createVNode("strong", { class: "font-medium text-zinc-800 dark:text-zinc-200" }, toDisplayString(((_p = (_o = (_m = __props.stats) == null ? void 0 : _m.todayVerifiedVisitors) != null ? _o : (_n = __props.stats) == null ? void 0 : _n.todayVisitors) != null ? _p : 0).toLocaleString()), 1)
                  ], 8, ["onClick"]),
                  createVNode("span", { class: "text-zinc-300 dark:text-zinc-700" }, "\xB7"),
                  createVNode("span", {
                    role: "link",
                    class: "hover:text-zinc-950 dark:hover:text-white transition-colors",
                    onClick: withModifiers(($event) => unref(router).push(`/admin/stats/visitors?preset=${__props.selectedRange}&tab=ips`), ["stop", "prevent"])
                  }, [
                    createVNode("strong", { class: "font-medium text-zinc-800 dark:text-zinc-200" }, toDisplayString((((_q = __props.stats) == null ? void 0 : _q.todayIps) || 0).toLocaleString()), 1),
                    createTextVNode(" IP ")
                  ], 8, ["onClick"]),
                  createVNode("span", { class: "text-zinc-300 dark:text-zinc-700" }, "\xB7"),
                  createVNode("span", {
                    role: "link",
                    class: "hover:text-zinc-950 dark:hover:text-white transition-colors",
                    onClick: withModifiers(($event) => unref(router).push(`/admin/stats/visitors?preset=${__props.selectedRange}&tab=pageVisits`), ["stop", "prevent"])
                  }, [
                    createVNode("strong", { class: "font-medium text-zinc-800 dark:text-zinc-200" }, toDisplayString((((_r = __props.stats) == null ? void 0 : _r.todayPageViews) || 0).toLocaleString()), 1),
                    createTextVNode(" PV ")
                  ], 8, ["onClick"]),
                  __props.isCommerceActive ? (openBlock(), createBlock("span", {
                    key: 0,
                    class: "inline-flex items-center rounded-md bg-indigo-500/10 px-1.5 py-0.5 text-[11px] font-medium text-indigo-600 dark:text-indigo-400"
                  }, toDisplayString((((_s = __props.stats) == null ? void 0 : _s.todayUnverifiedVisitors) || 0) > 0 ? `\u51C0\u8F6C\u5316 ${((_t = __props.stats) == null ? void 0 : _t.todayVerifiedConversionRate) || 0}%` : `\u8F6C\u5316 ${((_u = __props.stats) == null ? void 0 : _u.todayConversionRate) || 0}%`), 1)) : (openBlock(), createBlock("span", {
                    key: 1,
                    class: "text-zinc-500 dark:text-zinc-400"
                  }, [
                    createTextVNode(" \xB7 \u5916\u94FE "),
                    createVNode("strong", { class: "font-medium text-zinc-800 dark:text-zinc-200" }, toDisplayString((((_v = __props.stats) == null ? void 0 : _v.periodExternalVisitors) || 0).toLocaleString()), 1)
                  ]))
                ])
              ]),
              createVNode("div", { class: "mt-4 pt-3 border-t border-zinc-100 dark:border-white/[0.06] text-[11.5px] flex items-center justify-between gap-2" }, [
                createVNode("span", { class: "inline-flex items-center gap-1 font-medium text-zinc-600 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors" }, [
                  createVNode("span", null, toDisplayString(_ctx.$t("admin.stats.uniqueVisitors", "\u8BBF\u5BA2\u660E\u7EC6")), 1),
                  createVNode(_component_UIcon, {
                    name: "ph:arrow-right",
                    class: "w-3 h-3 transition-transform group-hover:translate-x-0.5"
                  })
                ]),
                createVNode("span", {
                  role: "link",
                  class: "text-zinc-400 hover:text-zinc-800 dark:text-zinc-500 dark:hover:text-zinc-200 transition-colors",
                  onClick: withModifiers(($event) => unref(router).push(`/admin/stats?preset=${__props.selectedRange}`), ["stop", "prevent"])
                }, toDisplayString(_ctx.$t("admin.dashboard.viewTrafficStats", "\u7EDF\u8BA1\u6982\u89C8")), 9, ["onClick"])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/customers",
        class: "admin-surface-interactive rounded-2xl p-5 group flex flex-col justify-between cursor-pointer"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p;
          if (_push2) {
            _push2(`<div${_scopeId}><div class="flex items-center justify-between gap-2 mb-3"${_scopeId}><span class="text-xs font-medium text-zinc-500 dark:text-zinc-400"${_scopeId}>${ssrInterpolate(_ctx.$t("admin.dashboard.customerScale", "\u7528\u6237\u589E\u957F\u4E0E\u8D44\u4EA7\u89C4\u6A21"))}</span><div class="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-100/90 text-zinc-500 ring-1 ring-inset ring-zinc-950/[0.04] dark:bg-white/[0.04] dark:text-zinc-400 dark:ring-white/[0.06]"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:users",
              class: "w-4 h-4"
            }, null, _parent2, _scopeId));
            _push2(`</div></div><div class="flex items-baseline justify-between gap-2 flex-wrap"${_scopeId}><div class="flex items-baseline gap-2"${_scopeId}><div class="text-[26px] leading-tight font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight tabular-nums"${_scopeId}>${ssrInterpolate((((_a = __props.stats) == null ? void 0 : _a.totalUsers) || 0).toLocaleString())}</div><span class="${ssrRenderClass([(((_b = __props.stats) == null ? void 0 : _b.periodNewUsers) || 0) > 0 ? "text-emerald-600 dark:text-emerald-400" : "text-zinc-400 dark:text-zinc-500", "text-xs font-medium tabular-nums"])}"${_scopeId}> +${ssrInterpolate((((_c = __props.stats) == null ? void 0 : _c.periodNewUsers) || 0).toLocaleString())}</span></div>`);
            if (newUsersBadge.value) {
              _push2(`<span class="${ssrRenderClass([newUsersBadge.value.cls, "inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[11px] font-medium tabular-nums"])}"${ssrRenderAttr("title", comparisonHint.value)}${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: newUsersBadge.value.icon,
                class: "w-3 h-3 shrink-0"
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>${ssrInterpolate(newUsersBadge.value.text)}</span></span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="mt-3 flex items-center gap-x-2.5 gap-y-1 flex-wrap text-[11.5px] text-zinc-500 dark:text-zinc-400 tabular-nums"${_scopeId}><span${_scopeId}> \u6D3B\u8DC3\u767B\u5F55 <strong class="font-medium text-zinc-800 dark:text-zinc-200"${_scopeId}>${ssrInterpolate((((_d = __props.stats) == null ? void 0 : _d.periodLoginVisitors) || 0).toLocaleString())}</strong></span><span class="text-zinc-300 dark:text-zinc-700"${_scopeId}>\xB7</span>`);
            if ((((_e = __props.stats) == null ? void 0 : _e.activeSubscriptions) || 0) > 0) {
              _push2(`<span role="link" class="hover:text-zinc-950 dark:hover:text-white transition-colors"${_scopeId}> \u751F\u6548\u8BA2\u9605 <strong class="font-medium text-emerald-600 dark:text-emerald-400"${_scopeId}>${ssrInterpolate(((_f = __props.stats) == null ? void 0 : _f.activeSubscriptions) || 0)}</strong></span>`);
            } else {
              _push2(`<span role="link" class="hover:text-zinc-950 dark:hover:text-white transition-colors"${_scopeId}> \u90AE\u4EF6\u8BA2\u9605 <strong class="font-medium text-zinc-800 dark:text-zinc-200"${_scopeId}>${ssrInterpolate((((_g = __props.stats) == null ? void 0 : _g.activeNewsletterSubscribers) || 0).toLocaleString())}</strong></span>`);
            }
            _push2(`</div></div><div class="mt-4 pt-3 border-t border-zinc-100 dark:border-white/[0.06] text-[11.5px] flex justify-between items-center gap-2"${_scopeId}><span class="inline-flex items-center gap-1 font-medium text-zinc-600 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors"${_scopeId}><span${_scopeId}>${ssrInterpolate(_ctx.$t("admin.nav.customers", "\u5BA2\u6237\u5217\u8868"))}</span>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:arrow-right",
              class: "w-3 h-3 transition-transform group-hover:translate-x-0.5"
            }, null, _parent2, _scopeId));
            _push2(`</span><span role="link" class="text-zinc-400 hover:text-zinc-800 dark:text-zinc-500 dark:hover:text-zinc-200 transition-colors tabular-nums"${_scopeId}> \u63A8\u5E7F ${ssrInterpolate((((_h = __props.stats) == null ? void 0 : _h.totalPromoInvites) || 0).toLocaleString())} \u4EBA </span></div>`);
          } else {
            return [
              createVNode("div", null, [
                createVNode("div", { class: "flex items-center justify-between gap-2 mb-3" }, [
                  createVNode("span", { class: "text-xs font-medium text-zinc-500 dark:text-zinc-400" }, toDisplayString(_ctx.$t("admin.dashboard.customerScale", "\u7528\u6237\u589E\u957F\u4E0E\u8D44\u4EA7\u89C4\u6A21")), 1),
                  createVNode("div", { class: "flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-100/90 text-zinc-500 ring-1 ring-inset ring-zinc-950/[0.04] dark:bg-white/[0.04] dark:text-zinc-400 dark:ring-white/[0.06]" }, [
                    createVNode(_component_UIcon, {
                      name: "ph:users",
                      class: "w-4 h-4"
                    })
                  ])
                ]),
                createVNode("div", { class: "flex items-baseline justify-between gap-2 flex-wrap" }, [
                  createVNode("div", { class: "flex items-baseline gap-2" }, [
                    createVNode("div", { class: "text-[26px] leading-tight font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight tabular-nums" }, toDisplayString((((_i = __props.stats) == null ? void 0 : _i.totalUsers) || 0).toLocaleString()), 1),
                    createVNode("span", {
                      class: ["text-xs font-medium tabular-nums", (((_j = __props.stats) == null ? void 0 : _j.periodNewUsers) || 0) > 0 ? "text-emerald-600 dark:text-emerald-400" : "text-zinc-400 dark:text-zinc-500"]
                    }, " +" + toDisplayString((((_k = __props.stats) == null ? void 0 : _k.periodNewUsers) || 0).toLocaleString()), 3)
                  ]),
                  newUsersBadge.value ? (openBlock(), createBlock("span", {
                    key: 0,
                    class: ["inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[11px] font-medium tabular-nums", newUsersBadge.value.cls],
                    title: comparisonHint.value
                  }, [
                    createVNode(_component_UIcon, {
                      name: newUsersBadge.value.icon,
                      class: "w-3 h-3 shrink-0"
                    }, null, 8, ["name"]),
                    createVNode("span", null, toDisplayString(newUsersBadge.value.text), 1)
                  ], 10, ["title"])) : createCommentVNode("", true)
                ]),
                createVNode("div", { class: "mt-3 flex items-center gap-x-2.5 gap-y-1 flex-wrap text-[11.5px] text-zinc-500 dark:text-zinc-400 tabular-nums" }, [
                  createVNode("span", null, [
                    createTextVNode(" \u6D3B\u8DC3\u767B\u5F55 "),
                    createVNode("strong", { class: "font-medium text-zinc-800 dark:text-zinc-200" }, toDisplayString((((_l = __props.stats) == null ? void 0 : _l.periodLoginVisitors) || 0).toLocaleString()), 1)
                  ]),
                  createVNode("span", { class: "text-zinc-300 dark:text-zinc-700" }, "\xB7"),
                  (((_m = __props.stats) == null ? void 0 : _m.activeSubscriptions) || 0) > 0 ? (openBlock(), createBlock("span", {
                    key: 0,
                    role: "link",
                    class: "hover:text-zinc-950 dark:hover:text-white transition-colors",
                    onClick: withModifiers(($event) => unref(router).push("/admin/products?tab=subscriptions"), ["stop", "prevent"])
                  }, [
                    createTextVNode(" \u751F\u6548\u8BA2\u9605 "),
                    createVNode("strong", { class: "font-medium text-emerald-600 dark:text-emerald-400" }, toDisplayString(((_n = __props.stats) == null ? void 0 : _n.activeSubscriptions) || 0), 1)
                  ], 8, ["onClick"])) : (openBlock(), createBlock("span", {
                    key: 1,
                    role: "link",
                    class: "hover:text-zinc-950 dark:hover:text-white transition-colors",
                    onClick: withModifiers(($event) => unref(router).push("/admin/newsletter"), ["stop", "prevent"])
                  }, [
                    createTextVNode(" \u90AE\u4EF6\u8BA2\u9605 "),
                    createVNode("strong", { class: "font-medium text-zinc-800 dark:text-zinc-200" }, toDisplayString((((_o = __props.stats) == null ? void 0 : _o.activeNewsletterSubscribers) || 0).toLocaleString()), 1)
                  ], 8, ["onClick"]))
                ])
              ]),
              createVNode("div", { class: "mt-4 pt-3 border-t border-zinc-100 dark:border-white/[0.06] text-[11.5px] flex justify-between items-center gap-2" }, [
                createVNode("span", { class: "inline-flex items-center gap-1 font-medium text-zinc-600 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors" }, [
                  createVNode("span", null, toDisplayString(_ctx.$t("admin.nav.customers", "\u5BA2\u6237\u5217\u8868")), 1),
                  createVNode(_component_UIcon, {
                    name: "ph:arrow-right",
                    class: "w-3 h-3 transition-transform group-hover:translate-x-0.5"
                  })
                ]),
                createVNode("span", {
                  role: "link",
                  class: "text-zinc-400 hover:text-zinc-800 dark:text-zinc-500 dark:hover:text-zinc-200 transition-colors tabular-nums",
                  onClick: withModifiers(($event) => unref(router).push("/admin/promo"), ["stop", "prevent"])
                }, " \u63A8\u5E7F " + toDisplayString((((_p = __props.stats) == null ? void 0 : _p.totalPromoInvites) || 0).toLocaleString()) + " \u4EBA ", 9, ["onClick"])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/products",
        class: "admin-surface-interactive rounded-2xl p-5 group flex flex-col justify-between cursor-pointer"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b, _c, _d, _e, _f;
          if (_push2) {
            _push2(`<div${_scopeId}><div class="flex items-center justify-between gap-2 mb-3"${_scopeId}><span class="text-xs font-medium text-zinc-500 dark:text-zinc-400"${_scopeId}>${ssrInterpolate(_ctx.$t("admin.dashboard.productHealth", "\u5728\u552E\u5546\u54C1\u4E0E\u7CFB\u7EDF\u5065\u5EB7"))}</span><div class="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-100/90 text-zinc-500 ring-1 ring-inset ring-zinc-950/[0.04] dark:bg-white/[0.04] dark:text-zinc-400 dark:ring-white/[0.06]"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:package",
              class: "w-4 h-4"
            }, null, _parent2, _scopeId));
            _push2(`</div></div><div class="flex items-baseline justify-between gap-2 flex-wrap"${_scopeId}><div class="text-[26px] leading-tight font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight flex items-baseline gap-1.5 tabular-nums"${_scopeId}>${ssrInterpolate(((_a = __props.stats) == null ? void 0 : _a.activeProducts) || 0)} <span class="text-xs font-normal text-zinc-400 dark:text-zinc-500"${_scopeId}>\u6B3E\u5728\u552E</span></div><span class="${ssrRenderClass([systemHealthAlertCount.value > 0 ? "bg-rose-500/10 text-rose-600 dark:text-rose-400" : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400", "inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[11px] font-medium"])}"${_scopeId}><span class="${ssrRenderClass([systemHealthAlertCount.value > 0 ? "bg-rose-500" : "bg-emerald-500", "h-1.5 w-1.5 rounded-full"])}"${_scopeId}></span><span${_scopeId}>${ssrInterpolate(systemHealthAlertCount.value > 0 ? `${systemHealthAlertCount.value} \u9879\u5F02\u5E38` : "\u8FD0\u884C\u6B63\u5E38")}</span></span></div><div class="mt-3 flex items-center gap-x-2.5 gap-y-1 flex-wrap text-[11.5px] text-zinc-500 dark:text-zinc-400 tabular-nums"${_scopeId}><span role="link" class="${ssrRenderClass([((_b = __props.actionItems) == null ? void 0 : _b.lowStockCards) ? "text-amber-600 dark:text-amber-400 font-medium hover:underline" : "hover:text-zinc-900 dark:hover:text-zinc-200", "transition-colors"])}"${_scopeId}>${ssrInterpolate(((_c = __props.actionItems) == null ? void 0 : _c.lowStockCards) ? `${__props.actionItems.lowStockCards} \u6B3E\u5361\u5BC6\u4F4E\u5E93\u5B58` : "\u5361\u5BC6\u5E93\u5B58\u5145\u8DB3")}</span><span class="text-zinc-300 dark:text-zinc-700"${_scopeId}>\xB7</span><span role="link" class="${ssrRenderClass([systemHealthAlertCount.value > 0 ? "text-rose-600 dark:text-rose-400 font-medium hover:underline" : "hover:text-zinc-900 dark:hover:text-zinc-200", "transition-colors"])}"${_scopeId}>${ssrInterpolate(systemHealthAlertCount.value > 0 ? `24h \u544A\u8B66 ${systemHealthAlertCount.value}` : "24h \u96F6\u5F02\u5E38")}</span></div></div><div class="mt-4 pt-3 border-t border-zinc-100 dark:border-white/[0.06] text-[11.5px] flex justify-between items-center gap-2"${_scopeId}><span class="inline-flex items-center gap-1 font-medium text-zinc-600 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors"${_scopeId}><span${_scopeId}>${ssrInterpolate(_ctx.$t("admin.nav.products", "\u5546\u54C1\u5217\u8868"))}</span>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:arrow-right",
              class: "w-3 h-3 transition-transform group-hover:translate-x-0.5"
            }, null, _parent2, _scopeId));
            _push2(`</span><span role="link" class="text-zinc-400 hover:text-zinc-800 dark:text-zinc-500 dark:hover:text-zinc-200 transition-colors"${_scopeId}> \u7CFB\u7EDF\u65E5\u5FD7 </span></div>`);
          } else {
            return [
              createVNode("div", null, [
                createVNode("div", { class: "flex items-center justify-between gap-2 mb-3" }, [
                  createVNode("span", { class: "text-xs font-medium text-zinc-500 dark:text-zinc-400" }, toDisplayString(_ctx.$t("admin.dashboard.productHealth", "\u5728\u552E\u5546\u54C1\u4E0E\u7CFB\u7EDF\u5065\u5EB7")), 1),
                  createVNode("div", { class: "flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-100/90 text-zinc-500 ring-1 ring-inset ring-zinc-950/[0.04] dark:bg-white/[0.04] dark:text-zinc-400 dark:ring-white/[0.06]" }, [
                    createVNode(_component_UIcon, {
                      name: "ph:package",
                      class: "w-4 h-4"
                    })
                  ])
                ]),
                createVNode("div", { class: "flex items-baseline justify-between gap-2 flex-wrap" }, [
                  createVNode("div", { class: "text-[26px] leading-tight font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight flex items-baseline gap-1.5 tabular-nums" }, [
                    createTextVNode(toDisplayString(((_d = __props.stats) == null ? void 0 : _d.activeProducts) || 0) + " ", 1),
                    createVNode("span", { class: "text-xs font-normal text-zinc-400 dark:text-zinc-500" }, "\u6B3E\u5728\u552E")
                  ]),
                  createVNode("span", {
                    class: ["inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[11px] font-medium", systemHealthAlertCount.value > 0 ? "bg-rose-500/10 text-rose-600 dark:text-rose-400" : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"]
                  }, [
                    createVNode("span", {
                      class: ["h-1.5 w-1.5 rounded-full", systemHealthAlertCount.value > 0 ? "bg-rose-500" : "bg-emerald-500"]
                    }, null, 2),
                    createVNode("span", null, toDisplayString(systemHealthAlertCount.value > 0 ? `${systemHealthAlertCount.value} \u9879\u5F02\u5E38` : "\u8FD0\u884C\u6B63\u5E38"), 1)
                  ], 2)
                ]),
                createVNode("div", { class: "mt-3 flex items-center gap-x-2.5 gap-y-1 flex-wrap text-[11.5px] text-zinc-500 dark:text-zinc-400 tabular-nums" }, [
                  createVNode("span", {
                    role: "link",
                    class: ["transition-colors", ((_e = __props.actionItems) == null ? void 0 : _e.lowStockCards) ? "text-amber-600 dark:text-amber-400 font-medium hover:underline" : "hover:text-zinc-900 dark:hover:text-zinc-200"],
                    onClick: withModifiers(($event) => unref(router).push("/admin/products?tab=cards"), ["stop", "prevent"])
                  }, toDisplayString(((_f = __props.actionItems) == null ? void 0 : _f.lowStockCards) ? `${__props.actionItems.lowStockCards} \u6B3E\u5361\u5BC6\u4F4E\u5E93\u5B58` : "\u5361\u5BC6\u5E93\u5B58\u5145\u8DB3"), 11, ["onClick"]),
                  createVNode("span", { class: "text-zinc-300 dark:text-zinc-700" }, "\xB7"),
                  createVNode("span", {
                    role: "link",
                    class: ["transition-colors", systemHealthAlertCount.value > 0 ? "text-rose-600 dark:text-rose-400 font-medium hover:underline" : "hover:text-zinc-900 dark:hover:text-zinc-200"],
                    onClick: withModifiers(($event) => unref(router).push("/admin/logs"), ["stop", "prevent"])
                  }, toDisplayString(systemHealthAlertCount.value > 0 ? `24h \u544A\u8B66 ${systemHealthAlertCount.value}` : "24h \u96F6\u5F02\u5E38"), 11, ["onClick"])
                ])
              ]),
              createVNode("div", { class: "mt-4 pt-3 border-t border-zinc-100 dark:border-white/[0.06] text-[11.5px] flex justify-between items-center gap-2" }, [
                createVNode("span", { class: "inline-flex items-center gap-1 font-medium text-zinc-600 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors" }, [
                  createVNode("span", null, toDisplayString(_ctx.$t("admin.nav.products", "\u5546\u54C1\u5217\u8868")), 1),
                  createVNode(_component_UIcon, {
                    name: "ph:arrow-right",
                    class: "w-3 h-3 transition-transform group-hover:translate-x-0.5"
                  })
                ]),
                createVNode("span", {
                  role: "link",
                  class: "text-zinc-400 hover:text-zinc-800 dark:text-zinc-500 dark:hover:text-zinc-200 transition-colors",
                  onClick: withModifiers(($event) => unref(router).push("/admin/logs"), ["stop", "prevent"])
                }, " \u7CFB\u7EDF\u65E5\u5FD7 ", 8, ["onClick"])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/dashboard/KpiCardsGrid.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const DashboardKpiCardsGrid = Object.assign(_sfc_main$4, { __name: "AdminDashboardKpiCardsGrid" });
const DASHBOARD_RANGE_OPTIONS = [
  { label: "\u4ECA\u65E5 24h", value: "today" },
  { label: "\u8FD1 7 \u5929", value: "7d" },
  { label: "\u8FD1 30 \u5929", value: "30d" }
];
const CHART_TOP = 8;
const CHART_HEIGHT = 38;
const buildSmoothLinePath = (points) => {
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
const buildDashboardSvgData = (chart, mode) => {
  var _a;
  if (!((_a = chart == null ? void 0 : chart.labels) == null ? void 0 : _a.length)) return null;
  const primarySeries = mode === "traffic" ? chart.visitors || [] : chart.revenue || [];
  const secondarySeries = mode === "traffic" ? chart.pageViews || [] : chart.orders || [];
  if (!primarySeries.length) return null;
  const rawMaxPrimary = Math.max(...primarySeries, 0);
  const rawMaxSecondary = Math.max(...secondarySeries, 0);
  const maxPrimary = Math.max(rawMaxPrimary, 5);
  const maxSecondary = Math.max(rawMaxSecondary, 5);
  const len = primarySeries.length;
  const points = primarySeries.map((val, i) => ({
    x: i / (len - 1) * 100,
    y: CHART_TOP + CHART_HEIGHT - val / maxPrimary * CHART_HEIGHT
  }));
  const secondaryPoints = secondarySeries.map((val, i) => ({
    x: i / (len - 1) * 100,
    y: CHART_TOP + CHART_HEIGHT - val / maxSecondary * CHART_HEIGHT
  }));
  const linePath = buildSmoothLinePath(points);
  const secondaryLinePath = secondaryPoints.length ? buildSmoothLinePath(secondaryPoints) : "";
  const areaPath = `${linePath} L 100 50 L 0 50 Z`;
  return { points, linePath, secondaryLinePath, areaPath, maxPrimary: rawMaxPrimary, maxSecondary: rawMaxSecondary };
};
const shouldShowDashboardXLabel = (index, total) => {
  if (total <= 12) return true;
  if (total <= 24) return index % 3 === 0 || index === total - 1;
  return index % 5 === 0 || index === total - 1;
};
const getDashboardSourceTypeLabel = (type) => {
  const labels = {
    direct: "\u76F4\u8FBE",
    search: "\u641C\u7D22",
    ai: "AI",
    social: "\u793E\u4EA4",
    referral: "\u5916\u94FE",
    campaign: "\u6D3B\u52A8",
    affiliate: "\u5206\u9500"
  };
  return labels[type || "direct"] || type || "\u76F4\u8FBE";
};
const getDashboardDeviceLabel = (device) => {
  if (device === "mobile") return "\u624B\u673A";
  if (device === "tablet") return "\u5E73\u677F";
  return "\u684C\u9762";
};
const sourceMetaMap = {
  direct: { name: "\u76F4\u63A5\u8BBF\u95EE (Direct)", icon: "ph:compass", iconClass: "text-zinc-500", barClass: "bg-zinc-600 dark:bg-zinc-400" },
  search: { name: "\u641C\u7D22\u5F15\u64CE (SEO)", icon: "ph:magnifying-glass", iconClass: "text-indigo-500", barClass: "bg-indigo-500 dark:bg-indigo-400" },
  ai: { name: "AI \u641C\u7D22/\u52A9\u624B", icon: "ph:sparkle", iconClass: "text-indigo-500", barClass: "bg-indigo-400 dark:bg-indigo-300" },
  social: { name: "\u793E\u4EA4\u5A92\u4F53 (Social)", icon: "ph:share-network", iconClass: "text-zinc-500", barClass: "bg-slate-500 dark:bg-slate-400" },
  referral: { name: "\u5916\u94FE\u5F15\u6D41 (Referral)", icon: "ph:link", iconClass: "text-zinc-500", barClass: "bg-sky-500 dark:bg-sky-400" },
  campaign: { name: "\u63A8\u5E7F\u6D3B\u52A8 (UTM)", icon: "ph:megaphone-simple", iconClass: "text-amber-500", barClass: "bg-amber-500 dark:bg-amber-400" },
  affiliate: { name: "\u63A8\u5E7F\u5206\u9500 (Promo)", icon: "ph:users-four", iconClass: "text-emerald-500", barClass: "bg-emerald-500 dark:bg-emerald-400" }
};
const buildDashboardTrafficSources = (trafficInsights) => {
  const raw = (trafficInsights == null ? void 0 : trafficInsights.sources) || [];
  const fallback = ["direct", "search", "ai", "social", "referral"];
  const list = raw.length ? raw.slice(0, 5) : fallback.map((type) => ({ type, count: 0, percentage: 0 }));
  return list.map((item) => {
    const meta = sourceMetaMap[item.type] || {
      name: item.type,
      icon: "ph:globe-bold",
      iconClass: "text-gray-500",
      barClass: "bg-gray-500"
    };
    return {
      ...item,
      ...meta
    };
  });
};
const buildDashboardDevices = (trafficInsights) => {
  const raw = (trafficInsights == null ? void 0 : trafficInsights.devices) || [];
  return raw.slice(0, 2).map((d) => ({
    ...d,
    label: getDashboardDeviceLabel(d.deviceType),
    icon: d.deviceType === "mobile" ? "ph:device-mobile-bold" : "ph:desktop-bold"
  }));
};
const buildDashboardProductMix = (categoryMix) => {
  const mix = categoryMix || [];
  const totalAmount = mix.reduce((sum, item) => sum + (item.amount || 0), 0) || 1;
  const metaMap = {
    standard: { name: "\u5B9E\u7269/\u6570\u5B57\u5546\u54C1", icon: "ph:package", iconClass: "text-zinc-500", barClass: "bg-zinc-700 dark:bg-zinc-300" },
    key: { name: "\u5361\u5BC6\u5E93\u5B58", icon: "ph:barcode", iconClass: "text-indigo-500", barClass: "bg-indigo-500 dark:bg-indigo-400" },
    subscription: { name: "\u8BA2\u9605\u670D\u52A1", icon: "ph:calendar-check", iconClass: "text-emerald-500", barClass: "bg-emerald-500 dark:bg-emerald-400" },
    topup: { name: "\u94B1\u5305\u5145\u503C", icon: "ph:wallet", iconClass: "text-amber-500", barClass: "bg-amber-500 dark:bg-amber-400" }
  };
  return mix.map((item) => {
    const meta = metaMap[item.type] || metaMap.standard;
    const percentage = Math.min(100, Math.round((item.amount || 0) / totalAmount * 100));
    return {
      ...item,
      ...meta,
      percentage
    };
  });
};
const buildDashboardActionCards = (actionItems, pendingTicketsTitle = "\u5F85\u56DE\u590D\u5BA2\u670D\u5DE5\u5355") => {
  const ai = actionItems || {};
  const cards = [
    {
      key: "tickets",
      title: pendingTicketsTitle,
      desc: "\u4E70\u5BB6\u54A8\u8BE2\u4E0E\u552E\u540E\u6C42\u52A9",
      count: ai.pendingTickets || 0,
      to: (ai.pendingTickets || 0) > 0 ? "/admin/tickets?status=open,in_progress" : "/admin/tickets",
      icon: "ph:ticket",
      iconBgClass: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
      activeClass: "border-indigo-500/30 bg-indigo-500/[0.04] hover:border-indigo-500/50",
      countActiveClass: "text-indigo-600 dark:text-indigo-400"
    },
    {
      key: "comments",
      title: "\u5F85\u5BA1\u6838\u7528\u6237\u8BC4\u8BBA",
      desc: "\u535A\u5BA2\u4E0E\u9875\u9762\u65B0\u589E\u5F85\u5BA1\u8BC4\u8BBA",
      count: ai.pendingComments || 0,
      to: "/admin/comments",
      icon: "ph:chat-circle-dots",
      iconBgClass: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
      activeClass: "border-indigo-500/30 bg-indigo-500/[0.04] hover:border-indigo-500/50",
      countActiveClass: "text-indigo-600 dark:text-indigo-400"
    },
    {
      key: "emails",
      title: "24h \u90AE\u4EF6\u53D1\u9001\u5931\u8D25",
      desc: "\u9A8C\u8BC1\u7801\u6216\u901A\u77E5\u6295\u9012\u5F02\u5E38",
      count: ai.failedEmails24h || 0,
      to: "/admin/settings",
      icon: "ph:envelope-simple",
      iconBgClass: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
      activeClass: "border-rose-500/30 bg-rose-500/[0.04] hover:border-rose-500/50",
      countActiveClass: "text-rose-600 dark:text-rose-400"
    },
    {
      key: "logs",
      title: "24h \u7CFB\u7EDF\u5F02\u5E38\u65E5\u5FD7",
      desc: "\u670D\u52A1\u7AEF error \u7EA7\u522B\u544A\u8B66",
      count: ai.errorLogs24h || 0,
      to: "/admin/logs",
      icon: "ph:bug-beetle",
      iconBgClass: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
      activeClass: "border-rose-500/30 bg-rose-500/[0.04] hover:border-rose-500/50",
      countActiveClass: "text-rose-600 dark:text-rose-400"
    },
    {
      key: "fulfillments",
      title: "\u5F85\u5C65\u7EA6\u53D1\u8D27\u8BA2\u5355",
      desc: "\u5DF2\u4ED8\u6B3E\u5F85\u4EBA\u5DE5\u5904\u7406\u8BA2\u5355",
      count: ai.pendingFulfillments || 0,
      to: "/admin/orders",
      icon: "ph:truck",
      iconBgClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      activeClass: "border-amber-500/30 bg-amber-500/[0.04] hover:border-amber-500/50",
      countActiveClass: "text-amber-600 dark:text-amber-400"
    },
    {
      key: "commerceHealth",
      title: (ai.pendingTopups || 0) > 0 ? "\u5145\u503C\u5F85\u8865\u5355/\u5F85\u5BA1" : "\u5361\u5BC6\u4F4E\u5E93\u5B58\u9884\u8B66",
      desc: (ai.pendingTopups || 0) > 0 ? "\u9700\u4EBA\u5DE5\u91CD\u8BD5\u6216\u6838\u5BF9\u6D41\u6C34" : "\u53EF\u7528\u5E93\u5B58 \u2264 3 \u6761\u7684\u5546\u54C1",
      count: (ai.lowStockCards || 0) + (ai.pendingTopups || 0),
      to: (ai.pendingTopups || 0) > 0 ? "/admin/orders?tab=topups" : "/admin/products?tab=cards",
      icon: "ph:warning",
      iconBgClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      activeClass: "border-amber-500/30 bg-amber-500/[0.04] hover:border-amber-500/50",
      countActiveClass: "text-amber-600 dark:text-amber-400"
    }
  ];
  return cards.sort((a, b) => (b.count > 0 ? 1 : 0) - (a.count > 0 ? 1 : 0));
};
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "TrendChartCard",
  __ssrInlineRender: true,
  props: {
    chart: {},
    trafficInsights: {},
    selectedRangeLabel: {},
    hasPeriodCommerceActivity: { type: Boolean },
    pending: { type: Boolean }
  },
  setup(__props) {
    const props = __props;
    const { formatCurrencyAmount } = useCurrencyFormat();
    const hoveredIndex = ref(null);
    const userChartMode = ref(null);
    const effectiveChartMode = computed(() => {
      if (userChartMode.value) return userChartMode.value;
      return props.hasPeriodCommerceActivity ? "revenue" : "traffic";
    });
    const svgData = computed(() => buildDashboardSvgData(props.chart, effectiveChartMode.value));
    const formatYAxisValue = (value) => {
      if (effectiveChartMode.value === "revenue") {
        if (value >= 1e3) return `${(value / 1e3).toFixed(1)}k`;
        return String(Math.round(value));
      }
      if (value >= 1e4) return `${(value / 1e3).toFixed(0)}k`;
      if (value >= 1e3) return `${(value / 1e3).toFixed(1)}k`;
      return String(Math.round(value));
    };
    const yAxisTopLabel = computed(() => {
      var _a;
      const maxVal = Math.max(((_a = svgData.value) == null ? void 0 : _a.maxPrimary) || 0, 5);
      return formatYAxisValue(maxVal);
    });
    const yAxisMidLabel = computed(() => {
      var _a;
      const maxVal = Math.max(((_a = svgData.value) == null ? void 0 : _a.maxPrimary) || 0, 5);
      return formatYAxisValue(maxVal / 2);
    });
    const topCountriesDisplay = computed(() => {
      var _a;
      return (((_a = props.trafficInsights) == null ? void 0 : _a.topCountries) || []).slice(0, 3);
    });
    const devicesDisplay = computed(() => buildDashboardDevices(props.trafficInsights));
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
      const _component_UIcon = _sfc_main$J;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "admin-surface rounded-2xl p-5 flex flex-col justify-between" }, _attrs))} data-v-70e056ba><div data-v-70e056ba><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5" data-v-70e056ba><div data-v-70e056ba><div class="flex items-center gap-2" data-v-70e056ba><h2 class="text-[15px] font-semibold tracking-tight text-zinc-950 dark:text-zinc-50" data-v-70e056ba>${ssrInterpolate(effectiveChartMode.value === "traffic" ? "\u6D41\u91CF\u4E0E\u8BBF\u95EE\u8D8B\u52BF" : _ctx.$t("admin.dashboard.revenueOverview", "\u6536\u5165\u6982\u89C8"))}</h2>`);
      if (userChartMode.value === null && !__props.hasPeriodCommerceActivity) {
        _push(`<span class="px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-white/[0.06] text-zinc-500 dark:text-zinc-400 text-[10px] font-medium" data-v-70e056ba> \u81EA\u52A8\u6D41\u91CF\u89C6\u56FE </span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><p class="text-xs text-zinc-400 dark:text-zinc-500 mt-0.5" data-v-70e056ba>${ssrInterpolate(effectiveChartMode.value === "traffic" ? `${__props.selectedRangeLabel}\u72EC\u7ACB\u8BBF\u5BA2 (UV) \u4E0E\u9875\u9762\u6D4F\u89C8 (PV) \u6CE2\u52A8` : `${__props.selectedRangeLabel}\u4EA4\u6613\u6CE2\u52A8\u4E0E\u6536\u76CA\u66F2\u7EBF`)}</p></div><div class="flex items-center gap-3 flex-wrap" data-v-70e056ba>`);
      if (effectiveChartMode.value === "traffic") {
        _push(`<div class="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400" data-v-70e056ba><div class="flex items-center gap-1.5" data-v-70e056ba><span class="w-2 h-2 rounded-full bg-indigo-500" data-v-70e056ba></span><span data-v-70e056ba>\u72EC\u7ACB\u8BBF\u5BA2 UV</span></div><div class="flex items-center gap-1.5" data-v-70e056ba><span class="w-3 h-0 border-t-[1.5px] border-dashed border-zinc-400 dark:border-zinc-500" data-v-70e056ba></span><span data-v-70e056ba>\u6D4F\u89C8\u91CF PV</span></div></div>`);
      } else {
        _push(`<div class="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400" data-v-70e056ba><div class="flex items-center gap-1.5" data-v-70e056ba><span class="w-2 h-2 rounded-full bg-emerald-500" data-v-70e056ba></span><span data-v-70e056ba>\u8425\u6536 (${ssrInterpolate(((_a = __props.chart) == null ? void 0 : _a.currency) || "USD")})</span></div><div class="flex items-center gap-1.5" data-v-70e056ba><span class="w-3 h-0 border-t-[1.5px] border-dashed border-indigo-400" data-v-70e056ba></span><span data-v-70e056ba>\u8BA2\u5355\u6570</span></div></div>`);
      }
      _push(`<div class="admin-segment" data-v-70e056ba><button type="button" class="admin-segment-item"${ssrRenderAttr("data-active", effectiveChartMode.value === "traffic")} data-v-70e056ba>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:users-three",
        class: "w-3.5 h-3.5"
      }, null, _parent));
      _push(` \u6D41\u91CF </button><button type="button" class="admin-segment-item"${ssrRenderAttr("data-active", effectiveChartMode.value === "revenue")} data-v-70e056ba>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:currency-dollar",
        class: "w-3.5 h-3.5"
      }, null, _parent));
      _push(` \u8425\u6536 </button></div></div></div><div class="${ssrRenderClass([svgData.value ? "pl-11" : "", "h-[192px] w-full relative group pb-6"])}" data-v-70e056ba>`);
      if (svgData.value) {
        _push(`<div class="pointer-events-none absolute left-0 top-0 bottom-6 w-10 flex flex-col justify-between items-end pr-2 py-2 text-[10px] font-mono text-zinc-400 dark:text-zinc-500 tabular-nums" data-v-70e056ba><span class="truncate max-w-full" data-v-70e056ba>${ssrInterpolate(yAxisTopLabel.value)}</span><span class="truncate max-w-full" data-v-70e056ba>${ssrInterpolate(yAxisMidLabel.value)}</span><span data-v-70e056ba>0</span></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="relative w-full h-full" data-v-70e056ba>`);
      if (svgData.value) {
        _push(`<svg class="w-full h-full overflow-visible" viewBox="0 0 100 50" preserveAspectRatio="none" data-v-70e056ba><defs data-v-70e056ba><linearGradient id="dashboard-area-gradient-emerald" x1="0" y1="0" x2="0" y2="1" data-v-70e056ba><stop offset="0%" stop-color="#10b981" stop-opacity="0.18" data-v-70e056ba></stop><stop offset="100%" stop-color="#10b981" stop-opacity="0" data-v-70e056ba></stop></linearGradient><linearGradient id="dashboard-area-gradient-indigo" x1="0" y1="0" x2="0" y2="1" data-v-70e056ba><stop offset="0%" stop-color="#6366f1" stop-opacity="0.18" data-v-70e056ba></stop><stop offset="100%" stop-color="#6366f1" stop-opacity="0" data-v-70e056ba></stop></linearGradient></defs><g stroke="currentColor" class="text-zinc-200/80 dark:text-white/[0.06]" stroke-width="1" vector-effect="non-scaling-stroke" data-v-70e056ba><!--[-->`);
        ssrRenderList(5, (i) => {
          _push(`<line x1="0"${ssrRenderAttr("y1", unref(CHART_TOP) + (i - 1) * (unref(CHART_HEIGHT) / 4))} x2="100"${ssrRenderAttr("y2", unref(CHART_TOP) + (i - 1) * (unref(CHART_HEIGHT) / 4))} vector-effect="non-scaling-stroke" data-v-70e056ba></line>`);
        });
        _push(`<!--]--></g><path${ssrRenderAttr("d", svgData.value.areaPath)}${ssrRenderAttr("fill", effectiveChartMode.value === "traffic" ? "url(#dashboard-area-gradient-indigo)" : "url(#dashboard-area-gradient-emerald)")} class="transition-all duration-500" data-v-70e056ba></path>`);
        if (svgData.value.secondaryLinePath) {
          _push(`<path${ssrRenderAttr("d", svgData.value.secondaryLinePath)} fill="none"${ssrRenderAttr("stroke", effectiveChartMode.value === "traffic" ? "#71717a" : "#818cf8")} stroke-width="1.35" stroke-dasharray="3 3" stroke-linecap="round" stroke-linejoin="round" opacity="0.6" vector-effect="non-scaling-stroke" data-v-70e056ba></path>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<path${ssrRenderAttr("d", svgData.value.linePath)} fill="none"${ssrRenderAttr("stroke", effectiveChartMode.value === "traffic" ? "#6366f1" : "#10b981")} stroke-width="2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" data-v-70e056ba></path><!--[-->`);
        ssrRenderList(svgData.value.points, (point, index) => {
          _push(`<rect${ssrRenderAttr("x", index === 0 ? 0 : point.x - 50 / Math.max(svgData.value.points.length - 1, 1))} y="0"${ssrRenderAttr("width", 100 / Math.max(svgData.value.points.length - 1, 1))} height="50" fill="transparent" class="cursor-crosshair" data-v-70e056ba></rect>`);
        });
        _push(`<!--]--></svg>`);
      } else {
        _push(`<!---->`);
      }
      if (svgData.value && hoveredIndex.value !== null && svgData.value.points[hoveredIndex.value]) {
        _push(`<!--[--><div class="pointer-events-none absolute top-0 bottom-0 w-px border-l border-dashed border-zinc-300 dark:border-white/20" style="${ssrRenderStyle({ left: `${svgData.value.points[hoveredIndex.value].x}%` })}" data-v-70e056ba></div><div class="${ssrRenderClass([effectiveChartMode.value === "traffic" ? "border-indigo-500" : "border-emerald-500", "pointer-events-none absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 bg-white dark:bg-[#111113] shadow-xs transition-all duration-100"])}" style="${ssrRenderStyle({
          left: `${svgData.value.points[hoveredIndex.value].x}%`,
          top: `${svgData.value.points[hoveredIndex.value].y / 50 * 100}%`
        })}" data-v-70e056ba></div><!--]-->`);
      } else {
        _push(`<!---->`);
      }
      if (!svgData.value) {
        _push(`<div class="w-full h-full flex flex-col items-center justify-center text-zinc-400 dark:text-zinc-500 text-xs py-8" data-v-70e056ba>`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:chart-line-up",
          class: "w-6 h-6 mb-1.5 opacity-35"
        }, null, _parent));
        _push(`<span data-v-70e056ba>${ssrInterpolate(__props.pending ? "\u6B63\u5728\u52A0\u8F7D\u8D70\u52BF\u6570\u636E..." : "\u6682\u65E0\u8D70\u52BF\u6570\u636E")}</span></div>`);
      } else {
        _push(`<!---->`);
      }
      if ((_c = (_b = __props.chart) == null ? void 0 : _b.labels) == null ? void 0 : _c.length) {
        _push(`<div class="absolute -bottom-5 left-0 w-full flex justify-between" data-v-70e056ba><!--[-->`);
        ssrRenderList(__props.chart.labels, (label, i) => {
          _push(`<span class="text-[10px] font-mono text-zinc-400 dark:text-zinc-500 whitespace-nowrap absolute transform -translate-x-1/2 tabular-nums" style="${ssrRenderStyle({ left: `${Number(i) / Math.max(__props.chart.labels.length - 1, 1) * 100}%` })}" data-v-70e056ba>`);
          if (unref(shouldShowDashboardXLabel)(Number(i), __props.chart.labels.length)) {
            _push(`<!--[-->${ssrInterpolate(label)}<!--]-->`);
          } else {
            _push(`<!---->`);
          }
          _push(`</span>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      if (hoveredIndex.value !== null && __props.chart && ((_d = svgData.value) == null ? void 0 : _d.points[hoveredIndex.value])) {
        _push(`<div class="absolute z-30 bg-white/95 dark:bg-[#18181c]/95 backdrop-blur-md border border-zinc-200/90 dark:border-white/[0.1] rounded-xl px-3 py-2.5 shadow-lg pointer-events-none transform -translate-x-1/2 -translate-y-full mb-3" style="${ssrRenderStyle({
          left: `${Math.min(86, Math.max(14, svgData.value.points[hoveredIndex.value].x))}%`,
          top: `${svgData.value.points[hoveredIndex.value].y / 50 * 100}%`
        })}" data-v-70e056ba><div class="text-[10px] font-medium text-zinc-400 dark:text-zinc-500 font-mono mb-1.5 border-b border-zinc-100 dark:border-white/[0.06] pb-1" data-v-70e056ba>${ssrInterpolate(__props.chart.labels[hoveredIndex.value])}</div>`);
        if (effectiveChartMode.value === "traffic") {
          _push(`<div class="space-y-1 min-w-[136px] tabular-nums" data-v-70e056ba><div class="flex items-center justify-between gap-4 text-xs" data-v-70e056ba><span class="text-zinc-500 dark:text-zinc-400" data-v-70e056ba>\u72EC\u7ACB\u8BBF\u5BA2 UV</span><span class="font-semibold text-zinc-950 dark:text-white" data-v-70e056ba>${ssrInterpolate((_f = (_e = __props.chart.visitors) == null ? void 0 : _e[hoveredIndex.value]) != null ? _f : 0)}</span></div><div class="flex items-center justify-between gap-4 text-xs" data-v-70e056ba><span class="text-zinc-500 dark:text-zinc-400" data-v-70e056ba>\u9875\u9762\u6D4F\u89C8 PV</span><span class="font-semibold text-indigo-600 dark:text-indigo-400" data-v-70e056ba>${ssrInterpolate((_h = (_g = __props.chart.pageViews) == null ? void 0 : _g[hoveredIndex.value]) != null ? _h : 0)}</span></div></div>`);
        } else {
          _push(`<div class="space-y-1 min-w-[136px] tabular-nums" data-v-70e056ba><div class="flex items-center justify-between gap-4 text-xs" data-v-70e056ba><span class="text-zinc-500 dark:text-zinc-400" data-v-70e056ba>\u8425\u6536</span><span class="font-semibold text-emerald-600 dark:text-emerald-400" data-v-70e056ba>${ssrInterpolate(unref(formatCurrencyAmount)(((_i = __props.chart.revenue) == null ? void 0 : _i[hoveredIndex.value]) || 0, __props.chart.currency))}</span></div><div class="flex items-center justify-between gap-4 text-xs" data-v-70e056ba><span class="text-zinc-500 dark:text-zinc-400" data-v-70e056ba>\u8BA2\u5355\u6570</span><span class="font-semibold text-zinc-950 dark:text-white" data-v-70e056ba>${ssrInterpolate(((_j = __props.chart.orders) == null ? void 0 : _j[hoveredIndex.value]) || 0)} \u7B14 </span></div></div>`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></div><div class="mt-4 pt-3 border-t border-zinc-100 dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-xs" data-v-70e056ba><div class="flex items-center gap-2 flex-wrap text-zinc-500 dark:text-zinc-400" data-v-70e056ba><span data-v-70e056ba>\u4E3B\u8981\u5730\u533A</span>`);
      if (topCountriesDisplay.value.length) {
        _push(`<!--[-->`);
        ssrRenderList(topCountriesDisplay.value, (c) => {
          _push(`<span class="inline-flex items-center gap-1 rounded-md bg-zinc-100/80 dark:bg-white/[0.04] px-2 py-0.5 text-[11px] text-zinc-700 dark:text-zinc-300 font-medium tabular-nums" data-v-70e056ba>${ssrInterpolate(c.country)} <span class="text-zinc-400 dark:text-zinc-500 font-mono" data-v-70e056ba>${ssrInterpolate(c.percentage)}%</span></span>`);
        });
        _push(`<!--]-->`);
      } else {
        _push(`<span class="text-zinc-400 dark:text-zinc-500" data-v-70e056ba>\u6682\u65E0\u6570\u636E</span>`);
      }
      _push(`</div><div class="flex items-center gap-1.5" data-v-70e056ba><!--[-->`);
      ssrRenderList(devicesDisplay.value, (dev) => {
        _push(`<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-zinc-100/80 dark:bg-white/[0.04] text-[11px] text-zinc-600 dark:text-zinc-300 tabular-nums" data-v-70e056ba>`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: dev.icon,
          class: "w-3 h-3 text-zinc-400"
        }, null, _parent));
        _push(` ${ssrInterpolate(dev.label)} ${ssrInterpolate(dev.percentage)}% </span>`);
      });
      _push(`<!--]--></div></div></div>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/dashboard/TrendChartCard.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const DashboardTrendChartCard = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$3, [["__scopeId", "data-v-70e056ba"]]), { __name: "AdminDashboardTrendChartCard" });
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "InsightsMixCard",
  __ssrInlineRender: true,
  props: {
    trafficInsights: {},
    categoryMix: {},
    periodCategoryMix: {},
    selectedRange: {},
    selectedRangeLabel: {},
    totalRevenue: {},
    currency: {},
    isCommerceActive: { type: Boolean }
  },
  setup(__props) {
    const props = __props;
    useRouter();
    const { formatCurrencyAmount } = useCurrencyFormat();
    const userInsightTab = ref(null);
    const mixScope = ref(null);
    const hasPeriodMixActivity = computed(
      () => (props.periodCategoryMix || []).some((item) => (item.count || 0) > 0 || (item.amount || 0) > 0)
    );
    const effectiveMixScope = computed(() => {
      if (mixScope.value) return mixScope.value;
      return hasPeriodMixActivity.value ? "period" : "all";
    });
    const effectiveInsightTab = computed(() => {
      if (userInsightTab.value) return userInsightTab.value;
      return props.totalRevenue > 0 ? "categories" : "sources";
    });
    const trafficSourceDisplay = computed(() => buildDashboardTrafficSources(props.trafficInsights));
    const productMixDisplay = computed(
      () => buildDashboardProductMix(effectiveMixScope.value === "period" ? props.periodCategoryMix : props.categoryMix)
    );
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d;
      const _component_UIcon = _sfc_main$J;
      const _component_NuxtLink = __nuxt_component_3$2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "admin-surface rounded-2xl p-5 flex flex-col justify-between" }, _attrs))}><div><div class="flex items-center justify-between gap-2 mb-3.5"><h2 class="text-[15px] font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">${ssrInterpolate(effectiveInsightTab.value === "sources" ? "\u6D41\u91CF\u6765\u6E90\u6E20\u9053" : effectiveInsightTab.value === "pages" ? "\u70ED\u95E8\u53D7\u8BBF\u9875\u9762" : "\u4E1A\u52A1\u54C1\u7C7B\u6784\u6210")}</h2><div class="admin-segment"><button type="button" class="admin-segment-item !px-2 !py-1 !text-[11px]"${ssrRenderAttr("data-active", effectiveInsightTab.value === "sources")}> \u6765\u6E90 </button><button type="button" class="admin-segment-item !px-2 !py-1 !text-[11px]"${ssrRenderAttr("data-active", effectiveInsightTab.value === "pages")}> \u70ED\u9875 </button><button type="button" class="admin-segment-item !px-2 !py-1 !text-[11px]"${ssrRenderAttr("data-active", effectiveInsightTab.value === "categories")}> \u54C1\u7C7B </button></div></div>`);
      if (effectiveInsightTab.value === "sources") {
        _push(`<div class="space-y-3"><p class="text-xs text-zinc-400 dark:text-zinc-500">${ssrInterpolate(__props.selectedRangeLabel)}\u5404\u83B7\u5BA2\u6E20\u9053\u72EC\u7ACB\u8BBF\u5BA2\u5360\u6BD4</p><!--[-->`);
        ssrRenderList(trafficSourceDisplay.value, (src) => {
          _push(`<div class="space-y-1.5"><div class="flex items-center justify-between text-xs"><span class="font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: src.icon,
            class: "w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500"
          }, null, _parent));
          _push(` ${ssrInterpolate(src.name)}</span><span class="text-zinc-500 dark:text-zinc-400 font-mono text-[11px] tabular-nums">${ssrInterpolate(src.count)} UV \xB7 ${ssrInterpolate(src.percentage)}% </span></div><div class="h-1.5 rounded-full bg-zinc-100 dark:bg-white/[0.06] overflow-hidden"><div class="${ssrRenderClass([src.barClass, "h-full rounded-full transition-all duration-500"])}" style="${ssrRenderStyle({ width: `${src.percentage}%` })}"></div></div></div>`);
        });
        _push(`<!--]-->`);
        if ((_b = (_a = __props.trafficInsights) == null ? void 0 : _a.topSources) == null ? void 0 : _b.length) {
          _push(`<div class="pt-1.5 flex items-center gap-1.5 flex-wrap"><span class="text-[11px] text-zinc-400 dark:text-zinc-500">Top \u6765\u6E90</span><!--[-->`);
          ssrRenderList(__props.trafficInsights.topSources.slice(0, 4), (spec) => {
            _push(`<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-zinc-100/80 dark:bg-white/[0.04] text-[11px] text-zinc-700 dark:text-zinc-300 font-medium tabular-nums">${ssrInterpolate(spec.source)} <span class="text-zinc-400 dark:text-zinc-500 font-mono">${ssrInterpolate(spec.count)}</span></span>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else if (effectiveInsightTab.value === "pages") {
        _push(`<div class="space-y-3"><p class="text-xs text-zinc-400 dark:text-zinc-500">${ssrInterpolate(__props.selectedRangeLabel)}\u8BBF\u95EE\u91CF\u6700\u9AD8\u7684\u7AD9\u5185\u8DEF\u5F84</p>`);
        if ((_d = (_c = __props.trafficInsights) == null ? void 0 : _c.topPages) == null ? void 0 : _d.length) {
          _push(`<!--[-->`);
          ssrRenderList(__props.trafficInsights.topPages.slice(0, 5), (pg) => {
            _push(`<div role="link" class="space-y-1.5 group cursor-pointer"><div class="flex items-center justify-between text-xs gap-2"><span class="font-mono text-zinc-700 dark:text-zinc-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 truncate max-w-[210px] transition-colors">${ssrInterpolate(pg.path)}</span><span class="text-zinc-500 dark:text-zinc-400 font-mono text-[11px] shrink-0 tabular-nums">${ssrInterpolate(pg.views)} PV \xB7 ${ssrInterpolate(pg.visitors)} UV </span></div><div class="h-1.5 rounded-full bg-zinc-100 dark:bg-white/[0.06] overflow-hidden"><div class="h-full rounded-full bg-indigo-500 dark:bg-indigo-400 transition-all duration-500" style="${ssrRenderStyle({ width: `${pg.percentage}%` })}"></div></div></div>`);
          });
          _push(`<!--]-->`);
        } else {
          _push(`<div class="py-10 text-center text-xs text-zinc-400 dark:text-zinc-500"> \u5F53\u524D\u5468\u671F\u6682\u65E0\u9875\u9762\u8BBF\u95EE\u8BB0\u5F55 </div>`);
        }
        _push(`</div>`);
      } else {
        _push(`<div class="space-y-3"><div class="flex items-center justify-between gap-2"><p class="text-xs text-zinc-400 dark:text-zinc-500">${ssrInterpolate(effectiveMixScope.value === "period" ? `${__props.selectedRangeLabel}\u5B9E\u6536\u4E0E\u8BA2\u5355\u5360\u6BD4` : "\u7D2F\u8BA1\u5B9E\u6536\u4E0E\u8BA2\u5355\u5360\u6BD4\u5206\u5E03")}</p><div class="admin-segment !p-0.5 shrink-0"><button type="button" class="admin-segment-item !px-2 !py-0.5 !text-[10px]"${ssrRenderAttr("data-active", effectiveMixScope.value === "period")}> \u672C\u5468\u671F </button><button type="button" class="admin-segment-item !px-2 !py-0.5 !text-[10px]"${ssrRenderAttr("data-active", effectiveMixScope.value === "all")}> \u7D2F\u8BA1 </button></div></div><!--[-->`);
        ssrRenderList(productMixDisplay.value, (item) => {
          _push(`<div class="space-y-1.5"><div class="flex items-center justify-between text-xs"><span class="font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: item.icon,
            class: "w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500"
          }, null, _parent));
          _push(` ${ssrInterpolate(item.name)}</span><span class="text-zinc-500 dark:text-zinc-400 font-mono text-[11px] tabular-nums">${ssrInterpolate(item.count)} \u7B14 \xB7 ${ssrInterpolate(unref(formatCurrencyAmount)(item.amount, __props.currency))}</span></div><div class="h-1.5 rounded-full bg-zinc-100 dark:bg-white/[0.06] overflow-hidden"><div class="${ssrRenderClass([item.barClass, "h-full rounded-full transition-all duration-500"])}" style="${ssrRenderStyle({ width: `${item.percentage}%` })}"></div></div></div>`);
        });
        _push(`<!--]--></div>`);
      }
      _push(`</div><div class="mt-4 pt-3.5 border-t border-zinc-100 dark:border-white/[0.06] grid grid-cols-2 gap-2">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: `/admin/stats?preset=${__props.selectedRange}`,
        class: "group flex items-center justify-between px-3 py-2 rounded-xl border border-zinc-200/75 dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.02] hover:border-zinc-300 dark:hover:border-white/[0.14] transition text-xs"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="flex items-center gap-1.5 font-medium text-zinc-700 dark:text-zinc-300"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:chart-bar",
              class: "w-3.5 h-3.5 text-zinc-400 group-hover:text-indigo-500 transition-colors"
            }, null, _parent2, _scopeId));
            _push2(` \u6D41\u91CF\u62A5\u8868 </span>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:arrow-right",
              class: "w-3 h-3 text-zinc-400 transition-transform group-hover:translate-x-0.5"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode("span", { class: "flex items-center gap-1.5 font-medium text-zinc-700 dark:text-zinc-300" }, [
                createVNode(_component_UIcon, {
                  name: "ph:chart-bar",
                  class: "w-3.5 h-3.5 text-zinc-400 group-hover:text-indigo-500 transition-colors"
                }),
                createTextVNode(" \u6D41\u91CF\u62A5\u8868 ")
              ]),
              createVNode(_component_UIcon, {
                name: "ph:arrow-right",
                class: "w-3 h-3 text-zinc-400 transition-transform group-hover:translate-x-0.5"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: __props.isCommerceActive ? "/admin/products" : "/admin/posts",
        class: "group flex items-center justify-between px-3 py-2 rounded-xl border border-zinc-200/75 dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.02] hover:border-zinc-300 dark:hover:border-white/[0.14] transition text-xs"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="flex items-center gap-1.5 font-medium text-zinc-700 dark:text-zinc-300"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: __props.isCommerceActive ? "ph:package" : "ph:newspaper",
              class: "w-3.5 h-3.5 text-zinc-400 group-hover:text-indigo-500 transition-colors"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(__props.isCommerceActive ? "\u5546\u54C1\u5E93\u5B58" : "\u5185\u5BB9\u6587\u7AE0")}</span>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:arrow-right",
              class: "w-3 h-3 text-zinc-400 transition-transform group-hover:translate-x-0.5"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode("span", { class: "flex items-center gap-1.5 font-medium text-zinc-700 dark:text-zinc-300" }, [
                createVNode(_component_UIcon, {
                  name: __props.isCommerceActive ? "ph:package" : "ph:newspaper",
                  class: "w-3.5 h-3.5 text-zinc-400 group-hover:text-indigo-500 transition-colors"
                }, null, 8, ["name"]),
                createTextVNode(" " + toDisplayString(__props.isCommerceActive ? "\u5546\u54C1\u5E93\u5B58" : "\u5185\u5BB9\u6587\u7AE0"), 1)
              ]),
              createVNode(_component_UIcon, {
                name: "ph:arrow-right",
                class: "w-3 h-3 text-zinc-400 transition-transform group-hover:translate-x-0.5"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/dashboard/InsightsMixCard.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const DashboardInsightsMixCard = Object.assign(_sfc_main$2, { __name: "AdminDashboardInsightsMixCard" });
var OrderPayStatus = /* @__PURE__ */ ((OrderPayStatus2) => {
  OrderPayStatus2["PENDING"] = "pending";
  OrderPayStatus2["PAID"] = "paid";
  OrderPayStatus2["FAILED"] = "failed";
  OrderPayStatus2["REFUNDED"] = "refunded";
  OrderPayStatus2["CANCELLED"] = "cancelled";
  OrderPayStatus2["EXPIRED"] = "expired";
  OrderPayStatus2["CLOSED"] = "closed";
  OrderPayStatus2["DELETED"] = "deleted";
  return OrderPayStatus2;
})(OrderPayStatus || {});
var OrderFulfillmentStatus = /* @__PURE__ */ ((OrderFulfillmentStatus2) => {
  OrderFulfillmentStatus2["NONE"] = "none";
  OrderFulfillmentStatus2["PENDING"] = "pending";
  OrderFulfillmentStatus2["PROCESSING"] = "processing";
  OrderFulfillmentStatus2["ACTIVE"] = "active";
  OrderFulfillmentStatus2["DELIVERED"] = "delivered";
  OrderFulfillmentStatus2["FULFILLED"] = "fulfilled";
  OrderFulfillmentStatus2["COMPLETED"] = "completed";
  OrderFulfillmentStatus2["EXPIRED"] = "expired";
  OrderFulfillmentStatus2["FAILED"] = "failed";
  OrderFulfillmentStatus2["CANCELLED"] = "cancelled";
  OrderFulfillmentStatus2["DELETED"] = "deleted";
  return OrderFulfillmentStatus2;
})(OrderFulfillmentStatus || {});
const useOrderStatus = () => {
  const { t, te } = useI18n();
  const getPayStatusLabel = (payStatus) => {
    const status = String(
      payStatus || "pending"
      /* PENDING */
    ).toLowerCase();
    const key = `admin.orders.pay_status_${status}`;
    if (te(key)) return t(key);
    const fallbackMap = {
      [
        "pending"
        /* PENDING */
      ]: "\u5F85\u652F\u4ED8",
      [
        "paid"
        /* PAID */
      ]: "\u5DF2\u652F\u4ED8",
      [
        "failed"
        /* FAILED */
      ]: "\u652F\u4ED8\u5931\u8D25",
      [
        "refunded"
        /* REFUNDED */
      ]: "\u5DF2\u9000\u6B3E",
      [
        "cancelled"
        /* CANCELLED */
      ]: "\u5DF2\u53D6\u6D88",
      [
        "expired"
        /* EXPIRED */
      ]: "\u5DF2\u8FC7\u671F",
      [
        "closed"
        /* CLOSED */
      ]: "\u5DF2\u5173\u95ED",
      [
        "deleted"
        /* DELETED */
      ]: "\u5DF2\u5220\u9664"
    };
    return fallbackMap[status] || status;
  };
  const getPayStatusColor = (payStatus) => {
    const status = String(
      payStatus || "pending"
      /* PENDING */
    ).toLowerCase();
    switch (status) {
      case "paid":
        return "success";
      case "pending":
        return "warning";
      case "failed":
      case "deleted":
      case "expired":
        return "error";
      case "refunded":
      case "cancelled":
      case "closed":
        return "info";
      default:
        return "neutral";
    }
  };
  const getFulfillmentStatusLabel = (status) => {
    const rawStatus = String(
      status || "pending"
      /* PENDING */
    ).toLowerCase();
    const normalizedKey = rawStatus === "fulfilled" ? "delivered" : rawStatus;
    const key = `admin.orders.status_${normalizedKey}`;
    if (te(key)) return t(key);
    const fallbackMap = {
      [
        "none"
        /* NONE */
      ]: "\u65E0\u72B6\u6001",
      [
        "pending"
        /* PENDING */
      ]: "\u5F85\u5C65\u7EA6",
      [
        "processing"
        /* PROCESSING */
      ]: "\u5904\u7406\u4E2D",
      [
        "active"
        /* ACTIVE */
      ]: "\u5DF2\u6FC0\u6D3B",
      [
        "delivered"
        /* DELIVERED */
      ]: "\u5DF2\u53D1\u8D27",
      [
        "fulfilled"
        /* FULFILLED */
      ]: "\u5DF2\u53D1\u8D27",
      [
        "completed"
        /* COMPLETED */
      ]: "\u5DF2\u5B8C\u6210",
      [
        "expired"
        /* EXPIRED */
      ]: "\u5DF2\u8FC7\u671F",
      [
        "failed"
        /* FAILED */
      ]: "\u5931\u8D25",
      [
        "cancelled"
        /* CANCELLED */
      ]: "\u5DF2\u53D6\u6D88",
      [
        "deleted"
        /* DELETED */
      ]: "\u5DF2\u5220\u9664"
    };
    return fallbackMap[rawStatus] || rawStatus;
  };
  const getFulfillmentStatusColor = (status) => {
    const s = String(
      status || "pending"
      /* PENDING */
    ).toLowerCase();
    switch (s) {
      case "delivered":
      case "fulfilled":
      case "completed":
        return "success";
      case "pending":
      case "processing":
      case "active":
        return "warning";
      case "failed":
      case "expired":
      case "deleted":
        return "error";
      case "cancelled":
        return "info";
      default:
        return "neutral";
    }
  };
  return {
    OrderPayStatus,
    OrderFulfillmentStatus,
    getPayStatusLabel,
    getPayStatusColor,
    getFulfillmentStatusLabel,
    getFulfillmentStatusColor
  };
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "BottomPanelsGrid",
  __ssrInlineRender: true,
  props: {
    actionItems: {},
    recentOrders: {},
    trafficInsights: {},
    selectedRange: {},
    selectedRangeLabel: {}
  },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    useRouter();
    const { formatCurrencyAmount } = useCurrencyFormat();
    const { formatDateTime } = useFormatTime();
    const {
      getPayStatusLabel,
      getPayStatusColor,
      getFulfillmentStatusLabel,
      getFulfillmentStatusColor
    } = useOrderStatus();
    const userActivityTab = ref(null);
    const effectiveActivityTab = computed(() => {
      var _a;
      if (userActivityTab.value) return userActivityTab.value;
      return (((_a = props.recentOrders) == null ? void 0 : _a.length) || 0) > 0 ? "orders" : "visitors";
    });
    const actionCenterCards = computed(() => {
      return buildDashboardActionCards(props.actionItems, t("admin.dashboard.pendingTickets", "\u5F85\u56DE\u590D\u5BA2\u670D\u5DE5\u5355"));
    });
    const totalActionAlertCount = computed(() => {
      return actionCenterCards.value.reduce((sum, item) => sum + item.count, 0);
    });
    const hasActionItems = computed(() => totalActionAlertCount.value > 0);
    const recentVisitors = computed(() => {
      var _a;
      return ((_a = props.trafficInsights) == null ? void 0 : _a.recentVisitors) || [];
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_NuxtLink = __nuxt_component_3$2;
      const _component_UIcon = _sfc_main$J;
      const _component_UBadge = _sfc_main$z;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "grid grid-cols-1 xl:grid-cols-[1fr_1.65fr] gap-4" }, _attrs))}><div class="admin-surface rounded-2xl p-5 flex flex-col justify-between"><div><div class="flex items-center justify-between gap-2 mb-1"><h2 class="text-[15px] font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"> \u8FD0\u8425\u5F85\u529E\u4E0E\u7CFB\u7EDF\u9884\u8B66 </h2><span class="${ssrRenderClass([hasActionItems.value ? "bg-amber-500/10 text-amber-700 dark:text-amber-300" : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300", "inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-medium"])}"><span class="${ssrRenderClass([hasActionItems.value ? "bg-amber-500" : "bg-emerald-500", "h-1.5 w-1.5 rounded-full"])}"></span><span>${ssrInterpolate(hasActionItems.value ? `${totalActionAlertCount.value} \u9879\u5F85\u5904\u7406` : "\u72B6\u6001\u826F\u597D")}</span></span></div><p class="text-xs text-zinc-400 dark:text-zinc-500 mb-4">\u5DE5\u5355\u3001\u8BC4\u8BBA\u5BA1\u6838\u3001\u90AE\u4EF6\u6295\u9012\u4E0E\u5C65\u7EA6\u5F02\u5E38\u5B9E\u65F6\u6C47\u603B</p><div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5"><!--[-->`);
      ssrRenderList(actionCenterCards.value, (item) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: item.key,
          to: item.to,
          class: ["group flex items-center justify-between p-3 rounded-xl border transition-colors", item.count > 0 ? item.activeClass : "border-zinc-200/70 dark:border-white/[0.06] bg-zinc-50/50 dark:bg-white/[0.015] hover:border-zinc-300 dark:hover:border-white/[0.12]"]
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="flex items-center gap-2.5 min-w-0"${_scopeId}><div class="${ssrRenderClass([item.count > 0 ? item.iconBgClass : "bg-zinc-100/90 dark:bg-white/[0.04] text-zinc-400 dark:text-zinc-500", "flex h-8 w-8 items-center justify-center rounded-lg shrink-0 transition-colors"])}"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: item.icon,
                class: "w-4 h-4"
              }, null, _parent2, _scopeId));
              _push2(`</div><div class="min-w-0"${_scopeId}><div class="text-xs font-medium text-zinc-900 dark:text-zinc-100 truncate"${_scopeId}>${ssrInterpolate(item.title)}</div><div class="text-[11px] text-zinc-400 dark:text-zinc-500 truncate"${_scopeId}>${ssrInterpolate(item.desc)}</div></div></div><span class="${ssrRenderClass([item.count > 0 ? item.countActiveClass : "text-zinc-300 dark:text-zinc-600", "text-sm font-semibold font-mono pl-2 shrink-0 tabular-nums"])}"${_scopeId}>${ssrInterpolate(item.count)}</span>`);
            } else {
              return [
                createVNode("div", { class: "flex items-center gap-2.5 min-w-0" }, [
                  createVNode("div", {
                    class: ["flex h-8 w-8 items-center justify-center rounded-lg shrink-0 transition-colors", item.count > 0 ? item.iconBgClass : "bg-zinc-100/90 dark:bg-white/[0.04] text-zinc-400 dark:text-zinc-500"]
                  }, [
                    createVNode(_component_UIcon, {
                      name: item.icon,
                      class: "w-4 h-4"
                    }, null, 8, ["name"])
                  ], 2),
                  createVNode("div", { class: "min-w-0" }, [
                    createVNode("div", { class: "text-xs font-medium text-zinc-900 dark:text-zinc-100 truncate" }, toDisplayString(item.title), 1),
                    createVNode("div", { class: "text-[11px] text-zinc-400 dark:text-zinc-500 truncate" }, toDisplayString(item.desc), 1)
                  ])
                ]),
                createVNode("span", {
                  class: ["text-sm font-semibold font-mono pl-2 shrink-0 tabular-nums", item.count > 0 ? item.countActiveClass : "text-zinc-300 dark:text-zinc-600"]
                }, toDisplayString(item.count), 3)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div></div><div class="mt-4 pt-3.5 border-t border-zinc-100 dark:border-white/[0.06] flex items-center justify-between text-xs"><span class="text-zinc-400 dark:text-zinc-500">\u5FEB\u6377\u6392\u67E5</span><div class="flex items-center gap-3.5">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/tickets",
        class: "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white font-medium transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`\u5BA2\u670D\u5DE5\u5355`);
          } else {
            return [
              createTextVNode("\u5BA2\u670D\u5DE5\u5355")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/comments",
        class: "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white font-medium transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`\u8BC4\u8BBA\u7BA1\u7406`);
          } else {
            return [
              createTextVNode("\u8BC4\u8BBA\u7BA1\u7406")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/logs",
        class: "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white font-medium transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`\u7CFB\u7EDF\u65E5\u5FD7`);
          } else {
            return [
              createTextVNode("\u7CFB\u7EDF\u65E5\u5FD7")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div><div class="admin-surface rounded-2xl p-5 flex flex-col"><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4"><div><h2 class="text-[15px] font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">${ssrInterpolate(effectiveActivityTab.value === "orders" ? unref(t)("admin.dashboard.recentTransactions", "\u6700\u65B0\u4EA4\u6613\u52A8\u6001") : "\u5B9E\u65F6\u8BBF\u5BA2\u52A8\u6001")}</h2><p class="text-xs text-zinc-400 dark:text-zinc-500 mt-0.5">${ssrInterpolate(effectiveActivityTab.value === "orders" ? unref(t)("admin.dashboard.recentTransactionsDesc", "\u5168\u7AD9\u5B9E\u65F6\u4E0B\u5355\u4E0E\u652F\u4ED8\u8BB0\u5F55") : `${__props.selectedRangeLabel}\u6700\u8FD1\u6D3B\u8DC3\u7684\u72EC\u7ACB\u8BBF\u5BA2\u4E0E\u843D\u5730\u9875\u9762`)}</p></div><div class="flex items-center gap-2.5"><div class="admin-segment"><button type="button" class="admin-segment-item !py-1"${ssrRenderAttr("data-active", effectiveActivityTab.value === "orders")}> \u4EA4\u6613\u8BA2\u5355 </button><button type="button" class="admin-segment-item !py-1"${ssrRenderAttr("data-active", effectiveActivityTab.value === "visitors")}> \u5B9E\u65F6\u8BBF\u5BA2 </button></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: effectiveActivityTab.value === "orders" ? "/admin/orders" : `/admin/stats/visitors?preset=${__props.selectedRange}`,
        class: "inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white font-medium shrink-0 transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span${_scopeId}>${ssrInterpolate(effectiveActivityTab.value === "orders" ? unref(t)("admin.dashboard.viewAllOrders", "\u5168\u90E8") : "\u5168\u90E8\u8BBF\u5BA2")}</span>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:arrow-right",
              class: "w-3 h-3"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode("span", null, toDisplayString(effectiveActivityTab.value === "orders" ? unref(t)("admin.dashboard.viewAllOrders", "\u5168\u90E8") : "\u5168\u90E8\u8BBF\u5BA2"), 1),
              createVNode(_component_UIcon, {
                name: "ph:arrow-right",
                class: "w-3 h-3"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
      if (effectiveActivityTab.value === "orders") {
        _push(`<div class="flex-1 overflow-x-auto -mx-5 px-5"><table class="w-full text-xs"><thead><tr class="border-b border-zinc-200/75 dark:border-white/[0.06] text-left"><th class="py-2 pr-3 bg-transparent!">${ssrInterpolate(unref(t)("admin.dashboard.orderAndCustomer", "\u5355\u53F7 / \u5BA2\u6237"))}</th><th class="py-2 pr-3 bg-transparent!">${ssrInterpolate(unref(t)("admin.orders.amount", "\u91D1\u989D"))}</th><th class="py-2 pr-3 bg-transparent!">${ssrInterpolate(unref(t)("admin.orders.payStatus", "\u652F\u4ED8\u72B6\u6001"))}</th><th class="py-2 pr-3 bg-transparent!">${ssrInterpolate(unref(t)("admin.orders.fulfillment_label", "\u5C65\u7EA6\u72B6\u6001"))}</th><th class="py-2 text-right bg-transparent!">${ssrInterpolate(unref(t)("admin.orders.date", "\u65F6\u95F4"))}</th></tr></thead><tbody class="divide-y divide-zinc-100 dark:divide-white/[0.05]"><!--[-->`);
        ssrRenderList(__props.recentOrders || [], (order) => {
          _push(`<tr class="transition-colors"><td class="py-2.5 pr-3"><div class="font-mono font-medium text-zinc-900 dark:text-zinc-100 truncate max-w-[148px]">${ssrInterpolate(order.id)}</div><div class="text-[10.5px] text-zinc-400 dark:text-zinc-500 truncate max-w-[148px]">${ssrInterpolate(order.contactEmail || unref(t)("admin.dashboard.anonymousOrder", "\u533F\u540D\u4E0B\u5355"))}</div></td><td class="py-2.5 pr-3 whitespace-nowrap tabular-nums"><span class="font-semibold text-zinc-900 dark:text-zinc-100">${ssrInterpolate(unref(formatCurrencyAmount)(order.amount, order.currency))}</span></td><td class="py-2.5 pr-3 whitespace-nowrap">`);
          _push(ssrRenderComponent(_component_UBadge, {
            color: unref(getPayStatusColor)(order.payStatus),
            variant: "subtle",
            size: "xs"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(getPayStatusLabel)(order.payStatus))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(getPayStatusLabel)(order.payStatus)), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</td><td class="py-2.5 pr-3 whitespace-nowrap">`);
          _push(ssrRenderComponent(_component_UBadge, {
            color: unref(getFulfillmentStatusColor)(order.status),
            variant: "subtle",
            size: "xs"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(getFulfillmentStatusLabel)(order.status))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(getFulfillmentStatusLabel)(order.status)), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</td><td class="py-2.5 text-right whitespace-nowrap text-zinc-400 dark:text-zinc-500 text-[11px] tabular-nums">${ssrInterpolate(unref(formatDateTime)(order.createdAt))}</td></tr>`);
        });
        _push(`<!--]-->`);
        if (!((_a = __props.recentOrders) == null ? void 0 : _a.length)) {
          _push(`<tr><td colspan="5" class="py-10 text-center text-zinc-400 dark:text-zinc-500">${ssrInterpolate(unref(t)("admin.dashboard.noOrderData", "\u6682\u65E0\u8BA2\u5355\u6570\u636E"))}</td></tr>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</tbody></table></div>`);
      } else {
        _push(`<div class="flex-1 overflow-x-auto -mx-5 px-5"><table class="w-full text-xs"><thead><tr class="border-b border-zinc-200/75 dark:border-white/[0.06] text-left"><th class="py-2 pr-3 bg-transparent!">\u8BBF\u5BA2 / \u6765\u6E90</th><th class="py-2 pr-3 bg-transparent!">\u53D7\u8BBF\u9875\u9762</th><th class="py-2 pr-3 bg-transparent!">\u5730\u533A / \u8BBE\u5907</th><th class="py-2 pr-3 bg-transparent!">\u6DF1\u5EA6</th><th class="py-2 text-right bg-transparent!">\u6700\u8FD1\u6D3B\u8DC3</th></tr></thead><tbody class="divide-y divide-zinc-100 dark:divide-white/[0.05]"><!--[-->`);
        ssrRenderList(recentVisitors.value, (v) => {
          _push(`<tr class="transition-colors cursor-pointer"><td class="py-2.5 pr-3"><div class="font-medium text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5"><span>${ssrInterpolate(v.source || "direct")}</span><span class="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-white/[0.05] text-[10px] text-zinc-500 dark:text-zinc-400 font-normal">${ssrInterpolate(unref(getDashboardSourceTypeLabel)(v.sourceType))}</span></div><div class="text-[10.5px] font-mono text-zinc-400 dark:text-zinc-500 truncate max-w-[130px]">${ssrInterpolate(v.visitorId)}</div></td><td class="py-2.5 pr-3"><div class="font-mono text-zinc-700 dark:text-zinc-300 truncate max-w-[180px]">${ssrInterpolate(v.lastPath || v.landingPath)}</div>`);
          if (v.landingPath && v.landingPath !== v.lastPath) {
            _push(`<div class="text-[10.5px] text-zinc-400 dark:text-zinc-500 truncate max-w-[180px]"> \u5165\u53E3 ${ssrInterpolate(v.landingPath)}</div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</td><td class="py-2.5 pr-3 whitespace-nowrap text-zinc-600 dark:text-zinc-300"><span>${ssrInterpolate(v.country || "\u672A\u77E5")}</span><span class="text-zinc-300 dark:text-zinc-700 mx-1">\xB7</span><span class="text-zinc-400 dark:text-zinc-500">${ssrInterpolate(unref(getDashboardDeviceLabel)(v.deviceType))}</span></td><td class="py-2.5 pr-3 whitespace-nowrap tabular-nums"><span class="rounded-md bg-zinc-100 dark:bg-white/[0.06] px-1.5 py-0.5 font-mono text-[11px] text-zinc-600 dark:text-zinc-300">${ssrInterpolate(v.pageViews)} PV </span></td><td class="py-2.5 text-right whitespace-nowrap text-zinc-400 dark:text-zinc-500 text-[11px] tabular-nums">${ssrInterpolate(unref(formatDateTime)(v.lastSeenAt))}</td></tr>`);
        });
        _push(`<!--]-->`);
        if (!recentVisitors.value.length) {
          _push(`<tr><td colspan="5" class="py-10 text-center text-zinc-400 dark:text-zinc-500"> \u5F53\u524D\u5468\u671F\u6682\u65E0\u8BBF\u5BA2\u8BB0\u5F55 </td></tr>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</tbody></table></div>`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/dashboard/BottomPanelsGrid.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const DashboardBottomPanelsGrid = Object.assign(_sfc_main$1, { __name: "AdminDashboardBottomPanelsGrid" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "dashboard",
  __ssrInlineRender: true,
  setup(__props) {
    const router = useRouter();
    const selectedRange = ref("today");
    const selectedRangeLabel = computed(() => {
      const opt = DASHBOARD_RANGE_OPTIONS.find((r) => r.value === selectedRange.value);
      return opt ? opt.label : "\u4ECA\u65E5";
    });
    const { data: dashboardData, pending, refresh } = useFetch(
      "/api/admin/dashboard",
      {
        query: computed(() => ({
          range: selectedRange.value
        })),
        server: false,
        lazy: true,
        onResponseError({ response }) {
          if (response.status === 401) router.push("/admin/login");
        }
      },
      "$aL2fRZDo7k"
      /* nuxt-injected */
    );
    const isCommerceActive = computed(() => {
      var _a, _b;
      return Boolean((_b = (_a = dashboardData.value) == null ? void 0 : _a.stats) == null ? void 0 : _b.isCommerceActive);
    });
    const hasPeriodCommerceActivity = computed(() => {
      var _a;
      const stats = (_a = dashboardData.value) == null ? void 0 : _a.stats;
      return Boolean(((stats == null ? void 0 : stats.periodRevenue) || 0) > 0 || ((stats == null ? void 0 : stats.periodOrders) || 0) > 0);
    });
    const livePulse = computed(() => {
      var _a, _b;
      return ((_b = (_a = dashboardData.value) == null ? void 0 : _a.trafficInsights) == null ? void 0 : _b.livePulse) || null;
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o;
      const _component_NuxtLink = __nuxt_component_3$2;
      const _component_UButton = _sfc_main$E;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-[calc(100vh-7.5rem)] flex flex-col gap-5 pb-6" }, _attrs))}><div class="flex flex-col md:flex-row md:items-end justify-between gap-3 shrink-0"><div><div class="flex items-center gap-2.5 flex-wrap"><h1 class="admin-page-title">${ssrInterpolate(_ctx.$t("admin.dashboard.title", "\u7ECF\u8425\u6982\u89C8"))}</h1>`);
      if (livePulse.value) {
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/admin/stats?preset=today",
          class: ["inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium border transition-colors", (livePulse.value.active5mVisitors || 0) > 0 ? "border-emerald-500/25 bg-emerald-500/[0.08] text-emerald-700 dark:text-emerald-300 hover:border-emerald-500/40" : "border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] text-zinc-500 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-white/[0.14]"]
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<span class="relative flex h-1.5 w-1.5"${_scopeId}>`);
              if ((livePulse.value.active5mVisitors || 0) > 0) {
                _push2(`<span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"${_scopeId}></span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<span class="${ssrRenderClass([(livePulse.value.active5mVisitors || 0) > 0 ? "bg-emerald-500" : "bg-zinc-400", "relative inline-flex rounded-full h-1.5 w-1.5"])}"${_scopeId}></span></span><span class="tabular-nums"${_scopeId}>\u5728\u7EBF ${ssrInterpolate(livePulse.value.active5mVisitors || 0)}</span><span class="opacity-65 tabular-nums"${_scopeId}>\xB7 15m ${ssrInterpolate(livePulse.value.active15mVisitors || 0)}</span>`);
            } else {
              return [
                createVNode("span", { class: "relative flex h-1.5 w-1.5" }, [
                  (livePulse.value.active5mVisitors || 0) > 0 ? (openBlock(), createBlock("span", {
                    key: 0,
                    class: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"
                  })) : createCommentVNode("", true),
                  createVNode("span", {
                    class: ["relative inline-flex rounded-full h-1.5 w-1.5", (livePulse.value.active5mVisitors || 0) > 0 ? "bg-emerald-500" : "bg-zinc-400"]
                  }, null, 2)
                ]),
                createVNode("span", { class: "tabular-nums" }, "\u5728\u7EBF " + toDisplayString(livePulse.value.active5mVisitors || 0), 1),
                createVNode("span", { class: "opacity-65 tabular-nums" }, "\xB7 15m " + toDisplayString(livePulse.value.active15mVisitors || 0), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div><p class="admin-page-subtitle">${ssrInterpolate(((_a = unref(dashboardData)) == null ? void 0 : _a.timezone) ? `\u65F6\u533A ${unref(dashboardData).timezone} \xB7 ` : "")} \u6D41\u91CF\u6D1E\u5BDF\u3001\u7528\u6237\u589E\u957F\u3001\u7CFB\u7EDF\u5065\u5EB7\u4E0E\u5B9E\u65F6\u4E1A\u52A1\u52A8\u6001 </p></div><div class="flex items-center gap-2"><div class="admin-segment shrink-0"><!--[-->`);
      ssrRenderList(unref(DASHBOARD_RANGE_OPTIONS), (r) => {
        _push(`<button type="button" class="admin-segment-item"${ssrRenderAttr("data-active", selectedRange.value === r.value)}>${ssrInterpolate(r.label)}</button>`);
      });
      _push(`<!--]--></div>`);
      _push(ssrRenderComponent(_component_UButton, {
        color: "neutral",
        variant: "outline",
        icon: "ph:arrows-clockwise",
        size: "sm",
        loading: unref(pending),
        class: "h-8 w-8 justify-center rounded-lg",
        onClick: () => unref(refresh)()
      }, null, _parent));
      _push(`</div></div>`);
      _push(ssrRenderComponent(DashboardKpiCardsGrid, {
        stats: (_b = unref(dashboardData)) == null ? void 0 : _b.stats,
        "action-items": (_c = unref(dashboardData)) == null ? void 0 : _c.actionItems,
        "selected-range": selectedRange.value,
        "is-commerce-active": isCommerceActive.value
      }, null, _parent));
      _push(`<div class="grid grid-cols-1 xl:grid-cols-[1.65fr_1fr] gap-4">`);
      _push(ssrRenderComponent(DashboardTrendChartCard, {
        chart: (_d = unref(dashboardData)) == null ? void 0 : _d.chart,
        "traffic-insights": (_e = unref(dashboardData)) == null ? void 0 : _e.trafficInsights,
        "selected-range-label": selectedRangeLabel.value,
        "has-period-commerce-activity": hasPeriodCommerceActivity.value,
        pending: unref(pending)
      }, null, _parent));
      _push(ssrRenderComponent(DashboardInsightsMixCard, {
        "traffic-insights": (_f = unref(dashboardData)) == null ? void 0 : _f.trafficInsights,
        "category-mix": (_g = unref(dashboardData)) == null ? void 0 : _g.categoryMix,
        "period-category-mix": (_h = unref(dashboardData)) == null ? void 0 : _h.periodCategoryMix,
        "selected-range": selectedRange.value,
        "selected-range-label": selectedRangeLabel.value,
        "total-revenue": ((_j = (_i = unref(dashboardData)) == null ? void 0 : _i.stats) == null ? void 0 : _j.totalRevenue) || 0,
        currency: (_l = (_k = unref(dashboardData)) == null ? void 0 : _k.stats) == null ? void 0 : _l.currency,
        "is-commerce-active": isCommerceActive.value
      }, null, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(DashboardBottomPanelsGrid, {
        "action-items": (_m = unref(dashboardData)) == null ? void 0 : _m.actionItems,
        "recent-orders": (_n = unref(dashboardData)) == null ? void 0 : _n.recentOrders,
        "traffic-insights": (_o = unref(dashboardData)) == null ? void 0 : _o.trafficInsights,
        "selected-range": selectedRange.value,
        "selected-range-label": selectedRangeLabel.value
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/dashboard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=dashboard-COQaAv_7.mjs.map
