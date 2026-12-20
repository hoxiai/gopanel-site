import { u as useI18n, c as useAdminPermissions, af as useFormatTime, d as useSettings, b as useConfirm, a as useToast, aI as useRequestURL, as as usePagination, _ as _sfc_main$R, e as _sfc_main$X, n as _sfc_main$10, g as _sfc_main$D, a2 as _sfc_main$u, au as _sfc_main$w, i as _sfc_main$L, a1 as _sfc_main$F, h as _sfc_main$E, aJ as _sfc_main$g } from './server.mjs';
import { _ as _sfc_main$2 } from './Switch-NMWJoqUi.mjs';
import { _ as _sfc_main$3 } from './Tooltip-CNTioAmB.mjs';
import { defineComponent, computed, ref, reactive, mergeProps, withCtx, createTextVNode, toDisplayString, createVNode, unref, isRef, withDirectives, vModelText, openBlock, createBlock, createCommentVNode, Fragment, renderList, useModel, watch, withKeys, mergeModels, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderClass, ssrRenderList, ssrRenderAttr, ssrRenderStyle } from 'vue/server-renderer';
import { aF as normalizeShortLinkSlug, aG as isValidShortLinkSlug, aH as validateShortLinkTargetUrl } from '../nitro/nitro.mjs';
import { g as generateQrCodeSvg } from './qrcodeSvg-BjzdfNLt.mjs';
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
import './Kbd-DrSkK6CQ.mjs';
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

const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ShortLinkDetailDrawer",
  __ssrInlineRender: true,
  props: /* @__PURE__ */ mergeModels({
    linkId: {},
    origin: {},
    canEdit: { type: Boolean }
  }, {
    "open": { type: Boolean, ...{ default: false } },
    "openModifiers": {}
  }),
  emits: /* @__PURE__ */ mergeModels(["edit", "changed"], ["update:open"]),
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const open = useModel(__props, "open");
    const { locale } = useI18n();
    const isZh = computed(() => locale.value !== "en" && locale.value !== "ru");
    const { formatDateTime } = useFormatTime();
    const { confirm } = useConfirm();
    const toast = useToast();
    const loading = ref(false);
    const preset = ref("7d");
    const detail = ref(null);
    const includeBots = ref(false);
    const clickSearch = ref("");
    const builderSlot = ref("");
    const builderUtmSource = ref("");
    const {
      page: clickPage,
      pageSize: clickPageSize,
      onPageChange: onClickPageChange
    } = usePagination(20);
    const rangePresets = computed(() => [
      { value: "today", label: isZh.value ? "\u4ECA\u65E5" : "Today" },
      { value: "yesterday", label: isZh.value ? "\u6628\u65E5" : "Yesterday" },
      { value: "7d", label: isZh.value ? "\u8FD1 7 \u5929" : "7 Days" },
      { value: "30d", label: isZh.value ? "\u8FD1 30 \u5929" : "30 Days" },
      { value: "90d", label: isZh.value ? "\u8FD1 90 \u5929" : "90 Days" }
    ]);
    const fullShortUrl = computed(() => {
      var _a;
      if (!((_a = detail.value) == null ? void 0 : _a.link)) return "";
      return `${props.origin}${detail.value.link.shortPath}`;
    });
    const builtCampaignUrl = computed(() => {
      if (!fullShortUrl.value) return "";
      const params = new URLSearchParams();
      if (builderSlot.value.trim()) params.set("slot", builderSlot.value.trim());
      if (builderUtmSource.value.trim()) params.set("utm_source", builderUtmSource.value.trim());
      const qs = params.toString();
      return qs ? `${fullShortUrl.value}?${qs}` : fullShortUrl.value;
    });
    const maxTrendValue = computed(() => {
      var _a;
      const list = ((_a = detail.value) == null ? void 0 : _a.trend) || [];
      return Math.max(1, ...list.map((item) => Math.max(item.totalHits, item.validClicks)));
    });
    const botShareLabel = computed(() => {
      var _a;
      const s = (_a = detail.value) == null ? void 0 : _a.summary;
      if (!s || s.totalHits <= 0) return isZh.value ? "\u5360\u6BD4 0%" : "0% of hits";
      const pct = (s.botClicks / s.totalHits * 100).toFixed(1);
      return isZh.value ? `\u5360\u6BD4 ${pct}%` : `${pct}% of hits`;
    });
    const barHeight = (value, max) => {
      if (value <= 0 || max <= 0) return "0%";
      return `${Math.max(4, Math.round(value / max * 100))}%`;
    };
    const pctWidth = (value, max) => {
      if (value <= 0 || max <= 0) return "0%";
      return `${Math.max(4, Math.round(value / max * 100))}%`;
    };
    const showTrendLabel = (key, total) => {
      var _a;
      if (total <= 12) return true;
      const idx = (((_a = detail.value) == null ? void 0 : _a.trend) || []).findIndex((item) => item.key === key);
      if (idx <= 0 || idx === total - 1) return true;
      const step = total > 45 ? 10 : total > 20 ? 4 : 3;
      return idx % step === 0;
    };
    const statusBadgeColor = (status) => {
      if (status === "active") return "success";
      if (status === "expired") return "warning";
      return "neutral";
    };
    const statusLabel = (status) => {
      if (status === "active") return isZh.value ? "\u542F\u7528\u4E2D" : "Active";
      if (status === "expired") return isZh.value ? "\u5DF2\u8FC7\u671F" : "Expired";
      return isZh.value ? "\u5DF2\u505C\u7528" : "Inactive";
    };
    const copyUrl = async (text) => {
      if (!text) return;
      try {
        await (void 0).clipboard.writeText(text);
        toast.add({
          title: isZh.value ? "\u5DF2\u590D\u5236\u94FE\u63A5" : "Copied to clipboard",
          description: text,
          color: "success"
        });
      } catch {
        toast.add({ title: isZh.value ? "\u590D\u5236\u5931\u8D25" : "Copy failed", color: "error" });
      }
    };
    const fetchDetail = async () => {
      var _a, _b;
      if (!props.linkId) return;
      loading.value = true;
      try {
        const res = await $fetch(`/api/admin/links/${props.linkId}`, {
          query: {
            preset: preset.value,
            clickPage: clickPage.value,
            clickLimit: clickPageSize.value,
            includeBots: includeBots.value ? "1" : "0",
            search: clickSearch.value.trim() || void 0
          }
        });
        detail.value = res;
      } catch (err) {
        const message = err && typeof err === "object" && "data" in err ? String(((_a = err.data) == null ? void 0 : _a.statusMessage) || ((_b = err.data) == null ? void 0 : _b.message) || "") : "";
        toast.add({
          title: isZh.value ? "\u52A0\u8F7D\u8BE6\u60C5\u5931\u8D25" : "Failed to load link analytics",
          description: message || void 0,
          color: "error"
        });
      } finally {
        loading.value = false;
      }
    };
    const selectPreset = (next) => {
      preset.value = next;
      clickPage.value = 1;
      void fetchDetail();
    };
    const onClickFilterChange = () => {
      clickPage.value = 1;
      void fetchDetail();
    };
    const handleClearClicks = async () => {
      if (!props.linkId || !detail.value) return;
      const ok = await confirm({
        title: isZh.value ? "\u6E05\u7A7A\u8BE5\u94FE\u63A5\u70B9\u51FB\u65E5\u5FD7\uFF1F" : "Clear click logs for this link?",
        description: isZh.value ? `\u5C06\u6C38\u4E45\u5220\u9664 /go/${detail.value.link.slug} \u7684\u5168\u90E8\u70B9\u51FB\u660E\u7EC6\u5E76\u91CD\u7F6E\u7D2F\u8BA1\u8BA1\u6570\uFF0C\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002` : `This permanently removes all click records and resets counters for /go/${detail.value.link.slug}.`,
        confirmText: isZh.value ? "\u786E\u8BA4\u6E05\u7A7A" : "Clear",
        confirmColor: "error"
      });
      if (!ok) return;
      try {
        await $fetch("/api/admin/links/cleanup", {
          method: "POST",
          body: { linkId: props.linkId, resetCounters: true }
        });
        toast.add({ title: isZh.value ? "\u70B9\u51FB\u65E5\u5FD7\u5DF2\u6E05\u7A7A" : "Click logs cleared", color: "success" });
        clickPage.value = 1;
        await fetchDetail();
        emit("changed");
      } catch {
        toast.add({ title: isZh.value ? "\u6E05\u7A7A\u5931\u8D25" : "Failed to clear logs", color: "error" });
      }
    };
    watch([open, () => props.linkId], ([isOpen, id]) => {
      if (isOpen && id) {
        clickPage.value = 1;
        clickSearch.value = "";
        builderSlot.value = "";
        builderUtmSource.value = "";
        void fetchDetail();
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_USlideover = _sfc_main$g;
      const _component_UBadge = _sfc_main$R;
      const _component_UButton = _sfc_main$X;
      const _component_UIcon = _sfc_main$10;
      const _component_UInput = _sfc_main$D;
      const _component_UTooltip = _sfc_main$3;
      const _component_USwitch = _sfc_main$2;
      const _component_UPagination = _sfc_main$w;
      _push(ssrRenderComponent(_component_USlideover, mergeProps({
        open: open.value,
        "onUpdate:open": ($event) => open.value = $event,
        side: "right",
        ui: { content: "w-full max-w-4xl" }
      }, _attrs), {
        content: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
          if (_push2) {
            _push2(`<div class="flex h-full flex-col bg-white dark:bg-[#0c0c0e] text-gray-900 dark:text-gray-100"${_scopeId}><div class="flex items-start justify-between gap-4 border-b border-gray-200/80 dark:border-gray-800 px-6 py-4 shrink-0"${_scopeId}><div class="min-w-0 space-y-1"${_scopeId}><div class="flex items-center gap-2 flex-wrap"${_scopeId}><h2 class="text-lg font-bold tracking-tight truncate"${_scopeId}>${ssrInterpolate(((_a = detail.value) == null ? void 0 : _a.link.title) || ((_b = detail.value) == null ? void 0 : _b.link.shortPath) || (isZh.value ? "\u77ED\u94FE\u7EDF\u8BA1\u8BE6\u60C5" : "Short Link Analytics"))}</h2>`);
            if ((_c = detail.value) == null ? void 0 : _c.link) {
              _push2(ssrRenderComponent(_component_UBadge, {
                color: statusBadgeColor(detail.value.link.effectiveStatus),
                variant: "subtle",
                size: "xs"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(statusLabel(detail.value.link.effectiveStatus))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(statusLabel(detail.value.link.effectiveStatus)), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if ((_d = detail.value) == null ? void 0 : _d.link.groupName) {
              _push2(ssrRenderComponent(_component_UBadge, {
                color: "primary",
                variant: "soft",
                size: "xs"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(detail.value.link.groupName)}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(detail.value.link.groupName), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
            if ((_e = detail.value) == null ? void 0 : _e.link) {
              _push2(`<div class="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 flex-wrap"${_scopeId}><code class="font-mono text-purple-600 dark:text-purple-400"${_scopeId}>${ssrInterpolate(fullShortUrl.value)}</code><span${_scopeId}>\u2192</span><a${ssrRenderAttr("href", detail.value.link.targetUrl)} target="_blank" rel="noopener noreferrer" class="truncate max-w-md hover:underline text-gray-600 dark:text-gray-300"${_scopeId}>${ssrInterpolate(detail.value.link.targetUrl)}</a></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="flex items-center gap-1.5 shrink-0"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "outline",
              size: "xs",
              icon: "ph:copy",
              onClick: ($event) => copyUrl(fullShortUrl.value)
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(isZh.value ? "\u590D\u5236\u94FE\u63A5" : "Copy")}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(isZh.value ? "\u590D\u5236\u94FE\u63A5" : "Copy"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            if (((_f = detail.value) == null ? void 0 : _f.link) && __props.canEdit) {
              _push2(ssrRenderComponent(_component_UButton, {
                color: "neutral",
                variant: "outline",
                size: "xs",
                icon: "ph:pencil-simple",
                onClick: ($event) => _ctx.$emit("edit", detail.value.link)
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(isZh.value ? "\u7F16\u8F91" : "Edit")}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(isZh.value ? "\u7F16\u8F91" : "Edit"), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "ghost",
              size: "xs",
              icon: "ph:x-bold",
              onClick: ($event) => open.value = false
            }, null, _parent2, _scopeId));
            _push2(`</div></div><div class="flex-1 overflow-y-auto px-6 py-5 space-y-5"${_scopeId}><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3"${_scopeId}><div class="flex items-center gap-1.5 flex-wrap"${_scopeId}><!--[-->`);
            ssrRenderList(rangePresets.value, (opt) => {
              _push2(ssrRenderComponent(_component_UButton, {
                key: opt.value,
                size: "xs",
                color: preset.value === opt.value ? "primary" : "neutral",
                variant: preset.value === opt.value ? "solid" : "outline",
                onClick: ($event) => selectPreset(opt.value)
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(opt.label)}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(opt.label), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            });
            _push2(`<!--]--></div><div class="flex items-center gap-2"${_scopeId}>`);
            if (__props.canEdit && __props.linkId) {
              _push2(ssrRenderComponent(_component_UButton, {
                size: "xs",
                color: "error",
                variant: "soft",
                icon: "ph:broom",
                onClick: handleClearClicks
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(isZh.value ? "\u6E05\u7A7A\u70B9\u51FB\u65E5\u5FD7" : "Clear Logs")}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(isZh.value ? "\u6E05\u7A7A\u70B9\u51FB\u65E5\u5FD7" : "Clear Logs"), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(ssrRenderComponent(_component_UButton, {
              size: "xs",
              color: "neutral",
              variant: "outline",
              icon: "ph:arrow-clockwise",
              loading: loading.value,
              onClick: fetchDetail
            }, null, _parent2, _scopeId));
            _push2(`</div></div>`);
            if (loading.value && !detail.value) {
              _push2(`<div class="py-16 text-center text-sm text-gray-500"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:spinner",
                class: "w-6 h-6 animate-spin mx-auto mb-2 text-purple-500"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(isZh.value ? "\u6B63\u5728\u52A0\u8F7D\u7EDF\u8BA1\u6570\u636E..." : "Loading analytics...")}</div>`);
            } else if (detail.value) {
              _push2(`<!--[--><div class="grid grid-cols-2 sm:grid-cols-4 gap-3"${_scopeId}><div class="rounded-xl border border-gray-200/80 dark:border-gray-800 bg-gray-50/50 dark:bg-white/[0.02] p-3.5"${_scopeId}><div class="text-xs text-gray-500 dark:text-gray-400"${_scopeId}>${ssrInterpolate(isZh.value ? "\u6709\u6548\u70B9\u51FB\uFF08\u771F\u4EBA\uFF09" : "Valid Clicks")}</div><div class="mt-1 text-2xl font-bold font-mono text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(detail.value.summary.validClicks.toLocaleString())}</div><div class="mt-0.5 text-[11px] text-gray-400"${_scopeId}>${ssrInterpolate(isZh.value ? `\u7D2F\u8BA1\u603B\u6709\u6548 ${detail.value.link.validClicks.toLocaleString()}` : `All-time ${detail.value.link.validClicks.toLocaleString()}`)}</div></div><div class="rounded-xl border border-gray-200/80 dark:border-gray-800 bg-gray-50/50 dark:bg-white/[0.02] p-3.5"${_scopeId}><div class="text-xs text-gray-500 dark:text-gray-400"${_scopeId}>${ssrInterpolate(isZh.value ? "\u72EC\u7ACB\u8BBF\u5BA2 (UV)" : "Unique Visitors")}</div><div class="mt-1 text-2xl font-bold font-mono text-purple-600 dark:text-purple-400"${_scopeId}>${ssrInterpolate(detail.value.summary.uniqueVisitors.toLocaleString())}</div><div class="mt-0.5 text-[11px] text-gray-400"${_scopeId}>${ssrInterpolate(isZh.value ? `\u72EC\u7ACB IP ${detail.value.summary.uniqueIps.toLocaleString()}` : `${detail.value.summary.uniqueIps.toLocaleString()} unique IPs`)}</div></div><div class="rounded-xl border border-gray-200/80 dark:border-gray-800 bg-gray-50/50 dark:bg-white/[0.02] p-3.5"${_scopeId}><div class="text-xs text-gray-500 dark:text-gray-400"${_scopeId}>${ssrInterpolate(isZh.value ? "\u603B\u8BF7\u6C42\u6570" : "Total Hits")}</div><div class="mt-1 text-2xl font-bold font-mono text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(detail.value.summary.totalHits.toLocaleString())}</div><div class="mt-0.5 text-[11px] text-gray-400"${_scopeId}>${ssrInterpolate(isZh.value ? `\u72B6\u6001\u7801 ${detail.value.link.redirectCode}` : `HTTP ${detail.value.link.redirectCode}`)}</div></div><div class="rounded-xl border border-gray-200/80 dark:border-gray-800 bg-gray-50/50 dark:bg-white/[0.02] p-3.5"${_scopeId}><div class="text-xs text-gray-500 dark:text-gray-400"${_scopeId}>${ssrInterpolate(isZh.value ? "\u8FC7\u6EE4\u722C\u866B / \u9884\u53D6" : "Filtered Bots")}</div><div class="mt-1 text-2xl font-bold font-mono text-amber-600 dark:text-amber-400"${_scopeId}>${ssrInterpolate(detail.value.summary.botClicks.toLocaleString())}</div><div class="mt-0.5 text-[11px] text-gray-400"${_scopeId}>${ssrInterpolate(botShareLabel.value)}</div></div></div><div class="rounded-xl border border-purple-200/70 dark:border-purple-900/50 bg-purple-50/40 dark:bg-purple-950/20 p-4 space-y-2.5"${_scopeId}><div class="flex items-center justify-between gap-2"${_scopeId}><div class="flex items-center gap-2 text-xs font-semibold text-purple-700 dark:text-purple-300"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:megaphone-simple-duotone",
                class: "w-4 h-4"
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>${ssrInterpolate(isZh.value ? "\u5E7F\u544A\u4F4D / \u6E20\u9053\u53C2\u6570\u5FEB\u901F\u62FC\u88C5" : "Ad Slot / Campaign Link Builder")}</span></div><span class="text-[11px] text-gray-500 dark:text-gray-400"${_scopeId}>${ssrInterpolate(isZh.value ? "\u6309\u5E7F\u544A\u4F4D\u533A\u5206\u70B9\u51FB\u6548\u679C\uFF0C\u4E92\u4E0D\u5E72\u6270" : "Compare click performance across placements")}</span></div><div class="grid grid-cols-1 sm:grid-cols-3 gap-2"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UInput, {
                modelValue: builderSlot.value,
                "onUpdate:modelValue": ($event) => builderSlot.value = $event,
                size: "xs",
                placeholder: isZh.value ? "\u5E7F\u544A\u4F4D slot\uFF0C\u5982 hero-banner" : "slot e.g. hero-banner"
              }, null, _parent2, _scopeId));
              _push2(ssrRenderComponent(_component_UInput, {
                modelValue: builderUtmSource.value,
                "onUpdate:modelValue": ($event) => builderUtmSource.value = $event,
                size: "xs",
                placeholder: isZh.value ? "utm_source\uFF0C\u5982 wechat / x" : "utm_source e.g. newsletter"
              }, null, _parent2, _scopeId));
              _push2(`<div class="flex items-center gap-1.5"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UButton, {
                size: "xs",
                color: "primary",
                icon: "ph:copy",
                class: "flex-1 justify-center",
                onClick: ($event) => copyUrl(builtCampaignUrl.value)
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(isZh.value ? "\u590D\u5236\u5E26\u53C2\u94FE\u63A5" : "Copy Tagged URL")}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(isZh.value ? "\u590D\u5236\u5E26\u53C2\u94FE\u63A5" : "Copy Tagged URL"), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div></div><div class="text-[11px] font-mono text-gray-600 dark:text-gray-300 break-all bg-white/80 dark:bg-black/30 rounded-lg px-2.5 py-1.5 border border-gray-200/70 dark:border-gray-800"${_scopeId}>${ssrInterpolate(builtCampaignUrl.value)}</div></div><div class="rounded-xl border border-gray-200/80 dark:border-gray-800 p-4 space-y-3"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><h3 class="text-sm font-semibold"${_scopeId}>${ssrInterpolate(isZh.value ? "\u8BBF\u95EE\u8D8B\u52BF" : "Click Trend")} <span class="text-xs font-normal text-gray-400 ml-1"${_scopeId}>(${ssrInterpolate(detail.value.range.timezone)})</span></h3><div class="flex items-center gap-3 text-[11px] text-gray-500"${_scopeId}><span class="inline-flex items-center gap-1"${_scopeId}><span class="w-2.5 h-2.5 rounded-xs bg-purple-500"${_scopeId}></span> ${ssrInterpolate(isZh.value ? "\u6709\u6548\u70B9\u51FB" : "Valid")}</span><span class="inline-flex items-center gap-1"${_scopeId}><span class="w-2.5 h-2.5 rounded-xs bg-gray-300 dark:bg-gray-700"${_scopeId}></span> ${ssrInterpolate(isZh.value ? "\u603B\u8BF7\u6C42" : "Total")}</span></div></div><div class="h-40 flex items-end gap-1 pt-4"${_scopeId}><!--[-->`);
              ssrRenderList(detail.value.trend, (point) => {
                _push2(`<div class="flex-1 min-w-0 h-full flex flex-col justify-end items-center group relative"${_scopeId}><div class="w-full flex-1 flex items-end justify-center gap-0.5"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UTooltip, {
                  text: `${point.label}: ${isZh.value ? "\u6709\u6548" : "Valid"} ${point.validClicks} / ${isZh.value ? "\u603B\u8BA1" : "Total"} ${point.totalHits} / UV ${point.uniqueVisitors}`
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<div class="w-full max-w-[20px] h-full flex items-end relative"${_scopeId2}><div class="w-full rounded-t bg-gray-200 dark:bg-gray-800 transition-all" style="${ssrRenderStyle({ height: barHeight(point.totalHits, maxTrendValue.value) })}"${_scopeId2}></div><div class="w-full rounded-t bg-purple-500 dark:bg-purple-400 absolute bottom-0 left-0 transition-all" style="${ssrRenderStyle({ height: barHeight(point.validClicks, maxTrendValue.value) })}"${_scopeId2}></div></div>`);
                    } else {
                      return [
                        createVNode("div", { class: "w-full max-w-[20px] h-full flex items-end relative" }, [
                          createVNode("div", {
                            class: "w-full rounded-t bg-gray-200 dark:bg-gray-800 transition-all",
                            style: { height: barHeight(point.totalHits, maxTrendValue.value) }
                          }, null, 4),
                          createVNode("div", {
                            class: "w-full rounded-t bg-purple-500 dark:bg-purple-400 absolute bottom-0 left-0 transition-all",
                            style: { height: barHeight(point.validClicks, maxTrendValue.value) }
                          }, null, 4)
                        ])
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</div><span class="mt-1.5 text-[10px] font-mono text-gray-400 truncate max-w-full"${_scopeId}>${ssrInterpolate(showTrendLabel(point.key, detail.value.trend.length) ? point.label : "")}</span></div>`);
              });
              _push2(`<!--]--></div></div><div class="grid grid-cols-1 md:grid-cols-2 gap-4"${_scopeId}><div class="rounded-xl border border-gray-200/80 dark:border-gray-800 p-4 space-y-2.5"${_scopeId}><h3 class="text-sm font-semibold"${_scopeId}>${ssrInterpolate(isZh.value ? "\u6765\u6E90\u9875\u9762 / Referer" : "Top Referrers")}</h3>`);
              if (detail.value.breakdowns.referers.length === 0) {
                _push2(`<div class="text-xs text-gray-400 py-4 text-center"${_scopeId}>${ssrInterpolate(isZh.value ? "\u6682\u65E0\u6570\u636E" : "No data")}</div>`);
              } else {
                _push2(`<div class="space-y-2"${_scopeId}><!--[-->`);
                ssrRenderList(detail.value.breakdowns.referers, (item) => {
                  var _a2;
                  _push2(`<div class="space-y-1"${_scopeId}><div class="flex items-center justify-between gap-2 text-xs"${_scopeId}><span class="truncate text-gray-700 dark:text-gray-300"${ssrRenderAttr("title", item.referer)}${_scopeId}>${ssrInterpolate(item.referer)}</span><span class="font-mono text-gray-500 shrink-0"${_scopeId}>${ssrInterpolate(item.clicks)} <span class="text-[10px] text-gray-400"${_scopeId}>(${ssrInterpolate(item.uniqueVisitors)} UV)</span></span></div><div class="h-1.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden"${_scopeId}><div class="h-full bg-purple-500/80 rounded-full" style="${ssrRenderStyle({ width: pctWidth(item.clicks, ((_a2 = detail.value.breakdowns.referers[0]) == null ? void 0 : _a2.clicks) || 1) })}"${_scopeId}></div></div></div>`);
                });
                _push2(`<!--]--></div>`);
              }
              _push2(`</div><div class="rounded-xl border border-gray-200/80 dark:border-gray-800 p-4 space-y-2.5"${_scopeId}><h3 class="text-sm font-semibold"${_scopeId}>${ssrInterpolate(isZh.value ? "\u5E7F\u544A\u4F4D (slot / pos / utm_content)" : "Placements / Ad Slots")}</h3>`);
              if (detail.value.breakdowns.placements.length === 0) {
                _push2(`<div class="text-xs text-gray-400 py-4 text-center"${_scopeId}>${ssrInterpolate(isZh.value ? "\u6682\u65E0\u5E26 ?slot= \u53C2\u6570\u7684\u70B9\u51FB" : "No ?slot= placement clicks yet")}</div>`);
              } else {
                _push2(`<div class="space-y-2"${_scopeId}><!--[-->`);
                ssrRenderList(detail.value.breakdowns.placements, (item) => {
                  var _a2;
                  _push2(`<div class="space-y-1"${_scopeId}><div class="flex items-center justify-between gap-2 text-xs"${_scopeId}><span class="font-mono truncate text-gray-700 dark:text-gray-300"${_scopeId}>${ssrInterpolate(item.label)}</span><span class="font-mono text-gray-500 shrink-0"${_scopeId}>${ssrInterpolate(item.clicks)} <span class="text-[10px] text-gray-400"${_scopeId}>(${ssrInterpolate(item.uniqueVisitors)} UV)</span></span></div><div class="h-1.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden"${_scopeId}><div class="h-full bg-indigo-500/80 rounded-full" style="${ssrRenderStyle({ width: pctWidth(item.clicks, ((_a2 = detail.value.breakdowns.placements[0]) == null ? void 0 : _a2.clicks) || 1) })}"${_scopeId}></div></div></div>`);
                });
                _push2(`<!--]--></div>`);
              }
              _push2(`</div><div class="rounded-xl border border-gray-200/80 dark:border-gray-800 p-4 space-y-2.5"${_scopeId}><h3 class="text-sm font-semibold"${_scopeId}>${ssrInterpolate(isZh.value ? "\u56FD\u5BB6 / \u5730\u533A\u5206\u5E03" : "Countries / Regions")}</h3>`);
              if (detail.value.breakdowns.countries.length === 0) {
                _push2(`<div class="text-xs text-gray-400 py-4 text-center"${_scopeId}>${ssrInterpolate(isZh.value ? "\u6682\u65E0\u6570\u636E" : "No data")}</div>`);
              } else {
                _push2(`<div class="space-y-1.5"${_scopeId}><!--[-->`);
                ssrRenderList(detail.value.breakdowns.countries, (item) => {
                  _push2(`<div class="flex items-center justify-between text-xs py-0.5"${_scopeId}><span class="text-gray-700 dark:text-gray-300"${_scopeId}>${ssrInterpolate(item.label)}</span><span class="font-mono text-gray-500"${_scopeId}>${ssrInterpolate(item.clicks)}</span></div>`);
                });
                _push2(`<!--]--></div>`);
              }
              _push2(`</div><div class="rounded-xl border border-gray-200/80 dark:border-gray-800 p-4 space-y-3"${_scopeId}><h3 class="text-sm font-semibold"${_scopeId}>${ssrInterpolate(isZh.value ? "\u8BBE\u5907 / \u6D4F\u89C8\u5668 / \u7CFB\u7EDF" : "Devices / Browsers / OS")}</h3>`);
              if (detail.value.breakdowns.devices.length === 0) {
                _push2(`<div class="text-xs text-gray-400 py-4 text-center"${_scopeId}>${ssrInterpolate(isZh.value ? "\u6682\u65E0\u6570\u636E" : "No data")}</div>`);
              } else {
                _push2(`<div class="space-y-2.5"${_scopeId}><div class="flex flex-wrap gap-1.5"${_scopeId}><!--[-->`);
                ssrRenderList(detail.value.breakdowns.devices, (item) => {
                  _push2(ssrRenderComponent(_component_UBadge, {
                    key: `dev-${item.key}`,
                    color: "primary",
                    variant: "subtle",
                    size: "xs"
                  }, {
                    default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                      if (_push3) {
                        _push3(`${ssrInterpolate(item.label)}: ${ssrInterpolate(item.clicks)}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString(item.label) + ": " + toDisplayString(item.clicks), 1)
                        ];
                      }
                    }),
                    _: 2
                  }, _parent2, _scopeId));
                });
                _push2(`<!--]--></div><div class="flex flex-wrap gap-1.5"${_scopeId}><!--[-->`);
                ssrRenderList(detail.value.breakdowns.browsers, (item) => {
                  _push2(ssrRenderComponent(_component_UBadge, {
                    key: `br-${item.key}`,
                    color: "neutral",
                    variant: "subtle",
                    size: "xs"
                  }, {
                    default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                      if (_push3) {
                        _push3(`${ssrInterpolate(item.label)}: ${ssrInterpolate(item.clicks)}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString(item.label) + ": " + toDisplayString(item.clicks), 1)
                        ];
                      }
                    }),
                    _: 2
                  }, _parent2, _scopeId));
                });
                _push2(`<!--]--></div><div class="flex flex-wrap gap-1.5"${_scopeId}><!--[-->`);
                ssrRenderList(detail.value.breakdowns.os, (item) => {
                  _push2(ssrRenderComponent(_component_UBadge, {
                    key: `os-${item.key}`,
                    color: "neutral",
                    variant: "outline",
                    size: "xs"
                  }, {
                    default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                      if (_push3) {
                        _push3(`${ssrInterpolate(item.label)}: ${ssrInterpolate(item.clicks)}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString(item.label) + ": " + toDisplayString(item.clicks), 1)
                        ];
                      }
                    }),
                    _: 2
                  }, _parent2, _scopeId));
                });
                _push2(`<!--]--></div></div>`);
              }
              _push2(`</div></div>`);
              if (detail.value.breakdowns.utmSources.length > 0 || detail.value.breakdowns.bots.length > 0) {
                _push2(`<div class="grid grid-cols-1 md:grid-cols-2 gap-4"${_scopeId}>`);
                if (detail.value.breakdowns.utmSources.length > 0) {
                  _push2(`<div class="rounded-xl border border-gray-200/80 dark:border-gray-800 p-4 space-y-2"${_scopeId}><h3 class="text-sm font-semibold"${_scopeId}>${ssrInterpolate(isZh.value ? "UTM \u6765\u6E90 (utm_source)" : "UTM Sources")}</h3><div class="flex flex-wrap gap-1.5"${_scopeId}><!--[-->`);
                  ssrRenderList(detail.value.breakdowns.utmSources, (item) => {
                    _push2(ssrRenderComponent(_component_UBadge, {
                      key: item.key,
                      color: "success",
                      variant: "subtle",
                      size: "xs"
                    }, {
                      default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                        if (_push3) {
                          _push3(`${ssrInterpolate(item.label)}: ${ssrInterpolate(item.clicks)}`);
                        } else {
                          return [
                            createTextVNode(toDisplayString(item.label) + ": " + toDisplayString(item.clicks), 1)
                          ];
                        }
                      }),
                      _: 2
                    }, _parent2, _scopeId));
                  });
                  _push2(`<!--]--></div></div>`);
                } else {
                  _push2(`<!---->`);
                }
                if (detail.value.breakdowns.bots.length > 0) {
                  _push2(`<div class="rounded-xl border border-gray-200/80 dark:border-gray-800 p-4 space-y-2"${_scopeId}><h3 class="text-sm font-semibold"${_scopeId}>${ssrInterpolate(isZh.value ? "\u5DF2\u62E6\u622A\u722C\u866B / \u9884\u89C8\u6293\u53D6" : "Detected Bots / Previews")}</h3><div class="flex flex-wrap gap-1.5"${_scopeId}><!--[-->`);
                  ssrRenderList(detail.value.breakdowns.bots, (item) => {
                    _push2(ssrRenderComponent(_component_UBadge, {
                      key: item.botName,
                      color: "warning",
                      variant: "subtle",
                      size: "xs"
                    }, {
                      default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                        if (_push3) {
                          _push3(`${ssrInterpolate(item.botName)}: ${ssrInterpolate(item.clicks)}`);
                        } else {
                          return [
                            createTextVNode(toDisplayString(item.botName) + ": " + toDisplayString(item.clicks), 1)
                          ];
                        }
                      }),
                      _: 2
                    }, _parent2, _scopeId));
                  });
                  _push2(`<!--]--></div></div>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<div class="rounded-xl border border-gray-200/80 dark:border-gray-800 overflow-hidden"${_scopeId}><div class="px-4 py-3 border-b border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-gray-50/50 dark:bg-black/20"${_scopeId}><h3 class="text-sm font-semibold"${_scopeId}>${ssrInterpolate(isZh.value ? "\u8BBF\u95EE\u660E\u7EC6\u65E5\u5FD7" : "Click Logs")} <span class="text-xs font-mono font-normal text-gray-400 ml-1"${_scopeId}>(${ssrInterpolate(detail.value.recentClicks.total)})</span></h3><div class="flex items-center gap-2 flex-wrap"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UInput, {
                modelValue: clickSearch.value,
                "onUpdate:modelValue": ($event) => clickSearch.value = $event,
                size: "xs",
                class: "w-48",
                icon: "ph:magnifying-glass",
                placeholder: isZh.value ? "\u641C IP / \u6765\u6E90 / \u5E7F\u544A\u4F4D..." : "Search IP / referer / slot...",
                onKeydown: onClickFilterChange
              }, null, _parent2, _scopeId));
              _push2(`<label class="inline-flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400 cursor-pointer select-none"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_USwitch, {
                modelValue: includeBots.value,
                "onUpdate:modelValue": [($event) => includeBots.value = $event, onClickFilterChange],
                size: "xs"
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>${ssrInterpolate(isZh.value ? "\u663E\u793A\u722C\u866B" : "Show bots")}</span></label></div></div>`);
              if (detail.value.recentClicks.items.length === 0) {
                _push2(`<div class="py-10 text-center text-xs text-gray-400"${_scopeId}>${ssrInterpolate(isZh.value ? "\u8BE5\u65F6\u95F4\u8303\u56F4\u5185\u6682\u65E0\u70B9\u51FB\u8BB0\u5F55" : "No clicks recorded in this range")}</div>`);
              } else {
                _push2(`<div class="overflow-x-auto"${_scopeId}><table class="w-full text-left border-collapse text-xs"${_scopeId}><thead${_scopeId}><tr class="border-b border-gray-100 dark:border-gray-800 text-[11px] text-gray-400 bg-gray-50/40 dark:bg-gray-900/20"${_scopeId}><th class="py-2.5 px-3"${_scopeId}>${ssrInterpolate(isZh.value ? "\u65F6\u95F4" : "Time")}</th><th class="py-2.5 px-3"${_scopeId}>${ssrInterpolate(isZh.value ? "IP / \u5730\u533A" : "IP / Geo")}</th><th class="py-2.5 px-3"${_scopeId}>${ssrInterpolate(isZh.value ? "\u8BBE\u5907 / \u6D4F\u89C8\u5668" : "Device")}</th><th class="py-2.5 px-3"${_scopeId}>${ssrInterpolate(isZh.value ? "\u6765\u6E90\u9875" : "Referrer")}</th><th class="py-2.5 px-3"${_scopeId}>${ssrInterpolate(isZh.value ? "\u5E7F\u544A\u4F4D / UTM" : "Slot / UTM")}</th></tr></thead><tbody class="divide-y divide-gray-100 dark:divide-gray-800/60"${_scopeId}><!--[-->`);
                ssrRenderList(detail.value.recentClicks.items, (click) => {
                  _push2(`<tr class="hover:bg-gray-50/60 dark:hover:bg-white/[0.02]"${_scopeId}><td class="py-2 px-3 whitespace-nowrap font-mono text-[11px] text-gray-500"${_scopeId}><div${_scopeId}>${ssrInterpolate(unref(formatDateTime)(click.createdAt))}</div>`);
                  if (click.isBot) {
                    _push2(ssrRenderComponent(_component_UBadge, {
                      color: "warning",
                      variant: "subtle",
                      size: "xs",
                      class: "mt-0.5"
                    }, {
                      default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                        if (_push3) {
                          _push3(`${ssrInterpolate(click.botName || "Bot")}`);
                        } else {
                          return [
                            createTextVNode(toDisplayString(click.botName || "Bot"), 1)
                          ];
                        }
                      }),
                      _: 2
                    }, _parent2, _scopeId));
                  } else {
                    _push2(`<!---->`);
                  }
                  _push2(`</td><td class="py-2 px-3 whitespace-nowrap"${_scopeId}><div class="font-mono text-gray-800 dark:text-gray-200"${_scopeId}>${ssrInterpolate(click.ip || "-")}</div><div class="text-[11px] text-gray-400"${_scopeId}>${ssrInterpolate([click.country, click.region, click.city].filter(Boolean).join(" \xB7 ") || "-")}</div></td><td class="py-2 px-3 whitespace-nowrap"${_scopeId}><div class="text-gray-700 dark:text-gray-300"${_scopeId}>${ssrInterpolate(click.deviceType || "-")} \xB7 ${ssrInterpolate(click.browser || "-")}</div><div class="text-[11px] text-gray-400"${_scopeId}>${ssrInterpolate(click.os || "-")}</div></td><td class="py-2 px-3 max-w-[200px] truncate text-gray-600 dark:text-gray-300"${ssrRenderAttr("title", click.referer || "")}${_scopeId}>${ssrInterpolate(click.referer || (isZh.value ? "\u76F4\u63A5\u8BBF\u95EE" : "Direct"))}</td><td class="py-2 px-3"${_scopeId}><div class="flex flex-wrap gap-1"${_scopeId}>`);
                  if (click.placement) {
                    _push2(ssrRenderComponent(_component_UBadge, {
                      color: "primary",
                      variant: "soft",
                      size: "xs"
                    }, {
                      default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                        if (_push3) {
                          _push3(` slot: ${ssrInterpolate(click.placement)}`);
                        } else {
                          return [
                            createTextVNode(" slot: " + toDisplayString(click.placement), 1)
                          ];
                        }
                      }),
                      _: 2
                    }, _parent2, _scopeId));
                  } else {
                    _push2(`<!---->`);
                  }
                  if (click.utmSource) {
                    _push2(ssrRenderComponent(_component_UBadge, {
                      color: "success",
                      variant: "subtle",
                      size: "xs"
                    }, {
                      default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                        if (_push3) {
                          _push3(`${ssrInterpolate(click.utmSource)}`);
                          if (click.utmMedium) {
                            _push3(`<!--[-->/${ssrInterpolate(click.utmMedium)}<!--]-->`);
                          } else {
                            _push3(`<!---->`);
                          }
                        } else {
                          return [
                            createTextVNode(toDisplayString(click.utmSource), 1),
                            click.utmMedium ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                              createTextVNode("/" + toDisplayString(click.utmMedium), 1)
                            ], 64)) : createCommentVNode("", true)
                          ];
                        }
                      }),
                      _: 2
                    }, _parent2, _scopeId));
                  } else {
                    _push2(`<!---->`);
                  }
                  if (!click.placement && !click.utmSource) {
                    _push2(`<span class="text-gray-400"${_scopeId}>-</span>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  _push2(`</div></td></tr>`);
                });
                _push2(`<!--]--></tbody></table></div>`);
              }
              if (detail.value.recentClicks.total > unref(clickPageSize)) {
                _push2(`<div class="px-4 py-2.5 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between"${_scopeId}><span class="text-[11px] text-gray-500"${_scopeId}>${ssrInterpolate(isZh.value ? `\u5171 ${detail.value.recentClicks.total} \u6761` : `${detail.value.recentClicks.total} total`)}</span>`);
                _push2(ssrRenderComponent(_component_UPagination, {
                  page: unref(clickPage),
                  "onUpdate:page": [($event) => isRef(clickPage) ? clickPage.value = $event : null, ($event) => unref(onClickPageChange)(fetchDetail)],
                  total: detail.value.recentClicks.total,
                  "items-per-page": unref(clickPageSize),
                  size: "xs"
                }, null, _parent2, _scopeId));
                _push2(`</div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div><!--]-->`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "flex h-full flex-col bg-white dark:bg-[#0c0c0e] text-gray-900 dark:text-gray-100" }, [
                createVNode("div", { class: "flex items-start justify-between gap-4 border-b border-gray-200/80 dark:border-gray-800 px-6 py-4 shrink-0" }, [
                  createVNode("div", { class: "min-w-0 space-y-1" }, [
                    createVNode("div", { class: "flex items-center gap-2 flex-wrap" }, [
                      createVNode("h2", { class: "text-lg font-bold tracking-tight truncate" }, toDisplayString(((_g = detail.value) == null ? void 0 : _g.link.title) || ((_h = detail.value) == null ? void 0 : _h.link.shortPath) || (isZh.value ? "\u77ED\u94FE\u7EDF\u8BA1\u8BE6\u60C5" : "Short Link Analytics")), 1),
                      ((_i = detail.value) == null ? void 0 : _i.link) ? (openBlock(), createBlock(_component_UBadge, {
                        key: 0,
                        color: statusBadgeColor(detail.value.link.effectiveStatus),
                        variant: "subtle",
                        size: "xs"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(statusLabel(detail.value.link.effectiveStatus)), 1)
                        ]),
                        _: 1
                      }, 8, ["color"])) : createCommentVNode("", true),
                      ((_j = detail.value) == null ? void 0 : _j.link.groupName) ? (openBlock(), createBlock(_component_UBadge, {
                        key: 1,
                        color: "primary",
                        variant: "soft",
                        size: "xs"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(detail.value.link.groupName), 1)
                        ]),
                        _: 1
                      })) : createCommentVNode("", true)
                    ]),
                    ((_k = detail.value) == null ? void 0 : _k.link) ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 flex-wrap"
                    }, [
                      createVNode("code", { class: "font-mono text-purple-600 dark:text-purple-400" }, toDisplayString(fullShortUrl.value), 1),
                      createVNode("span", null, "\u2192"),
                      createVNode("a", {
                        href: detail.value.link.targetUrl,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        class: "truncate max-w-md hover:underline text-gray-600 dark:text-gray-300"
                      }, toDisplayString(detail.value.link.targetUrl), 9, ["href"])
                    ])) : createCommentVNode("", true)
                  ]),
                  createVNode("div", { class: "flex items-center gap-1.5 shrink-0" }, [
                    createVNode(_component_UButton, {
                      color: "neutral",
                      variant: "outline",
                      size: "xs",
                      icon: "ph:copy",
                      onClick: ($event) => copyUrl(fullShortUrl.value)
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(isZh.value ? "\u590D\u5236\u94FE\u63A5" : "Copy"), 1)
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    ((_l = detail.value) == null ? void 0 : _l.link) && __props.canEdit ? (openBlock(), createBlock(_component_UButton, {
                      key: 0,
                      color: "neutral",
                      variant: "outline",
                      size: "xs",
                      icon: "ph:pencil-simple",
                      onClick: ($event) => _ctx.$emit("edit", detail.value.link)
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(isZh.value ? "\u7F16\u8F91" : "Edit"), 1)
                      ]),
                      _: 1
                    }, 8, ["onClick"])) : createCommentVNode("", true),
                    createVNode(_component_UButton, {
                      color: "neutral",
                      variant: "ghost",
                      size: "xs",
                      icon: "ph:x-bold",
                      onClick: ($event) => open.value = false
                    }, null, 8, ["onClick"])
                  ])
                ]),
                createVNode("div", { class: "flex-1 overflow-y-auto px-6 py-5 space-y-5" }, [
                  createVNode("div", { class: "flex flex-col sm:flex-row sm:items-center justify-between gap-3" }, [
                    createVNode("div", { class: "flex items-center gap-1.5 flex-wrap" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(rangePresets.value, (opt) => {
                        return openBlock(), createBlock(_component_UButton, {
                          key: opt.value,
                          size: "xs",
                          color: preset.value === opt.value ? "primary" : "neutral",
                          variant: preset.value === opt.value ? "solid" : "outline",
                          onClick: ($event) => selectPreset(opt.value)
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(opt.label), 1)
                          ]),
                          _: 2
                        }, 1032, ["color", "variant", "onClick"]);
                      }), 128))
                    ]),
                    createVNode("div", { class: "flex items-center gap-2" }, [
                      __props.canEdit && __props.linkId ? (openBlock(), createBlock(_component_UButton, {
                        key: 0,
                        size: "xs",
                        color: "error",
                        variant: "soft",
                        icon: "ph:broom",
                        onClick: handleClearClicks
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(isZh.value ? "\u6E05\u7A7A\u70B9\u51FB\u65E5\u5FD7" : "Clear Logs"), 1)
                        ]),
                        _: 1
                      })) : createCommentVNode("", true),
                      createVNode(_component_UButton, {
                        size: "xs",
                        color: "neutral",
                        variant: "outline",
                        icon: "ph:arrow-clockwise",
                        loading: loading.value,
                        onClick: fetchDetail
                      }, null, 8, ["loading"])
                    ])
                  ]),
                  loading.value && !detail.value ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "py-16 text-center text-sm text-gray-500"
                  }, [
                    createVNode(_component_UIcon, {
                      name: "ph:spinner",
                      class: "w-6 h-6 animate-spin mx-auto mb-2 text-purple-500"
                    }),
                    createTextVNode(" " + toDisplayString(isZh.value ? "\u6B63\u5728\u52A0\u8F7D\u7EDF\u8BA1\u6570\u636E..." : "Loading analytics..."), 1)
                  ])) : detail.value ? (openBlock(), createBlock(Fragment, { key: 1 }, [
                    createVNode("div", { class: "grid grid-cols-2 sm:grid-cols-4 gap-3" }, [
                      createVNode("div", { class: "rounded-xl border border-gray-200/80 dark:border-gray-800 bg-gray-50/50 dark:bg-white/[0.02] p-3.5" }, [
                        createVNode("div", { class: "text-xs text-gray-500 dark:text-gray-400" }, toDisplayString(isZh.value ? "\u6709\u6548\u70B9\u51FB\uFF08\u771F\u4EBA\uFF09" : "Valid Clicks"), 1),
                        createVNode("div", { class: "mt-1 text-2xl font-bold font-mono text-gray-900 dark:text-white" }, toDisplayString(detail.value.summary.validClicks.toLocaleString()), 1),
                        createVNode("div", { class: "mt-0.5 text-[11px] text-gray-400" }, toDisplayString(isZh.value ? `\u7D2F\u8BA1\u603B\u6709\u6548 ${detail.value.link.validClicks.toLocaleString()}` : `All-time ${detail.value.link.validClicks.toLocaleString()}`), 1)
                      ]),
                      createVNode("div", { class: "rounded-xl border border-gray-200/80 dark:border-gray-800 bg-gray-50/50 dark:bg-white/[0.02] p-3.5" }, [
                        createVNode("div", { class: "text-xs text-gray-500 dark:text-gray-400" }, toDisplayString(isZh.value ? "\u72EC\u7ACB\u8BBF\u5BA2 (UV)" : "Unique Visitors"), 1),
                        createVNode("div", { class: "mt-1 text-2xl font-bold font-mono text-purple-600 dark:text-purple-400" }, toDisplayString(detail.value.summary.uniqueVisitors.toLocaleString()), 1),
                        createVNode("div", { class: "mt-0.5 text-[11px] text-gray-400" }, toDisplayString(isZh.value ? `\u72EC\u7ACB IP ${detail.value.summary.uniqueIps.toLocaleString()}` : `${detail.value.summary.uniqueIps.toLocaleString()} unique IPs`), 1)
                      ]),
                      createVNode("div", { class: "rounded-xl border border-gray-200/80 dark:border-gray-800 bg-gray-50/50 dark:bg-white/[0.02] p-3.5" }, [
                        createVNode("div", { class: "text-xs text-gray-500 dark:text-gray-400" }, toDisplayString(isZh.value ? "\u603B\u8BF7\u6C42\u6570" : "Total Hits"), 1),
                        createVNode("div", { class: "mt-1 text-2xl font-bold font-mono text-gray-900 dark:text-white" }, toDisplayString(detail.value.summary.totalHits.toLocaleString()), 1),
                        createVNode("div", { class: "mt-0.5 text-[11px] text-gray-400" }, toDisplayString(isZh.value ? `\u72B6\u6001\u7801 ${detail.value.link.redirectCode}` : `HTTP ${detail.value.link.redirectCode}`), 1)
                      ]),
                      createVNode("div", { class: "rounded-xl border border-gray-200/80 dark:border-gray-800 bg-gray-50/50 dark:bg-white/[0.02] p-3.5" }, [
                        createVNode("div", { class: "text-xs text-gray-500 dark:text-gray-400" }, toDisplayString(isZh.value ? "\u8FC7\u6EE4\u722C\u866B / \u9884\u53D6" : "Filtered Bots"), 1),
                        createVNode("div", { class: "mt-1 text-2xl font-bold font-mono text-amber-600 dark:text-amber-400" }, toDisplayString(detail.value.summary.botClicks.toLocaleString()), 1),
                        createVNode("div", { class: "mt-0.5 text-[11px] text-gray-400" }, toDisplayString(botShareLabel.value), 1)
                      ])
                    ]),
                    createVNode("div", { class: "rounded-xl border border-purple-200/70 dark:border-purple-900/50 bg-purple-50/40 dark:bg-purple-950/20 p-4 space-y-2.5" }, [
                      createVNode("div", { class: "flex items-center justify-between gap-2" }, [
                        createVNode("div", { class: "flex items-center gap-2 text-xs font-semibold text-purple-700 dark:text-purple-300" }, [
                          createVNode(_component_UIcon, {
                            name: "ph:megaphone-simple-duotone",
                            class: "w-4 h-4"
                          }),
                          createVNode("span", null, toDisplayString(isZh.value ? "\u5E7F\u544A\u4F4D / \u6E20\u9053\u53C2\u6570\u5FEB\u901F\u62FC\u88C5" : "Ad Slot / Campaign Link Builder"), 1)
                        ]),
                        createVNode("span", { class: "text-[11px] text-gray-500 dark:text-gray-400" }, toDisplayString(isZh.value ? "\u6309\u5E7F\u544A\u4F4D\u533A\u5206\u70B9\u51FB\u6548\u679C\uFF0C\u4E92\u4E0D\u5E72\u6270" : "Compare click performance across placements"), 1)
                      ]),
                      createVNode("div", { class: "grid grid-cols-1 sm:grid-cols-3 gap-2" }, [
                        createVNode(_component_UInput, {
                          modelValue: builderSlot.value,
                          "onUpdate:modelValue": ($event) => builderSlot.value = $event,
                          size: "xs",
                          placeholder: isZh.value ? "\u5E7F\u544A\u4F4D slot\uFF0C\u5982 hero-banner" : "slot e.g. hero-banner"
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"]),
                        createVNode(_component_UInput, {
                          modelValue: builderUtmSource.value,
                          "onUpdate:modelValue": ($event) => builderUtmSource.value = $event,
                          size: "xs",
                          placeholder: isZh.value ? "utm_source\uFF0C\u5982 wechat / x" : "utm_source e.g. newsletter"
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"]),
                        createVNode("div", { class: "flex items-center gap-1.5" }, [
                          createVNode(_component_UButton, {
                            size: "xs",
                            color: "primary",
                            icon: "ph:copy",
                            class: "flex-1 justify-center",
                            onClick: ($event) => copyUrl(builtCampaignUrl.value)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(isZh.value ? "\u590D\u5236\u5E26\u53C2\u94FE\u63A5" : "Copy Tagged URL"), 1)
                            ]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ]),
                      createVNode("div", { class: "text-[11px] font-mono text-gray-600 dark:text-gray-300 break-all bg-white/80 dark:bg-black/30 rounded-lg px-2.5 py-1.5 border border-gray-200/70 dark:border-gray-800" }, toDisplayString(builtCampaignUrl.value), 1)
                    ]),
                    createVNode("div", { class: "rounded-xl border border-gray-200/80 dark:border-gray-800 p-4 space-y-3" }, [
                      createVNode("div", { class: "flex items-center justify-between" }, [
                        createVNode("h3", { class: "text-sm font-semibold" }, [
                          createTextVNode(toDisplayString(isZh.value ? "\u8BBF\u95EE\u8D8B\u52BF" : "Click Trend") + " ", 1),
                          createVNode("span", { class: "text-xs font-normal text-gray-400 ml-1" }, "(" + toDisplayString(detail.value.range.timezone) + ")", 1)
                        ]),
                        createVNode("div", { class: "flex items-center gap-3 text-[11px] text-gray-500" }, [
                          createVNode("span", { class: "inline-flex items-center gap-1" }, [
                            createVNode("span", { class: "w-2.5 h-2.5 rounded-xs bg-purple-500" }),
                            createTextVNode(" " + toDisplayString(isZh.value ? "\u6709\u6548\u70B9\u51FB" : "Valid"), 1)
                          ]),
                          createVNode("span", { class: "inline-flex items-center gap-1" }, [
                            createVNode("span", { class: "w-2.5 h-2.5 rounded-xs bg-gray-300 dark:bg-gray-700" }),
                            createTextVNode(" " + toDisplayString(isZh.value ? "\u603B\u8BF7\u6C42" : "Total"), 1)
                          ])
                        ])
                      ]),
                      createVNode("div", { class: "h-40 flex items-end gap-1 pt-4" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(detail.value.trend, (point) => {
                          return openBlock(), createBlock("div", {
                            key: point.key,
                            class: "flex-1 min-w-0 h-full flex flex-col justify-end items-center group relative"
                          }, [
                            createVNode("div", { class: "w-full flex-1 flex items-end justify-center gap-0.5" }, [
                              createVNode(_component_UTooltip, {
                                text: `${point.label}: ${isZh.value ? "\u6709\u6548" : "Valid"} ${point.validClicks} / ${isZh.value ? "\u603B\u8BA1" : "Total"} ${point.totalHits} / UV ${point.uniqueVisitors}`
                              }, {
                                default: withCtx(() => [
                                  createVNode("div", { class: "w-full max-w-[20px] h-full flex items-end relative" }, [
                                    createVNode("div", {
                                      class: "w-full rounded-t bg-gray-200 dark:bg-gray-800 transition-all",
                                      style: { height: barHeight(point.totalHits, maxTrendValue.value) }
                                    }, null, 4),
                                    createVNode("div", {
                                      class: "w-full rounded-t bg-purple-500 dark:bg-purple-400 absolute bottom-0 left-0 transition-all",
                                      style: { height: barHeight(point.validClicks, maxTrendValue.value) }
                                    }, null, 4)
                                  ])
                                ]),
                                _: 2
                              }, 1032, ["text"])
                            ]),
                            createVNode("span", { class: "mt-1.5 text-[10px] font-mono text-gray-400 truncate max-w-full" }, toDisplayString(showTrendLabel(point.key, detail.value.trend.length) ? point.label : ""), 1)
                          ]);
                        }), 128))
                      ])
                    ]),
                    createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-4" }, [
                      createVNode("div", { class: "rounded-xl border border-gray-200/80 dark:border-gray-800 p-4 space-y-2.5" }, [
                        createVNode("h3", { class: "text-sm font-semibold" }, toDisplayString(isZh.value ? "\u6765\u6E90\u9875\u9762 / Referer" : "Top Referrers"), 1),
                        detail.value.breakdowns.referers.length === 0 ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "text-xs text-gray-400 py-4 text-center"
                        }, toDisplayString(isZh.value ? "\u6682\u65E0\u6570\u636E" : "No data"), 1)) : (openBlock(), createBlock("div", {
                          key: 1,
                          class: "space-y-2"
                        }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(detail.value.breakdowns.referers, (item) => {
                            var _a2;
                            return openBlock(), createBlock("div", {
                              key: item.referer,
                              class: "space-y-1"
                            }, [
                              createVNode("div", { class: "flex items-center justify-between gap-2 text-xs" }, [
                                createVNode("span", {
                                  class: "truncate text-gray-700 dark:text-gray-300",
                                  title: item.referer
                                }, toDisplayString(item.referer), 9, ["title"]),
                                createVNode("span", { class: "font-mono text-gray-500 shrink-0" }, [
                                  createTextVNode(toDisplayString(item.clicks) + " ", 1),
                                  createVNode("span", { class: "text-[10px] text-gray-400" }, "(" + toDisplayString(item.uniqueVisitors) + " UV)", 1)
                                ])
                              ]),
                              createVNode("div", { class: "h-1.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden" }, [
                                createVNode("div", {
                                  class: "h-full bg-purple-500/80 rounded-full",
                                  style: { width: pctWidth(item.clicks, ((_a2 = detail.value.breakdowns.referers[0]) == null ? void 0 : _a2.clicks) || 1) }
                                }, null, 4)
                              ])
                            ]);
                          }), 128))
                        ]))
                      ]),
                      createVNode("div", { class: "rounded-xl border border-gray-200/80 dark:border-gray-800 p-4 space-y-2.5" }, [
                        createVNode("h3", { class: "text-sm font-semibold" }, toDisplayString(isZh.value ? "\u5E7F\u544A\u4F4D (slot / pos / utm_content)" : "Placements / Ad Slots"), 1),
                        detail.value.breakdowns.placements.length === 0 ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "text-xs text-gray-400 py-4 text-center"
                        }, toDisplayString(isZh.value ? "\u6682\u65E0\u5E26 ?slot= \u53C2\u6570\u7684\u70B9\u51FB" : "No ?slot= placement clicks yet"), 1)) : (openBlock(), createBlock("div", {
                          key: 1,
                          class: "space-y-2"
                        }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(detail.value.breakdowns.placements, (item) => {
                            var _a2;
                            return openBlock(), createBlock("div", {
                              key: item.key,
                              class: "space-y-1"
                            }, [
                              createVNode("div", { class: "flex items-center justify-between gap-2 text-xs" }, [
                                createVNode("span", { class: "font-mono truncate text-gray-700 dark:text-gray-300" }, toDisplayString(item.label), 1),
                                createVNode("span", { class: "font-mono text-gray-500 shrink-0" }, [
                                  createTextVNode(toDisplayString(item.clicks) + " ", 1),
                                  createVNode("span", { class: "text-[10px] text-gray-400" }, "(" + toDisplayString(item.uniqueVisitors) + " UV)", 1)
                                ])
                              ]),
                              createVNode("div", { class: "h-1.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden" }, [
                                createVNode("div", {
                                  class: "h-full bg-indigo-500/80 rounded-full",
                                  style: { width: pctWidth(item.clicks, ((_a2 = detail.value.breakdowns.placements[0]) == null ? void 0 : _a2.clicks) || 1) }
                                }, null, 4)
                              ])
                            ]);
                          }), 128))
                        ]))
                      ]),
                      createVNode("div", { class: "rounded-xl border border-gray-200/80 dark:border-gray-800 p-4 space-y-2.5" }, [
                        createVNode("h3", { class: "text-sm font-semibold" }, toDisplayString(isZh.value ? "\u56FD\u5BB6 / \u5730\u533A\u5206\u5E03" : "Countries / Regions"), 1),
                        detail.value.breakdowns.countries.length === 0 ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "text-xs text-gray-400 py-4 text-center"
                        }, toDisplayString(isZh.value ? "\u6682\u65E0\u6570\u636E" : "No data"), 1)) : (openBlock(), createBlock("div", {
                          key: 1,
                          class: "space-y-1.5"
                        }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(detail.value.breakdowns.countries, (item) => {
                            return openBlock(), createBlock("div", {
                              key: item.key,
                              class: "flex items-center justify-between text-xs py-0.5"
                            }, [
                              createVNode("span", { class: "text-gray-700 dark:text-gray-300" }, toDisplayString(item.label), 1),
                              createVNode("span", { class: "font-mono text-gray-500" }, toDisplayString(item.clicks), 1)
                            ]);
                          }), 128))
                        ]))
                      ]),
                      createVNode("div", { class: "rounded-xl border border-gray-200/80 dark:border-gray-800 p-4 space-y-3" }, [
                        createVNode("h3", { class: "text-sm font-semibold" }, toDisplayString(isZh.value ? "\u8BBE\u5907 / \u6D4F\u89C8\u5668 / \u7CFB\u7EDF" : "Devices / Browsers / OS"), 1),
                        detail.value.breakdowns.devices.length === 0 ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "text-xs text-gray-400 py-4 text-center"
                        }, toDisplayString(isZh.value ? "\u6682\u65E0\u6570\u636E" : "No data"), 1)) : (openBlock(), createBlock("div", {
                          key: 1,
                          class: "space-y-2.5"
                        }, [
                          createVNode("div", { class: "flex flex-wrap gap-1.5" }, [
                            (openBlock(true), createBlock(Fragment, null, renderList(detail.value.breakdowns.devices, (item) => {
                              return openBlock(), createBlock(_component_UBadge, {
                                key: `dev-${item.key}`,
                                color: "primary",
                                variant: "subtle",
                                size: "xs"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(item.label) + ": " + toDisplayString(item.clicks), 1)
                                ]),
                                _: 2
                              }, 1024);
                            }), 128))
                          ]),
                          createVNode("div", { class: "flex flex-wrap gap-1.5" }, [
                            (openBlock(true), createBlock(Fragment, null, renderList(detail.value.breakdowns.browsers, (item) => {
                              return openBlock(), createBlock(_component_UBadge, {
                                key: `br-${item.key}`,
                                color: "neutral",
                                variant: "subtle",
                                size: "xs"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(item.label) + ": " + toDisplayString(item.clicks), 1)
                                ]),
                                _: 2
                              }, 1024);
                            }), 128))
                          ]),
                          createVNode("div", { class: "flex flex-wrap gap-1.5" }, [
                            (openBlock(true), createBlock(Fragment, null, renderList(detail.value.breakdowns.os, (item) => {
                              return openBlock(), createBlock(_component_UBadge, {
                                key: `os-${item.key}`,
                                color: "neutral",
                                variant: "outline",
                                size: "xs"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(item.label) + ": " + toDisplayString(item.clicks), 1)
                                ]),
                                _: 2
                              }, 1024);
                            }), 128))
                          ])
                        ]))
                      ])
                    ]),
                    detail.value.breakdowns.utmSources.length > 0 || detail.value.breakdowns.bots.length > 0 ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "grid grid-cols-1 md:grid-cols-2 gap-4"
                    }, [
                      detail.value.breakdowns.utmSources.length > 0 ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "rounded-xl border border-gray-200/80 dark:border-gray-800 p-4 space-y-2"
                      }, [
                        createVNode("h3", { class: "text-sm font-semibold" }, toDisplayString(isZh.value ? "UTM \u6765\u6E90 (utm_source)" : "UTM Sources"), 1),
                        createVNode("div", { class: "flex flex-wrap gap-1.5" }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(detail.value.breakdowns.utmSources, (item) => {
                            return openBlock(), createBlock(_component_UBadge, {
                              key: item.key,
                              color: "success",
                              variant: "subtle",
                              size: "xs"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(item.label) + ": " + toDisplayString(item.clicks), 1)
                              ]),
                              _: 2
                            }, 1024);
                          }), 128))
                        ])
                      ])) : createCommentVNode("", true),
                      detail.value.breakdowns.bots.length > 0 ? (openBlock(), createBlock("div", {
                        key: 1,
                        class: "rounded-xl border border-gray-200/80 dark:border-gray-800 p-4 space-y-2"
                      }, [
                        createVNode("h3", { class: "text-sm font-semibold" }, toDisplayString(isZh.value ? "\u5DF2\u62E6\u622A\u722C\u866B / \u9884\u89C8\u6293\u53D6" : "Detected Bots / Previews"), 1),
                        createVNode("div", { class: "flex flex-wrap gap-1.5" }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(detail.value.breakdowns.bots, (item) => {
                            return openBlock(), createBlock(_component_UBadge, {
                              key: item.botName,
                              color: "warning",
                              variant: "subtle",
                              size: "xs"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(item.botName) + ": " + toDisplayString(item.clicks), 1)
                              ]),
                              _: 2
                            }, 1024);
                          }), 128))
                        ])
                      ])) : createCommentVNode("", true)
                    ])) : createCommentVNode("", true),
                    createVNode("div", { class: "rounded-xl border border-gray-200/80 dark:border-gray-800 overflow-hidden" }, [
                      createVNode("div", { class: "px-4 py-3 border-b border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-gray-50/50 dark:bg-black/20" }, [
                        createVNode("h3", { class: "text-sm font-semibold" }, [
                          createTextVNode(toDisplayString(isZh.value ? "\u8BBF\u95EE\u660E\u7EC6\u65E5\u5FD7" : "Click Logs") + " ", 1),
                          createVNode("span", { class: "text-xs font-mono font-normal text-gray-400 ml-1" }, "(" + toDisplayString(detail.value.recentClicks.total) + ")", 1)
                        ]),
                        createVNode("div", { class: "flex items-center gap-2 flex-wrap" }, [
                          createVNode(_component_UInput, {
                            modelValue: clickSearch.value,
                            "onUpdate:modelValue": ($event) => clickSearch.value = $event,
                            size: "xs",
                            class: "w-48",
                            icon: "ph:magnifying-glass",
                            placeholder: isZh.value ? "\u641C IP / \u6765\u6E90 / \u5E7F\u544A\u4F4D..." : "Search IP / referer / slot...",
                            onKeydown: withKeys(onClickFilterChange, ["enter"])
                          }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"]),
                          createVNode("label", { class: "inline-flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400 cursor-pointer select-none" }, [
                            createVNode(_component_USwitch, {
                              modelValue: includeBots.value,
                              "onUpdate:modelValue": [($event) => includeBots.value = $event, onClickFilterChange],
                              size: "xs"
                            }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                            createVNode("span", null, toDisplayString(isZh.value ? "\u663E\u793A\u722C\u866B" : "Show bots"), 1)
                          ])
                        ])
                      ]),
                      detail.value.recentClicks.items.length === 0 ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "py-10 text-center text-xs text-gray-400"
                      }, toDisplayString(isZh.value ? "\u8BE5\u65F6\u95F4\u8303\u56F4\u5185\u6682\u65E0\u70B9\u51FB\u8BB0\u5F55" : "No clicks recorded in this range"), 1)) : (openBlock(), createBlock("div", {
                        key: 1,
                        class: "overflow-x-auto"
                      }, [
                        createVNode("table", { class: "w-full text-left border-collapse text-xs" }, [
                          createVNode("thead", null, [
                            createVNode("tr", { class: "border-b border-gray-100 dark:border-gray-800 text-[11px] text-gray-400 bg-gray-50/40 dark:bg-gray-900/20" }, [
                              createVNode("th", { class: "py-2.5 px-3" }, toDisplayString(isZh.value ? "\u65F6\u95F4" : "Time"), 1),
                              createVNode("th", { class: "py-2.5 px-3" }, toDisplayString(isZh.value ? "IP / \u5730\u533A" : "IP / Geo"), 1),
                              createVNode("th", { class: "py-2.5 px-3" }, toDisplayString(isZh.value ? "\u8BBE\u5907 / \u6D4F\u89C8\u5668" : "Device"), 1),
                              createVNode("th", { class: "py-2.5 px-3" }, toDisplayString(isZh.value ? "\u6765\u6E90\u9875" : "Referrer"), 1),
                              createVNode("th", { class: "py-2.5 px-3" }, toDisplayString(isZh.value ? "\u5E7F\u544A\u4F4D / UTM" : "Slot / UTM"), 1)
                            ])
                          ]),
                          createVNode("tbody", { class: "divide-y divide-gray-100 dark:divide-gray-800/60" }, [
                            (openBlock(true), createBlock(Fragment, null, renderList(detail.value.recentClicks.items, (click) => {
                              return openBlock(), createBlock("tr", {
                                key: click.id,
                                class: "hover:bg-gray-50/60 dark:hover:bg-white/[0.02]"
                              }, [
                                createVNode("td", { class: "py-2 px-3 whitespace-nowrap font-mono text-[11px] text-gray-500" }, [
                                  createVNode("div", null, toDisplayString(unref(formatDateTime)(click.createdAt)), 1),
                                  click.isBot ? (openBlock(), createBlock(_component_UBadge, {
                                    key: 0,
                                    color: "warning",
                                    variant: "subtle",
                                    size: "xs",
                                    class: "mt-0.5"
                                  }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(click.botName || "Bot"), 1)
                                    ]),
                                    _: 2
                                  }, 1024)) : createCommentVNode("", true)
                                ]),
                                createVNode("td", { class: "py-2 px-3 whitespace-nowrap" }, [
                                  createVNode("div", { class: "font-mono text-gray-800 dark:text-gray-200" }, toDisplayString(click.ip || "-"), 1),
                                  createVNode("div", { class: "text-[11px] text-gray-400" }, toDisplayString([click.country, click.region, click.city].filter(Boolean).join(" \xB7 ") || "-"), 1)
                                ]),
                                createVNode("td", { class: "py-2 px-3 whitespace-nowrap" }, [
                                  createVNode("div", { class: "text-gray-700 dark:text-gray-300" }, toDisplayString(click.deviceType || "-") + " \xB7 " + toDisplayString(click.browser || "-"), 1),
                                  createVNode("div", { class: "text-[11px] text-gray-400" }, toDisplayString(click.os || "-"), 1)
                                ]),
                                createVNode("td", {
                                  class: "py-2 px-3 max-w-[200px] truncate text-gray-600 dark:text-gray-300",
                                  title: click.referer || ""
                                }, toDisplayString(click.referer || (isZh.value ? "\u76F4\u63A5\u8BBF\u95EE" : "Direct")), 9, ["title"]),
                                createVNode("td", { class: "py-2 px-3" }, [
                                  createVNode("div", { class: "flex flex-wrap gap-1" }, [
                                    click.placement ? (openBlock(), createBlock(_component_UBadge, {
                                      key: 0,
                                      color: "primary",
                                      variant: "soft",
                                      size: "xs"
                                    }, {
                                      default: withCtx(() => [
                                        createTextVNode(" slot: " + toDisplayString(click.placement), 1)
                                      ]),
                                      _: 2
                                    }, 1024)) : createCommentVNode("", true),
                                    click.utmSource ? (openBlock(), createBlock(_component_UBadge, {
                                      key: 1,
                                      color: "success",
                                      variant: "subtle",
                                      size: "xs"
                                    }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(click.utmSource), 1),
                                        click.utmMedium ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                                          createTextVNode("/" + toDisplayString(click.utmMedium), 1)
                                        ], 64)) : createCommentVNode("", true)
                                      ]),
                                      _: 2
                                    }, 1024)) : createCommentVNode("", true),
                                    !click.placement && !click.utmSource ? (openBlock(), createBlock("span", {
                                      key: 2,
                                      class: "text-gray-400"
                                    }, "-")) : createCommentVNode("", true)
                                  ])
                                ])
                              ]);
                            }), 128))
                          ])
                        ])
                      ])),
                      detail.value.recentClicks.total > unref(clickPageSize) ? (openBlock(), createBlock("div", {
                        key: 2,
                        class: "px-4 py-2.5 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between"
                      }, [
                        createVNode("span", { class: "text-[11px] text-gray-500" }, toDisplayString(isZh.value ? `\u5171 ${detail.value.recentClicks.total} \u6761` : `${detail.value.recentClicks.total} total`), 1),
                        createVNode(_component_UPagination, {
                          page: unref(clickPage),
                          "onUpdate:page": [($event) => isRef(clickPage) ? clickPage.value = $event : null, ($event) => unref(onClickPageChange)(fetchDetail)],
                          total: detail.value.recentClicks.total,
                          "items-per-page": unref(clickPageSize),
                          size: "xs"
                        }, null, 8, ["page", "onUpdate:page", "total", "items-per-page"])
                      ])) : createCommentVNode("", true)
                    ])
                  ], 64)) : createCommentVNode("", true)
                ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/ShortLinkDetailDrawer.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const ShortLinkDetailDrawer = Object.assign(_sfc_main$1, { __name: "AdminShortLinkDetailDrawer" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "links",
  __ssrInlineRender: true,
  setup(__props) {
    const { locale } = useI18n();
    const isZh = computed(() => locale.value !== "en" && locale.value !== "ru");
    const { hasPerm } = useAdminPermissions();
    const canEdit = computed(() => hasPerm("links:edit"));
    const { formatDateTime, getTimezone, parseDateTimeInTimezone } = useFormatTime();
    const { getSetting } = useSettings();
    const { confirm } = useConfirm();
    const toast = useToast();
    const requestUrl = useRequestURL();
    const siteOrigin = computed(() => {
      const configured = String(getSetting("site_url", "") || "").trim().replace(/\/+$/, "");
      if (configured && /^https?:\/\//i.test(configured)) return configured;
      return requestUrl.origin;
    });
    const activeTab = ref("links");
    const loading = ref(false);
    const links = ref([]);
    const total = ref(0);
    const groups = ref([]);
    const summary = ref({
      totalLinks: 0,
      activeLinks: 0,
      totalClicks: 0,
      validClicks: 0,
      botClicks: 0,
      todayTotalClicks: 0,
      todayValidClicks: 0
    });
    const search = ref("");
    const groupFilter = ref("all");
    const statusFilter = ref("all");
    const sortBy = ref("newest");
    const togglingId = ref(null);
    const {
      page,
      pageSize,
      onPageChange,
      refreshAfterDelete,
      clampPage
    } = usePagination(20);
    const groupFilterOptions = computed(() => [
      { label: isZh.value ? "\u5168\u90E8\u5206\u7EC4" : "All Groups", value: "all" },
      ...groups.value.map((g) => ({ label: g, value: g }))
    ]);
    const statusFilterOptions = computed(() => [
      { label: isZh.value ? "\u5168\u90E8\u72B6\u6001" : "All Status", value: "all" },
      { label: isZh.value ? "\u542F\u7528\u4E2D" : "Active", value: "active" },
      { label: isZh.value ? "\u5DF2\u505C\u7528" : "Inactive", value: "inactive" },
      { label: isZh.value ? "\u5DF2\u8FC7\u671F" : "Expired", value: "expired" }
    ]);
    const sortOptions = computed(() => [
      { label: isZh.value ? "\u6700\u65B0\u521B\u5EFA" : "Newest", value: "newest" },
      { label: isZh.value ? "\u70B9\u51FB\u6700\u591A" : "Most Clicks", value: "clicks" },
      { label: isZh.value ? "\u6700\u8FD1\u8BBF\u95EE" : "Recently Clicked", value: "recent_click" }
    ]);
    const rangePresets = computed(() => [
      { value: "today", label: isZh.value ? "\u4ECA\u65E5" : "Today" },
      { value: "yesterday", label: isZh.value ? "\u6628\u65E5" : "Yesterday" },
      { value: "7d", label: isZh.value ? "\u8FD1 7 \u5929" : "7 Days" },
      { value: "30d", label: isZh.value ? "\u8FD1 30 \u5929" : "30 Days" },
      { value: "90d", label: isZh.value ? "\u8FD1 90 \u5929" : "90 Days" }
    ]);
    const redirectCodeOptions = computed(() => [
      { label: isZh.value ? "302 Found\uFF08\u63A8\u8350\uFF0C\u4E34\u65F6\u8DF3\u8F6C\uFF09" : "302 Found (Recommended)", value: "302" },
      { label: isZh.value ? "307 Temporary Redirect" : "307 Temporary Redirect", value: "307" }
    ]);
    const referrerPolicyOptions = computed(() => [
      { label: isZh.value ? "\u9ED8\u8BA4 (no-referrer-when-downgrade)" : "Default (no-referrer-when-downgrade)", value: "no-referrer-when-downgrade" },
      { label: isZh.value ? "\u4EC5\u4F20\u4E3B\u57DF (origin\uFF0C\u9002\u5408\u5E7F\u544A\u4E3B\u6838\u9A8C\u6765\u6E90)" : "Origin only (origin)", value: "origin" },
      { label: isZh.value ? "\u9690\u85CF\u6765\u6E90 (no-referrer)" : "Hide referrer (no-referrer)", value: "no-referrer" },
      { label: "strict-origin-when-cross-origin", value: "strict-origin-when-cross-origin" }
    ]);
    const groupSuggestions = computed(() => {
      const defaults = isZh.value ? ["\u5E7F\u544A\u6295\u653E", "\u8054\u76DF\u63A8\u5E7F", "\u4E8C\u7EF4\u7801", "\u793E\u5A92\u5F15\u6D41", "\u5408\u4F5C\u5916\u94FE"] : ["ads", "affiliate", "qr", "social", "partner"];
      return Array.from(/* @__PURE__ */ new Set([...groups.value, ...defaults]));
    });
    const overviewLoading = ref(false);
    const overviewPreset = ref("7d");
    const overview = ref(null);
    const maxOverviewTrend = computed(() => {
      var _a;
      const list = ((_a = overview.value) == null ? void 0 : _a.trend) || [];
      return Math.max(1, ...list.map((item) => Math.max(item.totalHits, item.validClicks)));
    });
    const barHeight = (value, max) => {
      if (value <= 0 || max <= 0) return "0%";
      return `${Math.max(4, Math.round(value / max * 100))}%`;
    };
    const showOverviewLabel = (key) => {
      var _a;
      const list = ((_a = overview.value) == null ? void 0 : _a.trend) || [];
      if (list.length <= 12) return true;
      const idx = list.findIndex((item) => item.key === key);
      if (idx <= 0 || idx === list.length - 1) return true;
      const step = list.length > 45 ? 10 : list.length > 20 ? 4 : 3;
      return idx % step === 0;
    };
    const isFormModalOpen = ref(false);
    const editingId = ref(null);
    const saving = ref(false);
    const form = reactive({
      slug: "",
      title: "",
      targetUrl: "",
      groupName: "",
      description: "",
      redirectCode: "302",
      passQuery: false,
      referrerPolicy: "no-referrer-when-downgrade",
      isActive: true,
      expiresAtLocal: ""
    });
    const slugError = computed(() => {
      const raw = form.slug.trim();
      if (!raw) return editingId.value ? isZh.value ? "\u7F16\u8F91\u65F6\u6807\u8BC6\u4E0D\u80FD\u4E3A\u7A7A" : "Slug is required when editing" : "";
      const normalized = normalizeShortLinkSlug(raw);
      if (!isValidShortLinkSlug(normalized)) {
        return isZh.value ? "\u9700\u4E3A 2-64 \u4F4D\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u3001- \u6216 _\uFF0C\u4E14\u4EE5\u5B57\u6BCD\u6216\u6570\u5B57\u5F00\u5934" : "Must be 2-64 chars (a-z, 0-9, -, _), starting with letter/digit";
      }
      return "";
    });
    const targetUrlError = computed(() => {
      const raw = form.targetUrl.trim();
      if (!raw) return "";
      const check = validateShortLinkTargetUrl(raw);
      if (!check.ok) {
        return isZh.value ? "\u8BF7\u8F93\u5165\u5408\u6CD5\u7684 http:// \u6216 https:// \u7F51\u5740" : check.error;
      }
      return "";
    });
    const fillRandomSlug = () => {
      const alphabet = "abcdefghjkmnpqrstuvwxyz23456789";
      let out = "";
      {
        for (let i = 0; i < 6; i++) out += alphabet[Math.floor(Math.random() * alphabet.length)];
      }
      form.slug = out;
    };
    const isoToLocalInput = (iso) => {
      if (!iso) return "";
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return "";
      try {
        const parts = new Intl.DateTimeFormat("en-CA", {
          timeZone: getTimezone(),
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          hourCycle: "h23"
        }).formatToParts(d);
        const get = (type) => {
          var _a;
          return ((_a = parts.find((p) => p.type === type)) == null ? void 0 : _a.value) || "";
        };
        return `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}`;
      } catch {
        return d.toISOString().slice(0, 16);
      }
    };
    const resetForm = () => {
      editingId.value = null;
      form.slug = "";
      form.title = "";
      form.targetUrl = "";
      form.groupName = "";
      form.description = "";
      form.redirectCode = "302";
      form.passQuery = false;
      form.referrerPolicy = "no-referrer-when-downgrade";
      form.isActive = true;
      form.expiresAtLocal = "";
    };
    const openCreateModal = () => {
      resetForm();
      isFormModalOpen.value = true;
    };
    const openEditModal = (item) => {
      editingId.value = item.id;
      form.slug = item.slug;
      form.title = item.title;
      form.targetUrl = item.targetUrl;
      form.groupName = item.groupName;
      form.description = item.description;
      form.redirectCode = item.redirectCode === 307 ? "307" : "302";
      form.passQuery = item.passQuery;
      form.referrerPolicy = item.referrerPolicy;
      form.isActive = item.isActive;
      form.expiresAtLocal = isoToLocalInput(item.expiresAt);
      isFormModalOpen.value = true;
    };
    const openEditModalFromDrawer = (item) => {
      isDetailOpen.value = false;
      openEditModal(item);
    };
    const isQrModalOpen = ref(false);
    const qrLink = ref(null);
    const qrSlot = ref("");
    const qrFullUrl = computed(() => {
      if (!qrLink.value) return "";
      const base = `${siteOrigin.value}${qrLink.value.shortPath}`;
      const slot = qrSlot.value.trim();
      return slot ? `${base}?slot=${encodeURIComponent(slot)}` : base;
    });
    const qrSvgMarkup = computed(() => {
      if (!qrFullUrl.value) return "";
      try {
        return generateQrCodeSvg(qrFullUrl.value, { size: 220, margin: 4 });
      } catch {
        return "";
      }
    });
    const openQrModal = (item) => {
      qrLink.value = item;
      qrSlot.value = "";
      isQrModalOpen.value = true;
    };
    const downloadQrSvg = () => {
      if (!qrSvgMarkup.value || !qrLink.value) return;
      const blob = new Blob([qrSvgMarkup.value], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = (void 0).createElement("a");
      a.href = url;
      a.download = `go-${qrLink.value.slug}${qrSlot.value.trim() ? `-${qrSlot.value.trim()}` : ""}.svg`;
      a.click();
      URL.revokeObjectURL(url);
    };
    const isCleanupModalOpen = ref(false);
    const cleanupRetentionDays = ref(90);
    const cleaningUp = ref(false);
    const isDetailOpen = ref(false);
    const detailLinkId = ref(null);
    const openDetail = (id) => {
      detailLinkId.value = id;
      isDetailOpen.value = true;
    };
    const statusBadgeColor = (status) => {
      if (status === "active") return "success";
      if (status === "expired") return "warning";
      return "neutral";
    };
    const statusLabel = (status) => {
      if (status === "active") return isZh.value ? "\u542F\u7528\u4E2D" : "Active";
      if (status === "expired") return isZh.value ? "\u5DF2\u8FC7\u671F" : "Expired";
      return isZh.value ? "\u5DF2\u505C\u7528" : "Inactive";
    };
    const extractErrorMessage = (err, fallback) => {
      if (err && typeof err === "object") {
        const data = err.data;
        if (data == null ? void 0 : data.statusMessage) return data.statusMessage;
        if (data == null ? void 0 : data.message) return data.message;
        if ("statusMessage" in err && typeof err.statusMessage === "string") {
          return err.statusMessage;
        }
      }
      return fallback;
    };
    const copyText = async (text) => {
      try {
        await (void 0).clipboard.writeText(text);
        toast.add({
          title: isZh.value ? "\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F" : "Copied to clipboard",
          description: text,
          color: "success"
        });
      } catch {
        toast.add({ title: isZh.value ? "\u590D\u5236\u5931\u8D25" : "Copy failed", color: "error" });
      }
    };
    const fetchLinks = async () => {
      loading.value = true;
      try {
        const res = await $fetch("/api/admin/links", {
          query: {
            page: page.value,
            limit: pageSize.value,
            search: search.value.trim() || void 0,
            group: groupFilter.value !== "all" ? groupFilter.value : void 0,
            status: statusFilter.value,
            sort: sortBy.value
          }
        });
        links.value = res.items;
        total.value = res.total;
        groups.value = res.groups;
        summary.value = res.summary;
        if (clampPage(res.total, res.items.length)) {
          await fetchLinks();
        }
      } catch (err) {
        toast.add({
          title: isZh.value ? "\u52A0\u8F7D\u77ED\u94FE\u5217\u8868\u5931\u8D25" : "Failed to load short links",
          description: extractErrorMessage(err, ""),
          color: "error"
        });
      } finally {
        loading.value = false;
      }
    };
    const fetchOverview = async () => {
      overviewLoading.value = true;
      try {
        overview.value = await $fetch("/api/admin/links/overview", {
          query: { preset: overviewPreset.value }
        });
      } catch (err) {
        toast.add({
          title: isZh.value ? "\u52A0\u8F7D\u5168\u5C40\u7EDF\u8BA1\u5931\u8D25" : "Failed to load analytics",
          description: extractErrorMessage(err, ""),
          color: "error"
        });
      } finally {
        overviewLoading.value = false;
      }
    };
    const onFilterChange = () => {
      page.value = 1;
      void fetchLinks();
    };
    const submitForm = async () => {
      if (slugError.value || targetUrlError.value || !form.targetUrl.trim()) return;
      saving.value = true;
      try {
        const expiresAt = form.expiresAtLocal.trim() ? parseDateTimeInTimezone(form.expiresAtLocal.trim()) : null;
        const payload = {
          slug: form.slug.trim() || void 0,
          title: form.title.trim(),
          targetUrl: form.targetUrl.trim(),
          groupName: form.groupName.trim(),
          description: form.description.trim(),
          redirectCode: Number(form.redirectCode),
          passQuery: form.passQuery,
          referrerPolicy: form.referrerPolicy,
          isActive: form.isActive,
          expiresAt
        };
        if (editingId.value) {
          await $fetch(`/api/admin/links/${editingId.value}`, {
            method: "PUT",
            body: payload
          });
          toast.add({ title: isZh.value ? "\u77ED\u94FE\u5DF2\u66F4\u65B0" : "Short link updated", color: "success" });
        } else {
          await $fetch("/api/admin/links", {
            method: "POST",
            body: payload
          });
          toast.add({ title: isZh.value ? "\u77ED\u94FE\u5DF2\u521B\u5EFA" : "Short link created", color: "success" });
        }
        isFormModalOpen.value = false;
        await fetchLinks();
        if (activeTab.value === "overview") void fetchOverview();
      } catch (err) {
        toast.add({
          title: isZh.value ? "\u4FDD\u5B58\u5931\u8D25" : "Save failed",
          description: extractErrorMessage(err, ""),
          color: "error"
        });
      } finally {
        saving.value = false;
      }
    };
    const toggleActive = async (item, nextActive) => {
      togglingId.value = item.id;
      try {
        await $fetch(`/api/admin/links/${item.id}`, {
          method: "PUT",
          body: { isActive: nextActive }
        });
        await fetchLinks();
      } catch (err) {
        toast.add({
          title: isZh.value ? "\u72B6\u6001\u5207\u6362\u5931\u8D25" : "Failed to toggle status",
          description: extractErrorMessage(err, ""),
          color: "error"
        });
      } finally {
        togglingId.value = null;
      }
    };
    const removeLink = async (item) => {
      const ok = await confirm({
        title: isZh.value ? "\u786E\u8BA4\u5220\u9664\u8BE5\u77ED\u94FE\uFF1F" : "Delete this short link?",
        description: isZh.value ? `\u5C06\u6C38\u4E45\u5220\u9664 ${item.shortPath} \u53CA\u5176\u5168\u90E8\u70B9\u51FB\u7EDF\u8BA1\u8BB0\u5F55\uFF0C\u5220\u9664\u540E\u539F\u77ED\u94FE\u5C06\u8FD4\u56DE 404\u3002` : `Permanently deletes ${item.shortPath} and all its click records.`,
        confirmText: isZh.value ? "\u786E\u8BA4\u5220\u9664" : "Delete",
        confirmColor: "error"
      });
      if (!ok) return;
      try {
        await $fetch(`/api/admin/links/${item.id}`, { method: "DELETE" });
        toast.add({ title: isZh.value ? "\u77ED\u94FE\u5DF2\u5220\u9664" : "Short link deleted", color: "success" });
        await refreshAfterDelete(links.value.length, fetchLinks);
      } catch (err) {
        toast.add({
          title: isZh.value ? "\u5220\u9664\u5931\u8D25" : "Delete failed",
          description: extractErrorMessage(err, ""),
          color: "error"
        });
      }
    };
    const submitCleanup = async () => {
      cleaningUp.value = true;
      try {
        await $fetch("/api/admin/links/cleanup", {
          method: "POST",
          body: { retentionDays: cleanupRetentionDays.value }
        });
        toast.add({ title: isZh.value ? "\u5386\u53F2\u70B9\u51FB\u65E5\u5FD7\u5DF2\u6E05\u7406" : "Old click logs cleaned up", color: "success" });
        isCleanupModalOpen.value = false;
        await fetchLinks();
        if (activeTab.value === "overview") void fetchOverview();
      } catch (err) {
        toast.add({
          title: isZh.value ? "\u6E05\u7406\u5931\u8D25" : "Cleanup failed",
          description: extractErrorMessage(err, ""),
          color: "error"
        });
      } finally {
        cleaningUp.value = false;
      }
    };
    const onDetailChanged = () => {
      void fetchLinks();
      if (activeTab.value === "overview") void fetchOverview();
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UBadge = _sfc_main$R;
      const _component_UButton = _sfc_main$X;
      const _component_UIcon = _sfc_main$10;
      const _component_UInput = _sfc_main$D;
      const _component_USelect = _sfc_main$u;
      const _component_USwitch = _sfc_main$2;
      const _component_UTooltip = _sfc_main$3;
      const _component_UPagination = _sfc_main$w;
      const _component_UModal = _sfc_main$L;
      const _component_UFormField = _sfc_main$F;
      const _component_UTextarea = _sfc_main$E;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-5 pb-12" }, _attrs))}><div class="flex flex-col sm:flex-row justify-between sm:items-center gap-3"><div><div class="flex items-center gap-2.5 flex-wrap"><h1 class="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">${ssrInterpolate(isZh.value ? "\u77ED\u94FE\u8DF3\u8F6C\u7BA1\u7406" : "Short Links & Redirects")}</h1>`);
      _push(ssrRenderComponent(_component_UBadge, {
        color: "success",
        variant: "subtle",
        size: "sm",
        class: "font-mono font-semibold"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(isZh.value ? `\u542F\u7528 ${summary.value.activeLinks}` : `${summary.value.activeLinks} active`)}`);
          } else {
            return [
              createTextVNode(toDisplayString(isZh.value ? `\u542F\u7528 ${summary.value.activeLinks}` : `${summary.value.activeLinks} active`), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UBadge, {
        color: "primary",
        variant: "subtle",
        size: "sm",
        class: "font-mono font-semibold"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(isZh.value ? `\u4ECA\u65E5\u6709\u6548 ${summary.value.todayValidClicks}` : `Today ${summary.value.todayValidClicks}`)}`);
          } else {
            return [
              createTextVNode(toDisplayString(isZh.value ? `\u4ECA\u65E5\u6709\u6548 ${summary.value.todayValidClicks}` : `Today ${summary.value.todayValidClicks}`), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><p class="mt-1 text-xs text-gray-500 dark:text-gray-400">${ssrInterpolate(isZh.value ? "\u7EDF\u4E00\u7BA1\u7406 /go/:slug \u81EA\u5B9A\u4E49\u8DF3\u8F6C\u94FE\u63A5\uFF0C\u81EA\u52A8\u7EDF\u8BA1\u6709\u6548\u70B9\u51FB\u3001\u72EC\u7ACB\u8BBF\u5BA2\u3001\u5E7F\u544A\u4F4D\u3001\u6765\u6E90\u4E0E\u5730\u57DF\u5206\u5E03\u3002" : "Manage custom /go/:slug redirects with bot-filtered click, UV, placement, referrer, and geo analytics.")}</p></div><div class="flex items-center gap-2 flex-wrap"><div class="inline-flex rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#121214] p-0.5"><button type="button" class="${ssrRenderClass([activeTab.value === "links" ? "bg-purple-600 text-white shadow-xs" : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white", "px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer"])}">${ssrInterpolate(isZh.value ? "\u94FE\u63A5\u5217\u8868" : "Links")}</button><button type="button" class="${ssrRenderClass([activeTab.value === "overview" ? "bg-purple-600 text-white shadow-xs" : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white", "px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer"])}">${ssrInterpolate(isZh.value ? "\u5168\u5C40\u7EDF\u8BA1" : "Analytics")}</button></div>`);
      _push(ssrRenderComponent(_component_UButton, {
        color: "primary",
        icon: "ph:plus-bold",
        size: "sm",
        class: "rounded-xl",
        disabled: !canEdit.value,
        onClick: openCreateModal
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(isZh.value ? "\u65B0\u5EFA\u77ED\u94FE" : "New Link")}`);
          } else {
            return [
              createTextVNode(toDisplayString(isZh.value ? "\u65B0\u5EFA\u77ED\u94FE" : "New Link"), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UButton, {
        color: "neutral",
        variant: "outline",
        icon: "ph:broom",
        size: "sm",
        class: "rounded-xl",
        disabled: !canEdit.value,
        onClick: ($event) => isCleanupModalOpen.value = true
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(isZh.value ? "\u6E05\u7406\u65E5\u5FD7" : "Cleanup")}`);
          } else {
            return [
              createTextVNode(toDisplayString(isZh.value ? "\u6E05\u7406\u65E5\u5FD7" : "Cleanup"), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UButton, {
        color: "neutral",
        variant: "outline",
        icon: "ph:arrow-clockwise",
        size: "sm",
        class: "rounded-xl",
        loading: activeTab.value === "links" ? loading.value : overviewLoading.value,
        onClick: ($event) => activeTab.value === "links" ? fetchLinks() : fetchOverview()
      }, null, _parent));
      _push(`</div></div><div class="grid grid-cols-2 lg:grid-cols-5 gap-3"><div class="bg-white dark:bg-[#121214] border border-gray-200/80 dark:border-gray-800/70 rounded-xl px-4 py-3.5"><div class="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400"><span>${ssrInterpolate(isZh.value ? "\u94FE\u63A5\u603B\u6570" : "Total Links")}</span>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:link-simple-bold",
        class: "w-4 h-4 text-purple-500"
      }, null, _parent));
      _push(`</div><div class="mt-1.5 flex items-baseline gap-2"><span class="text-2xl font-bold font-mono text-gray-900 dark:text-white">${ssrInterpolate(summary.value.totalLinks)}</span><span class="text-xs text-emerald-600 dark:text-emerald-400 font-mono">${ssrInterpolate(isZh.value ? `${summary.value.activeLinks} \u542F\u7528` : `${summary.value.activeLinks} active`)}</span></div></div><div class="bg-white dark:bg-[#121214] border border-gray-200/80 dark:border-gray-800/70 rounded-xl px-4 py-3.5"><div class="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400"><span>${ssrInterpolate(isZh.value ? "\u7D2F\u8BA1\u6709\u6548\u70B9\u51FB" : "Total Valid Clicks")}</span>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:cursor-click-bold",
        class: "w-4 h-4 text-emerald-500"
      }, null, _parent));
      _push(`</div><div class="mt-1.5 text-2xl font-bold font-mono text-gray-900 dark:text-white">${ssrInterpolate(summary.value.validClicks.toLocaleString())}</div></div><div class="bg-white dark:bg-[#121214] border border-gray-200/80 dark:border-gray-800/70 rounded-xl px-4 py-3.5"><div class="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400"><span>${ssrInterpolate(isZh.value ? "\u4ECA\u65E5\u6709\u6548\u70B9\u51FB" : "Today Valid Clicks")}</span>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:trend-up-bold",
        class: "w-4 h-4 text-indigo-500"
      }, null, _parent));
      _push(`</div><div class="mt-1.5 flex items-baseline gap-2"><span class="text-2xl font-bold font-mono text-purple-600 dark:text-purple-400">${ssrInterpolate(summary.value.todayValidClicks.toLocaleString())}</span><span class="text-[11px] text-gray-400 font-mono">/ ${ssrInterpolate(summary.value.todayTotalClicks)}</span></div></div><div class="bg-white dark:bg-[#121214] border border-gray-200/80 dark:border-gray-800/70 rounded-xl px-4 py-3.5"><div class="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400"><span>${ssrInterpolate(isZh.value ? "\u5DF2\u8FC7\u6EE4\u722C\u866B\u8BF7\u6C42" : "Filtered Bots")}</span>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:robot-bold",
        class: "w-4 h-4 text-amber-500"
      }, null, _parent));
      _push(`</div><div class="mt-1.5 text-2xl font-bold font-mono text-amber-600 dark:text-amber-400">${ssrInterpolate(summary.value.botClicks.toLocaleString())}</div></div><div class="bg-white dark:bg-[#121214] border border-gray-200/80 dark:border-gray-800/70 rounded-xl px-4 py-3.5 col-span-2 lg:col-span-1"><div class="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400"><span>${ssrInterpolate(isZh.value ? "\u94FE\u63A5\u5206\u7EC4" : "Groups")}</span>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:folders-bold",
        class: "w-4 h-4 text-sky-500"
      }, null, _parent));
      _push(`</div><div class="mt-1.5 text-2xl font-bold font-mono text-gray-900 dark:text-white">${ssrInterpolate(groups.value.length)}</div></div></div>`);
      if (activeTab.value === "links") {
        _push(`<div class="bg-white dark:bg-[#121214] border border-gray-200/80 dark:border-gray-800/70 rounded-2xl shadow-xs overflow-hidden"><div class="p-4 border-b border-gray-100 dark:border-gray-800/80 flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-gray-50/50 dark:bg-black/20"><div class="flex items-center gap-2 flex-wrap">`);
        _push(ssrRenderComponent(_component_UInput, {
          modelValue: search.value,
          "onUpdate:modelValue": ($event) => search.value = $event,
          size: "sm",
          class: "w-full sm:w-64",
          icon: "ph:magnifying-glass",
          placeholder: isZh.value ? "\u641C\u7D22 slug / \u540D\u79F0 / \u76EE\u6807\u7F51\u5740..." : "Search slug / title / target URL...",
          onKeydown: onFilterChange
        }, null, _parent));
        _push(ssrRenderComponent(_component_USelect, {
          modelValue: groupFilter.value,
          "onUpdate:modelValue": [($event) => groupFilter.value = $event, onFilterChange],
          items: groupFilterOptions.value,
          size: "sm",
          class: "w-36"
        }, null, _parent));
        _push(ssrRenderComponent(_component_USelect, {
          modelValue: statusFilter.value,
          "onUpdate:modelValue": [($event) => statusFilter.value = $event, onFilterChange],
          items: statusFilterOptions.value,
          size: "sm",
          class: "w-32"
        }, null, _parent));
        _push(ssrRenderComponent(_component_USelect, {
          modelValue: sortBy.value,
          "onUpdate:modelValue": [($event) => sortBy.value = $event, onFilterChange],
          items: sortOptions.value,
          size: "sm",
          class: "w-36"
        }, null, _parent));
        _push(`</div><div class="text-xs text-gray-400 font-mono">${ssrInterpolate(isZh.value ? `\u524D\u7F00\u56FA\u5B9A\uFF1A${siteOrigin.value}/go/:slug` : `Route: ${siteOrigin.value}/go/:slug`)}</div></div>`);
        if (loading.value) {
          _push(`<div class="p-12 text-center text-sm text-gray-500">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:spinner",
            class: "w-6 h-6 animate-spin mx-auto mb-2 text-purple-500"
          }, null, _parent));
          _push(` ${ssrInterpolate(isZh.value ? "\u6B63\u5728\u52A0\u8F7D..." : "Loading...")}</div>`);
        } else if (links.value.length === 0) {
          _push(`<div class="p-14 text-center space-y-3">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:link-simple-duotone",
            class: "w-12 h-12 mx-auto text-gray-300 dark:text-gray-700"
          }, null, _parent));
          _push(`<p class="text-sm font-medium text-gray-700 dark:text-gray-300">${ssrInterpolate(isZh.value ? "\u6682\u65E0\u77ED\u94FE\u8DF3\u8F6C\u89C4\u5219" : "No short links yet")}</p><p class="text-xs text-gray-400 max-w-md mx-auto">${ssrInterpolate(isZh.value ? "\u521B\u5EFA\u81EA\u5B9A\u4E49 /go/:slug \u8DF3\u8F6C\u94FE\u63A5\uFF0C\u7528\u4E8E\u5E7F\u544A\u6295\u653E\u7EDF\u8BA1\u3001\u5916\u94FE\u5F52\u56E0\u3001\u4E8C\u7EF4\u7801\u63A8\u5E7F\u7B49\u573A\u666F\u3002" : "Create custom /go/:slug redirects for ad attribution, affiliate links, and QR campaigns.")}</p>`);
          if (canEdit.value) {
            _push(ssrRenderComponent(_component_UButton, {
              size: "sm",
              color: "primary",
              icon: "ph:plus-bold",
              onClick: openCreateModal
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(isZh.value ? "\u7ACB\u5373\u521B\u5EFA\u7B2C\u4E00\u6761\u77ED\u94FE" : "Create First Short Link")}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(isZh.value ? "\u7ACB\u5373\u521B\u5EFA\u7B2C\u4E00\u6761\u77ED\u94FE" : "Create First Short Link"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent));
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        } else {
          _push(`<div class="overflow-x-auto"><table class="w-full text-left border-collapse"><thead><tr class="border-b border-gray-100 dark:border-gray-800/80 text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 bg-gray-50/40 dark:bg-gray-900/20"><th class="py-3 px-4">${ssrInterpolate(isZh.value ? "\u72B6\u6001" : "Status")}</th><th class="py-3 px-4">${ssrInterpolate(isZh.value ? "\u77ED\u94FE\u8DEF\u5F84 (/go/:slug)" : "Short Link")}</th><th class="py-3 px-4">${ssrInterpolate(isZh.value ? "\u540D\u79F0\u4E0E\u76EE\u6807\u5730\u5740" : "Title & Destination")}</th><th class="py-3 px-4">${ssrInterpolate(isZh.value ? "\u6709\u6548\u70B9\u51FB / \u603B\u8BA1" : "Clicks (Valid / Total)")}</th><th class="py-3 px-4">${ssrInterpolate(isZh.value ? "\u6700\u8FD1\u8BBF\u95EE / \u8FC7\u671F" : "Last Click / Expiry")}</th><th class="py-3 px-4 text-right">${ssrInterpolate(isZh.value ? "\u64CD\u4F5C" : "Actions")}</th></tr></thead><tbody class="divide-y divide-gray-100 dark:divide-gray-800/60 text-xs sm:text-sm"><!--[-->`);
          ssrRenderList(links.value, (item) => {
            _push(`<tr class="hover:bg-gray-50/80 dark:hover:bg-gray-900/30 transition-colors"><td class="py-3 px-4 whitespace-nowrap"><div class="flex items-center gap-2">`);
            _push(ssrRenderComponent(_component_USwitch, {
              "model-value": item.isActive,
              size: "xs",
              disabled: !canEdit.value || togglingId.value === item.id,
              "onUpdate:modelValue": (val) => toggleActive(item, val)
            }, null, _parent));
            _push(ssrRenderComponent(_component_UBadge, {
              color: statusBadgeColor(item.effectiveStatus),
              variant: "subtle",
              size: "xs"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(statusLabel(item.effectiveStatus))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(statusLabel(item.effectiveStatus)), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(`</div></td><td class="py-3 px-4 whitespace-nowrap"><div class="flex items-center gap-1.5"><button type="button" class="font-mono font-semibold text-purple-600 dark:text-purple-400 hover:underline cursor-pointer">${ssrInterpolate(item.shortPath)}</button>`);
            _push(ssrRenderComponent(_component_UTooltip, {
              text: isZh.value ? "\u590D\u5236\u5B8C\u6574\u94FE\u63A5" : "Copy full URL"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(_component_UButton, {
                    size: "xs",
                    color: "neutral",
                    variant: "ghost",
                    icon: "ph:copy",
                    onClick: ($event) => copyText(`${siteOrigin.value}${item.shortPath}`)
                  }, null, _parent2, _scopeId));
                } else {
                  return [
                    createVNode(_component_UButton, {
                      size: "xs",
                      color: "neutral",
                      variant: "ghost",
                      icon: "ph:copy",
                      onClick: ($event) => copyText(`${siteOrigin.value}${item.shortPath}`)
                    }, null, 8, ["onClick"])
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(ssrRenderComponent(_component_UTooltip, {
              text: isZh.value ? "\u65B0\u7A97\u53E3\u6D4B\u8BD5\u8DF3\u8F6C" : "Test redirect"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(_component_UButton, {
                    size: "xs",
                    color: "neutral",
                    variant: "ghost",
                    icon: "ph:arrow-square-out",
                    to: item.shortPath,
                    target: "_blank",
                    external: ""
                  }, null, _parent2, _scopeId));
                } else {
                  return [
                    createVNode(_component_UButton, {
                      size: "xs",
                      color: "neutral",
                      variant: "ghost",
                      icon: "ph:arrow-square-out",
                      to: item.shortPath,
                      target: "_blank",
                      external: ""
                    }, null, 8, ["to"])
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(`</div><div class="mt-0.5 flex items-center gap-1.5">`);
            _push(ssrRenderComponent(_component_UBadge, {
              color: "neutral",
              variant: "outline",
              size: "xs",
              class: "font-mono text-[10px]"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(item.redirectCode)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(item.redirectCode), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
            if (item.passQuery) {
              _push(ssrRenderComponent(_component_UBadge, {
                color: "info",
                variant: "subtle",
                size: "xs",
                class: "text-[10px]"
              }, {
                default: withCtx((_, _push2, _parent2, _scopeId) => {
                  if (_push2) {
                    _push2(`${ssrInterpolate(isZh.value ? "\u900F\u4F20\u53C2\u6570" : "Pass Query")}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(isZh.value ? "\u900F\u4F20\u53C2\u6570" : "Pass Query"), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent));
            } else {
              _push(`<!---->`);
            }
            _push(`</div></td><td class="py-3 px-4 max-w-md"><div class="flex items-center gap-1.5"><span class="font-medium text-gray-900 dark:text-white truncate">${ssrInterpolate(item.title || item.slug)}</span>`);
            if (item.groupName) {
              _push(ssrRenderComponent(_component_UBadge, {
                color: "primary",
                variant: "soft",
                size: "xs",
                class: "shrink-0"
              }, {
                default: withCtx((_, _push2, _parent2, _scopeId) => {
                  if (_push2) {
                    _push2(`${ssrInterpolate(item.groupName)}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(item.groupName), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent));
            } else {
              _push(`<!---->`);
            }
            _push(`</div><div class="mt-0.5 text-xs text-gray-500 dark:text-gray-400 truncate font-mono"${ssrRenderAttr("title", item.targetUrl)}>${ssrInterpolate(item.targetUrl)}</div></td><td class="py-3 px-4 whitespace-nowrap"><button type="button" class="text-left group cursor-pointer"><div class="font-mono font-bold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400">${ssrInterpolate(item.validClicks.toLocaleString())} <span class="text-xs font-normal text-gray-400">/ ${ssrInterpolate(item.totalClicks.toLocaleString())}</span></div>`);
            if (item.botClicks > 0) {
              _push(`<div class="text-[11px] text-amber-600/90 dark:text-amber-400/80 font-mono">${ssrInterpolate(isZh.value ? `\u722C\u866B ${item.botClicks}` : `${item.botClicks} bots`)}</div>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</button></td><td class="py-3 px-4 whitespace-nowrap text-xs text-gray-500 dark:text-gray-400"><div>${ssrInterpolate(item.lastClickedAt ? unref(formatDateTime)(item.lastClickedAt) : isZh.value ? "\u5C1A\u672A\u8BBF\u95EE" : "Never")}</div>`);
            if (item.expiresAt) {
              _push(`<div class="${ssrRenderClass([item.effectiveStatus === "expired" ? "text-amber-600 dark:text-amber-400" : "text-gray-400", "text-[11px] mt-0.5"])}">${ssrInterpolate(isZh.value ? "\u8FC7\u671F\uFF1A" : "Exp: ")}${ssrInterpolate(unref(formatDateTime)(item.expiresAt))}</div>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</td><td class="py-3 px-4 whitespace-nowrap text-right"><div class="inline-flex items-center gap-1">`);
            _push(ssrRenderComponent(_component_UTooltip, {
              text: isZh.value ? "\u67E5\u770B\u7EDF\u8BA1\u4E0E\u660E\u7EC6" : "Analytics & Logs"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(_component_UButton, {
                    size: "xs",
                    color: "primary",
                    variant: "soft",
                    icon: "ph:chart-line-up",
                    onClick: ($event) => openDetail(item.id)
                  }, null, _parent2, _scopeId));
                } else {
                  return [
                    createVNode(_component_UButton, {
                      size: "xs",
                      color: "primary",
                      variant: "soft",
                      icon: "ph:chart-line-up",
                      onClick: ($event) => openDetail(item.id)
                    }, null, 8, ["onClick"])
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(ssrRenderComponent(_component_UTooltip, {
              text: isZh.value ? "\u4E8C\u7EF4\u7801" : "QR Code"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(_component_UButton, {
                    size: "xs",
                    color: "neutral",
                    variant: "ghost",
                    icon: "ph:qr-code",
                    onClick: ($event) => openQrModal(item)
                  }, null, _parent2, _scopeId));
                } else {
                  return [
                    createVNode(_component_UButton, {
                      size: "xs",
                      color: "neutral",
                      variant: "ghost",
                      icon: "ph:qr-code",
                      onClick: ($event) => openQrModal(item)
                    }, null, 8, ["onClick"])
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(ssrRenderComponent(_component_UTooltip, {
              text: isZh.value ? "\u7F16\u8F91" : "Edit"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(_component_UButton, {
                    size: "xs",
                    color: "neutral",
                    variant: "ghost",
                    icon: "ph:pencil-simple",
                    disabled: !canEdit.value,
                    onClick: ($event) => openEditModal(item)
                  }, null, _parent2, _scopeId));
                } else {
                  return [
                    createVNode(_component_UButton, {
                      size: "xs",
                      color: "neutral",
                      variant: "ghost",
                      icon: "ph:pencil-simple",
                      disabled: !canEdit.value,
                      onClick: ($event) => openEditModal(item)
                    }, null, 8, ["disabled", "onClick"])
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(ssrRenderComponent(_component_UTooltip, {
              text: isZh.value ? "\u5220\u9664" : "Delete"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(_component_UButton, {
                    size: "xs",
                    color: "error",
                    variant: "ghost",
                    icon: "ph:trash",
                    disabled: !canEdit.value,
                    onClick: ($event) => removeLink(item)
                  }, null, _parent2, _scopeId));
                } else {
                  return [
                    createVNode(_component_UButton, {
                      size: "xs",
                      color: "error",
                      variant: "ghost",
                      icon: "ph:trash",
                      disabled: !canEdit.value,
                      onClick: ($event) => removeLink(item)
                    }, null, 8, ["disabled", "onClick"])
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(`</div></td></tr>`);
          });
          _push(`<!--]--></tbody></table></div>`);
        }
        if (total.value > 0) {
          _push(`<div class="px-5 py-3 border-t border-gray-100 dark:border-gray-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-gray-500"><span>${ssrInterpolate(isZh.value ? `\u5171 ${total.value} \u6761\u77ED\u94FE \xB7 \u7B2C ${unref(page)} \u9875` : `${total.value} links \xB7 Page ${unref(page)}`)}</span>`);
          _push(ssrRenderComponent(_component_UPagination, {
            page: unref(page),
            "onUpdate:page": [($event) => isRef(page) ? page.value = $event : null, ($event) => unref(onPageChange)(fetchLinks)],
            total: total.value,
            "items-per-page": unref(pageSize)
          }, null, _parent));
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<div class="space-y-4"><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-[#121214] border border-gray-200/80 dark:border-gray-800/70 rounded-2xl p-4"><div class="flex items-center gap-1.5 flex-wrap"><!--[-->`);
        ssrRenderList(rangePresets.value, (opt) => {
          _push(ssrRenderComponent(_component_UButton, {
            key: opt.value,
            size: "xs",
            color: overviewPreset.value === opt.value ? "primary" : "neutral",
            variant: overviewPreset.value === opt.value ? "solid" : "outline",
            onClick: ($event) => {
              overviewPreset.value = opt.value;
              fetchOverview();
            }
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(opt.label)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(opt.label), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></div>`);
        if (overview.value) {
          _push(`<div class="text-xs text-gray-400 font-mono">${ssrInterpolate(overview.value.range.timezone)}</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
        if (overviewLoading.value && !overview.value) {
          _push(`<div class="bg-white dark:bg-[#121214] border border-gray-200/80 dark:border-gray-800/70 rounded-2xl p-14 text-center text-sm text-gray-500">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:spinner",
            class: "w-6 h-6 animate-spin mx-auto mb-2 text-purple-500"
          }, null, _parent));
          _push(` ${ssrInterpolate(isZh.value ? "\u6B63\u5728\u6C47\u603B\u5168\u5C40\u70B9\u51FB\u7EDF\u8BA1..." : "Aggregating click analytics...")}</div>`);
        } else if (overview.value) {
          _push(`<!--[--><div class="grid grid-cols-2 lg:grid-cols-4 gap-3"><div class="bg-white dark:bg-[#121214] border border-gray-200/80 dark:border-gray-800/70 rounded-xl p-4"><div class="text-xs text-gray-500">${ssrInterpolate(isZh.value ? "\u65F6\u6BB5\u6709\u6548\u70B9\u51FB" : "Period Valid Clicks")}</div><div class="mt-1 text-2xl font-bold font-mono text-gray-900 dark:text-white">${ssrInterpolate(overview.value.summary.validClicks.toLocaleString())}</div></div><div class="bg-white dark:bg-[#121214] border border-gray-200/80 dark:border-gray-800/70 rounded-xl p-4"><div class="text-xs text-gray-500">${ssrInterpolate(isZh.value ? "\u72EC\u7ACB\u8BBF\u5BA2 (UV)" : "Unique Visitors")}</div><div class="mt-1 text-2xl font-bold font-mono text-purple-600 dark:text-purple-400">${ssrInterpolate(overview.value.summary.uniqueVisitors.toLocaleString())}</div></div><div class="bg-white dark:bg-[#121214] border border-gray-200/80 dark:border-gray-800/70 rounded-xl p-4"><div class="text-xs text-gray-500">${ssrInterpolate(isZh.value ? "\u72EC\u7ACB IP \u6570" : "Unique IPs")}</div><div class="mt-1 text-2xl font-bold font-mono text-indigo-600 dark:text-indigo-400">${ssrInterpolate(overview.value.summary.uniqueIps.toLocaleString())}</div></div><div class="bg-white dark:bg-[#121214] border border-gray-200/80 dark:border-gray-800/70 rounded-xl p-4"><div class="text-xs text-gray-500">${ssrInterpolate(isZh.value ? "\u8FC7\u6EE4\u722C\u866B / \u603B\u8BF7\u6C42" : "Bots / Total Hits")}</div><div class="mt-1 text-2xl font-bold font-mono text-amber-600 dark:text-amber-400">${ssrInterpolate(overview.value.summary.botClicks.toLocaleString())} <span class="text-xs font-normal text-gray-400">/ ${ssrInterpolate(overview.value.summary.totalHits.toLocaleString())}</span></div></div></div><div class="bg-white dark:bg-[#121214] border border-gray-200/80 dark:border-gray-800/70 rounded-2xl p-5 space-y-3"><div class="flex items-center justify-between"><h2 class="text-sm font-semibold">${ssrInterpolate(isZh.value ? "\u5168\u7AD9\u77ED\u94FE\u70B9\u51FB\u8D8B\u52BF" : "Overall Click Trend")}</h2><div class="flex items-center gap-3 text-[11px] text-gray-500"><span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-xs bg-purple-500"></span> ${ssrInterpolate(isZh.value ? "\u6709\u6548\u70B9\u51FB" : "Valid")}</span><span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-xs bg-gray-300 dark:bg-gray-700"></span> ${ssrInterpolate(isZh.value ? "\u603B\u8BF7\u6C42" : "Total")}</span></div></div><div class="h-44 flex items-end gap-1 pt-4"><!--[-->`);
          ssrRenderList(overview.value.trend, (point) => {
            _push(`<div class="flex-1 min-w-0 h-full flex flex-col justify-end items-center"><div class="w-full flex-1 flex items-end justify-center">`);
            _push(ssrRenderComponent(_component_UTooltip, {
              text: `${point.label}: ${isZh.value ? "\u6709\u6548" : "Valid"} ${point.validClicks} / ${isZh.value ? "\u603B\u8BA1" : "Total"} ${point.totalHits} / UV ${point.uniqueVisitors}`
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`<div class="w-full max-w-[22px] h-full flex items-end relative"${_scopeId}><div class="w-full rounded-t bg-gray-200 dark:bg-gray-800" style="${ssrRenderStyle({ height: barHeight(point.totalHits, maxOverviewTrend.value) })}"${_scopeId}></div><div class="w-full rounded-t bg-purple-500 dark:bg-purple-400 absolute bottom-0 left-0" style="${ssrRenderStyle({ height: barHeight(point.validClicks, maxOverviewTrend.value) })}"${_scopeId}></div></div>`);
                } else {
                  return [
                    createVNode("div", { class: "w-full max-w-[22px] h-full flex items-end relative" }, [
                      createVNode("div", {
                        class: "w-full rounded-t bg-gray-200 dark:bg-gray-800",
                        style: { height: barHeight(point.totalHits, maxOverviewTrend.value) }
                      }, null, 4),
                      createVNode("div", {
                        class: "w-full rounded-t bg-purple-500 dark:bg-purple-400 absolute bottom-0 left-0",
                        style: { height: barHeight(point.validClicks, maxOverviewTrend.value) }
                      }, null, 4)
                    ])
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(`</div><span class="mt-1.5 text-[10px] font-mono text-gray-400 truncate max-w-full">${ssrInterpolate(showOverviewLabel(point.key) ? point.label : "")}</span></div>`);
          });
          _push(`<!--]--></div></div><div class="grid grid-cols-1 lg:grid-cols-2 gap-4"><div class="bg-white dark:bg-[#121214] border border-gray-200/80 dark:border-gray-800/70 rounded-2xl p-5 space-y-3"><h2 class="text-sm font-semibold">${ssrInterpolate(isZh.value ? "\u70ED\u95E8\u8DF3\u8F6C\u94FE\u63A5 Top 15" : "Top Short Links")}</h2>`);
          if (overview.value.topLinks.length === 0) {
            _push(`<div class="py-8 text-center text-xs text-gray-400">${ssrInterpolate(isZh.value ? "\u8BE5\u65F6\u6BB5\u6682\u65E0\u70B9\u51FB\u8BB0\u5F55" : "No clicks in this period")}</div>`);
          } else {
            _push(`<div class="divide-y divide-gray-100 dark:divide-gray-800/60"><!--[-->`);
            ssrRenderList(overview.value.topLinks, (row) => {
              _push(`<button type="button" class="w-full py-2.5 flex items-center justify-between gap-3 text-left hover:bg-gray-50/70 dark:hover:bg-white/[0.02] px-2 -mx-2 rounded-lg transition-colors cursor-pointer"><div class="min-w-0"><div class="flex items-center gap-1.5"><span class="font-mono text-xs font-semibold text-purple-600 dark:text-purple-400">/go/${ssrInterpolate(row.slug)}</span>`);
              if (row.groupName) {
                _push(ssrRenderComponent(_component_UBadge, {
                  color: "primary",
                  variant: "soft",
                  size: "xs"
                }, {
                  default: withCtx((_, _push2, _parent2, _scopeId) => {
                    if (_push2) {
                      _push2(`${ssrInterpolate(row.groupName)}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(row.groupName), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent));
              } else {
                _push(`<!---->`);
              }
              _push(`</div><div class="text-xs text-gray-500 truncate">${ssrInterpolate(row.title || row.targetUrl)}</div></div><div class="text-right shrink-0"><div class="font-mono text-sm font-bold text-gray-900 dark:text-white">${ssrInterpolate(row.validClicks.toLocaleString())}</div><div class="text-[11px] font-mono text-gray-400">${ssrInterpolate(row.uniqueVisitors)} UV</div></div></button>`);
            });
            _push(`<!--]--></div>`);
          }
          _push(`</div><div class="space-y-4"><div class="bg-white dark:bg-[#121214] border border-gray-200/80 dark:border-gray-800/70 rounded-2xl p-5 space-y-2.5"><h2 class="text-sm font-semibold">${ssrInterpolate(isZh.value ? "\u70ED\u95E8\u5E7F\u544A\u4F4D (slot / pos)" : "Top Placements")}</h2>`);
          if (overview.value.breakdowns.placements.length === 0) {
            _push(`<div class="py-4 text-center text-xs text-gray-400">${ssrInterpolate(isZh.value ? "\u6682\u65E0\u5E26 ?slot= \u53C2\u6570\u7684\u70B9\u51FB" : "No ?slot= clicks yet")}</div>`);
          } else {
            _push(`<div class="space-y-2"><!--[-->`);
            ssrRenderList(overview.value.breakdowns.placements, (item) => {
              _push(`<div class="flex items-center justify-between text-xs"><span class="font-mono text-gray-700 dark:text-gray-300 truncate">${ssrInterpolate(item.label)}</span><span class="font-mono text-gray-500">${ssrInterpolate(item.clicks)} (${ssrInterpolate(item.uniqueVisitors)} UV)</span></div>`);
            });
            _push(`<!--]--></div>`);
          }
          _push(`</div><div class="bg-white dark:bg-[#121214] border border-gray-200/80 dark:border-gray-800/70 rounded-2xl p-5 space-y-2.5"><h2 class="text-sm font-semibold">${ssrInterpolate(isZh.value ? "\u70ED\u95E8\u6765\u6E90\u9875 / Referer" : "Top Referrers")}</h2>`);
          if (overview.value.breakdowns.referers.length === 0) {
            _push(`<div class="py-4 text-center text-xs text-gray-400">${ssrInterpolate(isZh.value ? "\u6682\u65E0\u6570\u636E" : "No data")}</div>`);
          } else {
            _push(`<div class="space-y-2"><!--[-->`);
            ssrRenderList(overview.value.breakdowns.referers.slice(0, 8), (item) => {
              _push(`<div class="flex items-center justify-between gap-2 text-xs"><span class="truncate text-gray-700 dark:text-gray-300"${ssrRenderAttr("title", item.referer)}>${ssrInterpolate(item.referer)}</span><span class="font-mono text-gray-500 shrink-0">${ssrInterpolate(item.clicks)}</span></div>`);
            });
            _push(`<!--]--></div>`);
          }
          _push(`</div><div class="bg-white dark:bg-[#121214] border border-gray-200/80 dark:border-gray-800/70 rounded-2xl p-5 space-y-3"><h2 class="text-sm font-semibold">${ssrInterpolate(isZh.value ? "\u5730\u533A\u4E0E\u8BBE\u5907\u5206\u5E03" : "Countries & Devices")}</h2><div class="flex flex-wrap gap-1.5"><!--[-->`);
          ssrRenderList(overview.value.breakdowns.countries.slice(0, 8), (item) => {
            _push(ssrRenderComponent(_component_UBadge, {
              key: `c-${item.key}`,
              color: "neutral",
              variant: "subtle",
              size: "xs"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(item.label)}: ${ssrInterpolate(item.clicks)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(item.label) + ": " + toDisplayString(item.clicks), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
          });
          _push(`<!--]--></div><div class="flex flex-wrap gap-1.5"><!--[-->`);
          ssrRenderList(overview.value.breakdowns.devices, (item) => {
            _push(ssrRenderComponent(_component_UBadge, {
              key: `d-${item.key}`,
              color: "primary",
              variant: "subtle",
              size: "xs"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(item.label)}: ${ssrInterpolate(item.clicks)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(item.label) + ": " + toDisplayString(item.clicks), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
          });
          _push(`<!--]--></div></div></div></div><!--]-->`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      }
      _push(ssrRenderComponent(_component_UModal, {
        open: isFormModalOpen.value,
        "onUpdate:open": ($event) => isFormModalOpen.value = $event,
        ui: { content: "sm:max-w-2xl" }
      }, {
        content: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="p-6 space-y-5 bg-white dark:bg-[#121214] max-h-[90vh] overflow-y-auto"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><h2 class="text-lg font-bold text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(editingId.value ? isZh.value ? "\u7F16\u8F91\u77ED\u94FE\u8DF3\u8F6C" : "Edit Short Link" : isZh.value ? "\u65B0\u5EFA\u77ED\u94FE\u8DF3\u8F6C" : "Create Short Link")}</h2>`);
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "ghost",
              size: "xs",
              icon: "ph:x-bold",
              onClick: ($event) => isFormModalOpen.value = false
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="space-y-4"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UFormField, {
              label: isZh.value ? "\u81EA\u5B9A\u4E49\u77ED\u94FE\u6807\u8BC6 (Slug)" : "Custom Slug",
              description: isZh.value ? "\u652F\u6301 2-64 \u4F4D\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u8FDE\u5B57\u7B26(-)\u4E0E\u4E0B\u5212\u7EBF(_)\uFF0C\u7559\u7A7A\u5219\u81EA\u52A8\u751F\u6210 6 \u4F4D\u77ED\u7801" : "2-64 chars (a-z, 0-9, -, _). Leave blank to auto-generate a 6-char code.",
              error: slugError.value
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex items-center gap-2"${_scopeId2}><div class="flex-1 flex items-center rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-black/30 overflow-hidden focus-within:ring-2 focus-within:ring-purple-500"${_scopeId2}><span class="px-3 py-2 text-xs font-mono text-gray-500 bg-gray-50 dark:bg-white/[0.04] border-r border-gray-200 dark:border-gray-800 select-none"${_scopeId2}> /go/ </span><input${ssrRenderAttr("value", form.slug)} type="text" class="w-full px-3 py-2 text-sm font-mono bg-transparent text-gray-900 dark:text-white outline-none"${ssrRenderAttr("placeholder", isZh.value ? "\u4F8B\u5982\uFF1Aspring-promo\uFF08\u7559\u7A7A\u81EA\u52A8\u751F\u6210\uFF09" : "e.g. spring-promo (optional)")}${_scopeId2}></div>`);
                  _push3(ssrRenderComponent(_component_UButton, {
                    type: "button",
                    size: "sm",
                    color: "neutral",
                    variant: "outline",
                    icon: "ph:shuffle-bold",
                    onClick: fillRandomSlug
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`${ssrInterpolate(isZh.value ? "\u968F\u673A" : "Random")}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString(isZh.value ? "\u968F\u673A" : "Random"), 1)
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(`</div>`);
                  if (form.slug.trim()) {
                    _push3(`<div class="mt-1.5 text-[11px] font-mono text-purple-600 dark:text-purple-400"${_scopeId2}>${ssrInterpolate(isZh.value ? "\u751F\u6210\u5730\u5740\uFF1A" : "URL: ")}${ssrInterpolate(siteOrigin.value)}/go/${ssrInterpolate(form.slug.trim())}</div>`);
                  } else {
                    _push3(`<!---->`);
                  }
                } else {
                  return [
                    createVNode("div", { class: "flex items-center gap-2" }, [
                      createVNode("div", { class: "flex-1 flex items-center rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-black/30 overflow-hidden focus-within:ring-2 focus-within:ring-purple-500" }, [
                        createVNode("span", { class: "px-3 py-2 text-xs font-mono text-gray-500 bg-gray-50 dark:bg-white/[0.04] border-r border-gray-200 dark:border-gray-800 select-none" }, " /go/ "),
                        withDirectives(createVNode("input", {
                          "onUpdate:modelValue": ($event) => form.slug = $event,
                          type: "text",
                          class: "w-full px-3 py-2 text-sm font-mono bg-transparent text-gray-900 dark:text-white outline-none",
                          placeholder: isZh.value ? "\u4F8B\u5982\uFF1Aspring-promo\uFF08\u7559\u7A7A\u81EA\u52A8\u751F\u6210\uFF09" : "e.g. spring-promo (optional)",
                          onInput: ($event) => form.slug = form.slug.toLowerCase().replace(/[^a-z0-9_-]/g, "")
                        }, null, 40, ["onUpdate:modelValue", "placeholder", "onInput"]), [
                          [vModelText, form.slug]
                        ])
                      ]),
                      createVNode(_component_UButton, {
                        type: "button",
                        size: "sm",
                        color: "neutral",
                        variant: "outline",
                        icon: "ph:shuffle-bold",
                        onClick: fillRandomSlug
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(isZh.value ? "\u968F\u673A" : "Random"), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    form.slug.trim() ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "mt-1.5 text-[11px] font-mono text-purple-600 dark:text-purple-400"
                    }, toDisplayString(isZh.value ? "\u751F\u6210\u5730\u5740\uFF1A" : "URL: ") + toDisplayString(siteOrigin.value) + "/go/" + toDisplayString(form.slug.trim()), 1)) : createCommentVNode("", true)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UFormField, {
              label: isZh.value ? "\u76EE\u6807\u7F51\u5740 (Target URL)" : "Destination URL",
              required: "",
              error: targetUrlError.value
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_UInput, {
                    modelValue: form.targetUrl,
                    "onUpdate:modelValue": ($event) => form.targetUrl = $event,
                    class: "w-full font-mono",
                    placeholder: "https://example.com/offer?ref=partner"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_UInput, {
                      modelValue: form.targetUrl,
                      "onUpdate:modelValue": ($event) => form.targetUrl = $event,
                      class: "w-full font-mono",
                      placeholder: "https://example.com/offer?ref=partner"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="grid grid-cols-1 sm:grid-cols-2 gap-3"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UFormField, {
              label: isZh.value ? "\u6807\u9898 / \u6D3B\u52A8\u540D\u79F0" : "Title / Campaign Name"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_UInput, {
                    modelValue: form.title,
                    "onUpdate:modelValue": ($event) => form.title = $event,
                    class: "w-full",
                    placeholder: isZh.value ? "\u4F8B\u5982\uFF1A\u9996\u9875\u9876\u90E8\u5E7F\u544A\u4F4D - \u5408\u4F5C\u5546 A" : "e.g. Hero Banner - Partner A"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_UInput, {
                      modelValue: form.title,
                      "onUpdate:modelValue": ($event) => form.title = $event,
                      class: "w-full",
                      placeholder: isZh.value ? "\u4F8B\u5982\uFF1A\u9996\u9875\u9876\u90E8\u5E7F\u544A\u4F4D - \u5408\u4F5C\u5546 A" : "e.g. Hero Banner - Partner A"
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UFormField, {
              label: isZh.value ? "\u5206\u7EC4\u6807\u7B7E" : "Group"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_UInput, {
                    modelValue: form.groupName,
                    "onUpdate:modelValue": ($event) => form.groupName = $event,
                    class: "w-full",
                    list: "short-link-group-suggestions",
                    placeholder: isZh.value ? "\u4F8B\u5982\uFF1A\u5E7F\u544A\u3001\u8054\u76DF\u3001\u4E8C\u7EF4\u7801\u3001\u793E\u5A92" : "e.g. ads, affiliate, qr, social"
                  }, null, _parent3, _scopeId2));
                  _push3(`<datalist id="short-link-group-suggestions"${_scopeId2}><!--[-->`);
                  ssrRenderList(groupSuggestions.value, (g) => {
                    _push3(`<option${ssrRenderAttr("value", g)}${_scopeId2}></option>`);
                  });
                  _push3(`<!--]--></datalist>`);
                } else {
                  return [
                    createVNode(_component_UInput, {
                      modelValue: form.groupName,
                      "onUpdate:modelValue": ($event) => form.groupName = $event,
                      class: "w-full",
                      list: "short-link-group-suggestions",
                      placeholder: isZh.value ? "\u4F8B\u5982\uFF1A\u5E7F\u544A\u3001\u8054\u76DF\u3001\u4E8C\u7EF4\u7801\u3001\u793E\u5A92" : "e.g. ads, affiliate, qr, social"
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"]),
                    createVNode("datalist", { id: "short-link-group-suggestions" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(groupSuggestions.value, (g) => {
                        return openBlock(), createBlock("option", {
                          key: g,
                          value: g
                        }, null, 8, ["value"]);
                      }), 128))
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><div class="grid grid-cols-1 sm:grid-cols-2 gap-3"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UFormField, {
              label: isZh.value ? "\u91CD\u5B9A\u5411\u72B6\u6001\u7801" : "Redirect HTTP Status",
              description: isZh.value ? "\u7EDF\u8BA1\u7C7B\u94FE\u63A5\u56FA\u5B9A\u7981\u7528 301\uFF0C\u907F\u514D\u6D4F\u89C8\u5668\u6C38\u4E45\u7F13\u5B58\u5BFC\u81F4\u8BA1\u6570\u4E22\u5931" : "301 is intentionally omitted so browsers do not cache away click analytics."
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_USelect, {
                    modelValue: form.redirectCode,
                    "onUpdate:modelValue": ($event) => form.redirectCode = $event,
                    items: redirectCodeOptions.value,
                    class: "w-full"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_USelect, {
                      modelValue: form.redirectCode,
                      "onUpdate:modelValue": ($event) => form.redirectCode = $event,
                      items: redirectCodeOptions.value,
                      class: "w-full"
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "items"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UFormField, {
              label: isZh.value ? "Referrer \u7B56\u7565" : "Referrer Policy"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_USelect, {
                    modelValue: form.referrerPolicy,
                    "onUpdate:modelValue": ($event) => form.referrerPolicy = $event,
                    items: referrerPolicyOptions.value,
                    class: "w-full"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_USelect, {
                      modelValue: form.referrerPolicy,
                      "onUpdate:modelValue": ($event) => form.referrerPolicy = $event,
                      items: referrerPolicyOptions.value,
                      class: "w-full"
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "items"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><div class="grid grid-cols-1 sm:grid-cols-2 gap-3"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UFormField, {
              label: isZh.value ? "\u8FC7\u671F\u65F6\u95F4\uFF08\u9009\u586B\uFF09" : "Expires At (Optional)",
              description: isZh.value ? `\u6309\u7AD9\u70B9\u65F6\u533A\uFF08${unref(getTimezone)()}\uFF09\u751F\u6548` : `Timezone: ${unref(getTimezone)()}`
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_UInput, {
                    modelValue: form.expiresAtLocal,
                    "onUpdate:modelValue": ($event) => form.expiresAtLocal = $event,
                    type: "datetime-local",
                    class: "w-full font-mono"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_UInput, {
                      modelValue: form.expiresAtLocal,
                      "onUpdate:modelValue": ($event) => form.expiresAtLocal = $event,
                      type: "datetime-local",
                      class: "w-full font-mono"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="space-y-2.5 pt-1"${_scopeId}><label class="flex items-center justify-between gap-2 rounded-xl border border-gray-200 dark:border-gray-800 px-3 py-2 cursor-pointer"${_scopeId}><div${_scopeId}><div class="text-xs font-medium"${_scopeId}>${ssrInterpolate(isZh.value ? "\u542F\u7528\u8BE5\u77ED\u94FE" : "Active")}</div><div class="text-[11px] text-gray-400"${_scopeId}>${ssrInterpolate(isZh.value ? "\u5173\u95ED\u540E\u8BBF\u95EE /go/:slug \u8FD4\u56DE 404" : "Returns 404 when disabled")}</div></div>`);
            _push2(ssrRenderComponent(_component_USwitch, {
              modelValue: form.isActive,
              "onUpdate:modelValue": ($event) => form.isActive = $event
            }, null, _parent2, _scopeId));
            _push2(`</label><label class="flex items-center justify-between gap-2 rounded-xl border border-gray-200 dark:border-gray-800 px-3 py-2 cursor-pointer"${_scopeId}><div${_scopeId}><div class="text-xs font-medium"${_scopeId}>${ssrInterpolate(isZh.value ? "\u900F\u4F20\u67E5\u8BE2\u53C2\u6570" : "Forward Query Params")}</div><div class="text-[11px] text-gray-400"${_scopeId}>${ssrInterpolate(isZh.value ? "\u9644\u52A0\u6765\u8DEF query\uFF0C\u4E0D\u8986\u76D6\u76EE\u6807\u94FE\u63A5\u5DF2\u6709\u53C2\u6570" : "Appends incoming query without overriding fixed params")}</div></div>`);
            _push2(ssrRenderComponent(_component_USwitch, {
              modelValue: form.passQuery,
              "onUpdate:modelValue": ($event) => form.passQuery = $event
            }, null, _parent2, _scopeId));
            _push2(`</label></div></div>`);
            _push2(ssrRenderComponent(_component_UFormField, {
              label: isZh.value ? "\u5907\u6CE8\u8BF4\u660E\uFF08\u9009\u586B\uFF09" : "Notes (Optional)"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_UTextarea, {
                    modelValue: form.description,
                    "onUpdate:modelValue": ($event) => form.description = $event,
                    rows: 2,
                    class: "w-full",
                    placeholder: isZh.value ? "\u8BB0\u5F55\u5E7F\u544A\u4E3B\u8054\u7CFB\u65B9\u5F0F\u3001\u7ED3\u7B97\u5468\u671F\u3001\u6295\u653E\u6E20\u9053\u7B49..." : "Partner contact, payout terms, placement notes..."
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_UTextarea, {
                      modelValue: form.description,
                      "onUpdate:modelValue": ($event) => form.description = $event,
                      rows: 2,
                      class: "w-full",
                      placeholder: isZh.value ? "\u8BB0\u5F55\u5E7F\u544A\u4E3B\u8054\u7CFB\u65B9\u5F0F\u3001\u7ED3\u7B97\u5468\u671F\u3001\u6295\u653E\u6E20\u9053\u7B49..." : "Partner contact, payout terms, placement notes..."
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><div class="flex items-center justify-end gap-2 pt-2 border-t border-gray-100 dark:border-gray-800"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "soft",
              onClick: ($event) => isFormModalOpen.value = false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(isZh.value ? "\u53D6\u6D88" : "Cancel")}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(isZh.value ? "\u53D6\u6D88" : "Cancel"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UButton, {
              color: "primary",
              loading: saving.value,
              disabled: Boolean(slugError.value) || Boolean(targetUrlError.value) || !form.targetUrl.trim(),
              onClick: submitForm
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(editingId.value ? isZh.value ? "\u4FDD\u5B58\u4FEE\u6539" : "Save Changes" : isZh.value ? "\u521B\u5EFA\u77ED\u94FE" : "Create Link")}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(editingId.value ? isZh.value ? "\u4FDD\u5B58\u4FEE\u6539" : "Save Changes" : isZh.value ? "\u521B\u5EFA\u77ED\u94FE" : "Create Link"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "p-6 space-y-5 bg-white dark:bg-[#121214] max-h-[90vh] overflow-y-auto" }, [
                createVNode("div", { class: "flex items-center justify-between" }, [
                  createVNode("h2", { class: "text-lg font-bold text-gray-900 dark:text-white" }, toDisplayString(editingId.value ? isZh.value ? "\u7F16\u8F91\u77ED\u94FE\u8DF3\u8F6C" : "Edit Short Link" : isZh.value ? "\u65B0\u5EFA\u77ED\u94FE\u8DF3\u8F6C" : "Create Short Link"), 1),
                  createVNode(_component_UButton, {
                    color: "neutral",
                    variant: "ghost",
                    size: "xs",
                    icon: "ph:x-bold",
                    onClick: ($event) => isFormModalOpen.value = false
                  }, null, 8, ["onClick"])
                ]),
                createVNode("div", { class: "space-y-4" }, [
                  createVNode(_component_UFormField, {
                    label: isZh.value ? "\u81EA\u5B9A\u4E49\u77ED\u94FE\u6807\u8BC6 (Slug)" : "Custom Slug",
                    description: isZh.value ? "\u652F\u6301 2-64 \u4F4D\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u8FDE\u5B57\u7B26(-)\u4E0E\u4E0B\u5212\u7EBF(_)\uFF0C\u7559\u7A7A\u5219\u81EA\u52A8\u751F\u6210 6 \u4F4D\u77ED\u7801" : "2-64 chars (a-z, 0-9, -, _). Leave blank to auto-generate a 6-char code.",
                    error: slugError.value
                  }, {
                    default: withCtx(() => [
                      createVNode("div", { class: "flex items-center gap-2" }, [
                        createVNode("div", { class: "flex-1 flex items-center rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-black/30 overflow-hidden focus-within:ring-2 focus-within:ring-purple-500" }, [
                          createVNode("span", { class: "px-3 py-2 text-xs font-mono text-gray-500 bg-gray-50 dark:bg-white/[0.04] border-r border-gray-200 dark:border-gray-800 select-none" }, " /go/ "),
                          withDirectives(createVNode("input", {
                            "onUpdate:modelValue": ($event) => form.slug = $event,
                            type: "text",
                            class: "w-full px-3 py-2 text-sm font-mono bg-transparent text-gray-900 dark:text-white outline-none",
                            placeholder: isZh.value ? "\u4F8B\u5982\uFF1Aspring-promo\uFF08\u7559\u7A7A\u81EA\u52A8\u751F\u6210\uFF09" : "e.g. spring-promo (optional)",
                            onInput: ($event) => form.slug = form.slug.toLowerCase().replace(/[^a-z0-9_-]/g, "")
                          }, null, 40, ["onUpdate:modelValue", "placeholder", "onInput"]), [
                            [vModelText, form.slug]
                          ])
                        ]),
                        createVNode(_component_UButton, {
                          type: "button",
                          size: "sm",
                          color: "neutral",
                          variant: "outline",
                          icon: "ph:shuffle-bold",
                          onClick: fillRandomSlug
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(isZh.value ? "\u968F\u673A" : "Random"), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      form.slug.trim() ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "mt-1.5 text-[11px] font-mono text-purple-600 dark:text-purple-400"
                      }, toDisplayString(isZh.value ? "\u751F\u6210\u5730\u5740\uFF1A" : "URL: ") + toDisplayString(siteOrigin.value) + "/go/" + toDisplayString(form.slug.trim()), 1)) : createCommentVNode("", true)
                    ]),
                    _: 1
                  }, 8, ["label", "description", "error"]),
                  createVNode(_component_UFormField, {
                    label: isZh.value ? "\u76EE\u6807\u7F51\u5740 (Target URL)" : "Destination URL",
                    required: "",
                    error: targetUrlError.value
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_UInput, {
                        modelValue: form.targetUrl,
                        "onUpdate:modelValue": ($event) => form.targetUrl = $event,
                        class: "w-full font-mono",
                        placeholder: "https://example.com/offer?ref=partner"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label", "error"]),
                  createVNode("div", { class: "grid grid-cols-1 sm:grid-cols-2 gap-3" }, [
                    createVNode(_component_UFormField, {
                      label: isZh.value ? "\u6807\u9898 / \u6D3B\u52A8\u540D\u79F0" : "Title / Campaign Name"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_UInput, {
                          modelValue: form.title,
                          "onUpdate:modelValue": ($event) => form.title = $event,
                          class: "w-full",
                          placeholder: isZh.value ? "\u4F8B\u5982\uFF1A\u9996\u9875\u9876\u90E8\u5E7F\u544A\u4F4D - \u5408\u4F5C\u5546 A" : "e.g. Hero Banner - Partner A"
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    createVNode(_component_UFormField, {
                      label: isZh.value ? "\u5206\u7EC4\u6807\u7B7E" : "Group"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_UInput, {
                          modelValue: form.groupName,
                          "onUpdate:modelValue": ($event) => form.groupName = $event,
                          class: "w-full",
                          list: "short-link-group-suggestions",
                          placeholder: isZh.value ? "\u4F8B\u5982\uFF1A\u5E7F\u544A\u3001\u8054\u76DF\u3001\u4E8C\u7EF4\u7801\u3001\u793E\u5A92" : "e.g. ads, affiliate, qr, social"
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"]),
                        createVNode("datalist", { id: "short-link-group-suggestions" }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(groupSuggestions.value, (g) => {
                            return openBlock(), createBlock("option", {
                              key: g,
                              value: g
                            }, null, 8, ["value"]);
                          }), 128))
                        ])
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ]),
                  createVNode("div", { class: "grid grid-cols-1 sm:grid-cols-2 gap-3" }, [
                    createVNode(_component_UFormField, {
                      label: isZh.value ? "\u91CD\u5B9A\u5411\u72B6\u6001\u7801" : "Redirect HTTP Status",
                      description: isZh.value ? "\u7EDF\u8BA1\u7C7B\u94FE\u63A5\u56FA\u5B9A\u7981\u7528 301\uFF0C\u907F\u514D\u6D4F\u89C8\u5668\u6C38\u4E45\u7F13\u5B58\u5BFC\u81F4\u8BA1\u6570\u4E22\u5931" : "301 is intentionally omitted so browsers do not cache away click analytics."
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_USelect, {
                          modelValue: form.redirectCode,
                          "onUpdate:modelValue": ($event) => form.redirectCode = $event,
                          items: redirectCodeOptions.value,
                          class: "w-full"
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "items"])
                      ]),
                      _: 1
                    }, 8, ["label", "description"]),
                    createVNode(_component_UFormField, {
                      label: isZh.value ? "Referrer \u7B56\u7565" : "Referrer Policy"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_USelect, {
                          modelValue: form.referrerPolicy,
                          "onUpdate:modelValue": ($event) => form.referrerPolicy = $event,
                          items: referrerPolicyOptions.value,
                          class: "w-full"
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "items"])
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ]),
                  createVNode("div", { class: "grid grid-cols-1 sm:grid-cols-2 gap-3" }, [
                    createVNode(_component_UFormField, {
                      label: isZh.value ? "\u8FC7\u671F\u65F6\u95F4\uFF08\u9009\u586B\uFF09" : "Expires At (Optional)",
                      description: isZh.value ? `\u6309\u7AD9\u70B9\u65F6\u533A\uFF08${unref(getTimezone)()}\uFF09\u751F\u6548` : `Timezone: ${unref(getTimezone)()}`
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_UInput, {
                          modelValue: form.expiresAtLocal,
                          "onUpdate:modelValue": ($event) => form.expiresAtLocal = $event,
                          type: "datetime-local",
                          class: "w-full font-mono"
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 1
                    }, 8, ["label", "description"]),
                    createVNode("div", { class: "space-y-2.5 pt-1" }, [
                      createVNode("label", { class: "flex items-center justify-between gap-2 rounded-xl border border-gray-200 dark:border-gray-800 px-3 py-2 cursor-pointer" }, [
                        createVNode("div", null, [
                          createVNode("div", { class: "text-xs font-medium" }, toDisplayString(isZh.value ? "\u542F\u7528\u8BE5\u77ED\u94FE" : "Active"), 1),
                          createVNode("div", { class: "text-[11px] text-gray-400" }, toDisplayString(isZh.value ? "\u5173\u95ED\u540E\u8BBF\u95EE /go/:slug \u8FD4\u56DE 404" : "Returns 404 when disabled"), 1)
                        ]),
                        createVNode(_component_USwitch, {
                          modelValue: form.isActive,
                          "onUpdate:modelValue": ($event) => form.isActive = $event
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      createVNode("label", { class: "flex items-center justify-between gap-2 rounded-xl border border-gray-200 dark:border-gray-800 px-3 py-2 cursor-pointer" }, [
                        createVNode("div", null, [
                          createVNode("div", { class: "text-xs font-medium" }, toDisplayString(isZh.value ? "\u900F\u4F20\u67E5\u8BE2\u53C2\u6570" : "Forward Query Params"), 1),
                          createVNode("div", { class: "text-[11px] text-gray-400" }, toDisplayString(isZh.value ? "\u9644\u52A0\u6765\u8DEF query\uFF0C\u4E0D\u8986\u76D6\u76EE\u6807\u94FE\u63A5\u5DF2\u6709\u53C2\u6570" : "Appends incoming query without overriding fixed params"), 1)
                        ]),
                        createVNode(_component_USwitch, {
                          modelValue: form.passQuery,
                          "onUpdate:modelValue": ($event) => form.passQuery = $event
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ])
                    ])
                  ]),
                  createVNode(_component_UFormField, {
                    label: isZh.value ? "\u5907\u6CE8\u8BF4\u660E\uFF08\u9009\u586B\uFF09" : "Notes (Optional)"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_UTextarea, {
                        modelValue: form.description,
                        "onUpdate:modelValue": ($event) => form.description = $event,
                        rows: 2,
                        class: "w-full",
                        placeholder: isZh.value ? "\u8BB0\u5F55\u5E7F\u544A\u4E3B\u8054\u7CFB\u65B9\u5F0F\u3001\u7ED3\u7B97\u5468\u671F\u3001\u6295\u653E\u6E20\u9053\u7B49..." : "Partner contact, payout terms, placement notes..."
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                createVNode("div", { class: "flex items-center justify-end gap-2 pt-2 border-t border-gray-100 dark:border-gray-800" }, [
                  createVNode(_component_UButton, {
                    color: "neutral",
                    variant: "soft",
                    onClick: ($event) => isFormModalOpen.value = false
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(isZh.value ? "\u53D6\u6D88" : "Cancel"), 1)
                    ]),
                    _: 1
                  }, 8, ["onClick"]),
                  createVNode(_component_UButton, {
                    color: "primary",
                    loading: saving.value,
                    disabled: Boolean(slugError.value) || Boolean(targetUrlError.value) || !form.targetUrl.trim(),
                    onClick: submitForm
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(editingId.value ? isZh.value ? "\u4FDD\u5B58\u4FEE\u6539" : "Save Changes" : isZh.value ? "\u521B\u5EFA\u77ED\u94FE" : "Create Link"), 1)
                    ]),
                    _: 1
                  }, 8, ["loading", "disabled"])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UModal, {
        open: isQrModalOpen.value,
        "onUpdate:open": ($event) => isQrModalOpen.value = $event,
        ui: { content: "sm:max-w-md" }
      }, {
        content: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a;
          if (_push2) {
            if (qrLink.value) {
              _push2(`<div class="p-6 space-y-4 bg-white dark:bg-[#121214]"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><h2 class="text-base font-bold text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(qrLink.value.title || qrLink.value.shortPath)}</h2>`);
              _push2(ssrRenderComponent(_component_UButton, {
                color: "neutral",
                variant: "ghost",
                size: "xs",
                icon: "ph:x-bold",
                onClick: ($event) => isQrModalOpen.value = false
              }, null, _parent2, _scopeId));
              _push2(`</div>`);
              _push2(ssrRenderComponent(_component_UFormField, {
                label: isZh.value ? "\u53EF\u9009\u5E7F\u544A\u4F4D / \u6E20\u9053\u6807\u7B7E (?slot=)" : "Optional placement (?slot=)"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(_component_UInput, {
                      modelValue: qrSlot.value,
                      "onUpdate:modelValue": ($event) => qrSlot.value = $event,
                      size: "sm",
                      class: "w-full font-mono",
                      placeholder: isZh.value ? "\u4F8B\u5982\uFF1Aposter-a1\uFF08\u7559\u7A7A\u4E3A\u539F\u59CB\u77ED\u94FE\uFF09" : "e.g. poster-a1"
                    }, null, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(_component_UInput, {
                        modelValue: qrSlot.value,
                        "onUpdate:modelValue": ($event) => qrSlot.value = $event,
                        size: "sm",
                        class: "w-full font-mono",
                        placeholder: isZh.value ? "\u4F8B\u5982\uFF1Aposter-a1\uFF08\u7559\u7A7A\u4E3A\u539F\u59CB\u77ED\u94FE\uFF09" : "e.g. poster-a1"
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`<div class="flex justify-center p-4 bg-white rounded-2xl border border-gray-200 dark:border-gray-800"${_scopeId}>`);
              if (qrSvgMarkup.value) {
                _push2(`<div${_scopeId}>${(_a = qrSvgMarkup.value) != null ? _a : ""}</div>`);
              } else {
                _push2(`<p class="py-8 text-xs text-amber-600 dark:text-amber-400"${_scopeId}>${ssrInterpolate(isZh.value ? "\u94FE\u63A5\u8FC7\u957F\uFF0C\u8D85\u51FA\u4E8C\u7EF4\u7801\u5BB9\u91CF\u4E0A\u9650" : "URL exceeds QR code capacity")}</p>`);
              }
              _push2(`</div><div class="text-xs font-mono text-center text-gray-600 dark:text-gray-300 break-all bg-gray-50 dark:bg-black/30 rounded-lg px-3 py-2"${_scopeId}>${ssrInterpolate(qrFullUrl.value)}</div><div class="flex items-center justify-end gap-2"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UButton, {
                size: "sm",
                color: "neutral",
                variant: "outline",
                icon: "ph:copy",
                onClick: ($event) => copyText(qrFullUrl.value)
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(isZh.value ? "\u590D\u5236\u94FE\u63A5" : "Copy URL")}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(isZh.value ? "\u590D\u5236\u94FE\u63A5" : "Copy URL"), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(ssrRenderComponent(_component_UButton, {
                size: "sm",
                color: "primary",
                icon: "ph:download-simple",
                disabled: !qrSvgMarkup.value,
                onClick: downloadQrSvg
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(isZh.value ? "\u4E0B\u8F7D SVG" : "Download SVG")}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(isZh.value ? "\u4E0B\u8F7D SVG" : "Download SVG"), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div></div>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              qrLink.value ? (openBlock(), createBlock("div", {
                key: 0,
                class: "p-6 space-y-4 bg-white dark:bg-[#121214]"
              }, [
                createVNode("div", { class: "flex items-center justify-between" }, [
                  createVNode("h2", { class: "text-base font-bold text-gray-900 dark:text-white" }, toDisplayString(qrLink.value.title || qrLink.value.shortPath), 1),
                  createVNode(_component_UButton, {
                    color: "neutral",
                    variant: "ghost",
                    size: "xs",
                    icon: "ph:x-bold",
                    onClick: ($event) => isQrModalOpen.value = false
                  }, null, 8, ["onClick"])
                ]),
                createVNode(_component_UFormField, {
                  label: isZh.value ? "\u53EF\u9009\u5E7F\u544A\u4F4D / \u6E20\u9053\u6807\u7B7E (?slot=)" : "Optional placement (?slot=)"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_UInput, {
                      modelValue: qrSlot.value,
                      "onUpdate:modelValue": ($event) => qrSlot.value = $event,
                      size: "sm",
                      class: "w-full font-mono",
                      placeholder: isZh.value ? "\u4F8B\u5982\uFF1Aposter-a1\uFF08\u7559\u7A7A\u4E3A\u539F\u59CB\u77ED\u94FE\uFF09" : "e.g. poster-a1"
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode("div", { class: "flex justify-center p-4 bg-white rounded-2xl border border-gray-200 dark:border-gray-800" }, [
                  qrSvgMarkup.value ? (openBlock(), createBlock("div", {
                    key: 0,
                    innerHTML: qrSvgMarkup.value
                  }, null, 8, ["innerHTML"])) : (openBlock(), createBlock("p", {
                    key: 1,
                    class: "py-8 text-xs text-amber-600 dark:text-amber-400"
                  }, toDisplayString(isZh.value ? "\u94FE\u63A5\u8FC7\u957F\uFF0C\u8D85\u51FA\u4E8C\u7EF4\u7801\u5BB9\u91CF\u4E0A\u9650" : "URL exceeds QR code capacity"), 1))
                ]),
                createVNode("div", { class: "text-xs font-mono text-center text-gray-600 dark:text-gray-300 break-all bg-gray-50 dark:bg-black/30 rounded-lg px-3 py-2" }, toDisplayString(qrFullUrl.value), 1),
                createVNode("div", { class: "flex items-center justify-end gap-2" }, [
                  createVNode(_component_UButton, {
                    size: "sm",
                    color: "neutral",
                    variant: "outline",
                    icon: "ph:copy",
                    onClick: ($event) => copyText(qrFullUrl.value)
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(isZh.value ? "\u590D\u5236\u94FE\u63A5" : "Copy URL"), 1)
                    ]),
                    _: 1
                  }, 8, ["onClick"]),
                  createVNode(_component_UButton, {
                    size: "sm",
                    color: "primary",
                    icon: "ph:download-simple",
                    disabled: !qrSvgMarkup.value,
                    onClick: downloadQrSvg
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(isZh.value ? "\u4E0B\u8F7D SVG" : "Download SVG"), 1)
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])
              ])) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UModal, {
        open: isCleanupModalOpen.value,
        "onUpdate:open": ($event) => isCleanupModalOpen.value = $event,
        ui: { content: "sm:max-w-md" }
      }, {
        content: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="p-6 space-y-4 bg-white dark:bg-[#121214]"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><h2 class="text-base font-bold text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(isZh.value ? "\u6E05\u7406\u5386\u53F2\u70B9\u51FB\u660E\u7EC6" : "Cleanup Old Click Logs")}</h2>`);
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "ghost",
              size: "xs",
              icon: "ph:x-bold",
              onClick: ($event) => isCleanupModalOpen.value = false
            }, null, _parent2, _scopeId));
            _push2(`</div><p class="text-xs text-gray-500 dark:text-gray-400"${_scopeId}>${ssrInterpolate(isZh.value ? "\u4EC5\u6E05\u7406\u8D85\u8FC7\u4FDD\u7559\u5929\u6570\u7684\u70B9\u51FB\u660E\u7EC6\u884C\uFF0C\u4E0D\u4F1A\u5220\u9664\u77ED\u94FE\u89C4\u5219\uFF0C\u4E5F\u4E0D\u4F1A\u6E05\u96F6\u77ED\u94FE\u7D2F\u8BA1\u603B\u70B9\u51FB\u6570\u3002" : "Removes click log rows older than the retention window while preserving links and cumulative counters.")}</p>`);
            _push2(ssrRenderComponent(_component_UFormField, {
              label: isZh.value ? "\u4FDD\u7559\u6700\u8FD1\u5929\u6570 (7 - 3650)" : "Retention Days (7 - 3650)"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_UInput, {
                    modelValue: cleanupRetentionDays.value,
                    "onUpdate:modelValue": ($event) => cleanupRetentionDays.value = $event,
                    modelModifiers: { number: true },
                    type: "number",
                    min: "7",
                    max: "3650",
                    class: "w-full font-mono"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_UInput, {
                      modelValue: cleanupRetentionDays.value,
                      "onUpdate:modelValue": ($event) => cleanupRetentionDays.value = $event,
                      modelModifiers: { number: true },
                      type: "number",
                      min: "7",
                      max: "3650",
                      class: "w-full font-mono"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="flex items-center justify-end gap-2 pt-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "soft",
              onClick: ($event) => isCleanupModalOpen.value = false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(isZh.value ? "\u53D6\u6D88" : "Cancel")}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(isZh.value ? "\u53D6\u6D88" : "Cancel"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UButton, {
              color: "error",
              loading: cleaningUp.value,
              onClick: submitCleanup
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(isZh.value ? "\u7ACB\u5373\u6E05\u7406" : "Run Cleanup")}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(isZh.value ? "\u7ACB\u5373\u6E05\u7406" : "Run Cleanup"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "p-6 space-y-4 bg-white dark:bg-[#121214]" }, [
                createVNode("div", { class: "flex items-center justify-between" }, [
                  createVNode("h2", { class: "text-base font-bold text-gray-900 dark:text-white" }, toDisplayString(isZh.value ? "\u6E05\u7406\u5386\u53F2\u70B9\u51FB\u660E\u7EC6" : "Cleanup Old Click Logs"), 1),
                  createVNode(_component_UButton, {
                    color: "neutral",
                    variant: "ghost",
                    size: "xs",
                    icon: "ph:x-bold",
                    onClick: ($event) => isCleanupModalOpen.value = false
                  }, null, 8, ["onClick"])
                ]),
                createVNode("p", { class: "text-xs text-gray-500 dark:text-gray-400" }, toDisplayString(isZh.value ? "\u4EC5\u6E05\u7406\u8D85\u8FC7\u4FDD\u7559\u5929\u6570\u7684\u70B9\u51FB\u660E\u7EC6\u884C\uFF0C\u4E0D\u4F1A\u5220\u9664\u77ED\u94FE\u89C4\u5219\uFF0C\u4E5F\u4E0D\u4F1A\u6E05\u96F6\u77ED\u94FE\u7D2F\u8BA1\u603B\u70B9\u51FB\u6570\u3002" : "Removes click log rows older than the retention window while preserving links and cumulative counters."), 1),
                createVNode(_component_UFormField, {
                  label: isZh.value ? "\u4FDD\u7559\u6700\u8FD1\u5929\u6570 (7 - 3650)" : "Retention Days (7 - 3650)"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_UInput, {
                      modelValue: cleanupRetentionDays.value,
                      "onUpdate:modelValue": ($event) => cleanupRetentionDays.value = $event,
                      modelModifiers: { number: true },
                      type: "number",
                      min: "7",
                      max: "3650",
                      class: "w-full font-mono"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode("div", { class: "flex items-center justify-end gap-2 pt-2" }, [
                  createVNode(_component_UButton, {
                    color: "neutral",
                    variant: "soft",
                    onClick: ($event) => isCleanupModalOpen.value = false
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(isZh.value ? "\u53D6\u6D88" : "Cancel"), 1)
                    ]),
                    _: 1
                  }, 8, ["onClick"]),
                  createVNode(_component_UButton, {
                    color: "error",
                    loading: cleaningUp.value,
                    onClick: submitCleanup
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(isZh.value ? "\u7ACB\u5373\u6E05\u7406" : "Run Cleanup"), 1)
                    ]),
                    _: 1
                  }, 8, ["loading"])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(ShortLinkDetailDrawer, {
        open: isDetailOpen.value,
        "onUpdate:open": ($event) => isDetailOpen.value = $event,
        "link-id": detailLinkId.value,
        origin: siteOrigin.value,
        "can-edit": canEdit.value,
        onEdit: openEditModalFromDrawer,
        onChanged: onDetailChanged
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/links.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=links-CkJ1Qen2.mjs.map
