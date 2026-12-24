import { a as useToast, e as _sfc_main$E, an as _sfc_main$u, a1 as _sfc_main$t, n as _sfc_main$J, g as _sfc_main$C, _ as _sfc_main$z, f as _sfc_main$A, ar as _sfc_main$y, i as _sfc_main$x } from './server.mjs';
import { defineComponent, ref, computed, reactive, watch, mergeProps, withCtx, createTextVNode, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, unref, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderComponent, ssrRenderStyle, ssrRenderAttr } from 'vue/server-renderer';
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

const ANONYMIZED_COUNTRY_KEY = "__anonymized__";
const UNKNOWN_VALUE_KEY = "__unknown__";
const COUNTRY_NAMES = {
  CN: "\u4E2D\u56FD",
  HK: "\u4E2D\u56FD\u9999\u6E2F",
  TW: "\u4E2D\u56FD\u53F0\u6E7E",
  MO: "\u4E2D\u56FD\u6FB3\u95E8",
  US: "\u7F8E\u56FD",
  JP: "\u65E5\u672C",
  SG: "\u65B0\u52A0\u5761",
  DE: "\u5FB7\u56FD",
  GB: "\u82F1\u56FD",
  FR: "\u6CD5\u56FD",
  NL: "\u8377\u5170",
  CA: "\u52A0\u62FF\u5927",
  AU: "\u6FB3\u5927\u5229\u4E9A",
  KR: "\u97E9\u56FD",
  RU: "\u4FC4\u7F57\u65AF",
  KZ: "\u54C8\u8428\u514B\u65AF\u5766",
  IN: "\u5370\u5EA6",
  BR: "\u5DF4\u897F",
  VN: "\u8D8A\u5357",
  TH: "\u6CF0\u56FD",
  MY: "\u9A6C\u6765\u897F\u4E9A",
  ID: "\u5370\u5EA6\u5C3C\u897F\u4E9A",
  PH: "\u83F2\u5F8B\u5BBE",
  TR: "\u571F\u8033\u5176",
  CH: "\u745E\u58EB",
  SE: "\u745E\u5178",
  FI: "\u82AC\u5170",
  PL: "\u6CE2\u5170",
  IT: "\u610F\u5927\u5229",
  ES: "\u897F\u73ED\u7259",
  IE: "\u7231\u5C14\u5170",
  AE: "\u963F\u8054\u914B"
};
const formatCountryLabel = (code) => {
  const raw = String(code || "").trim();
  if (!raw) return "\u672A\u77E5";
  if (raw === ANONYMIZED_COUNTRY_KEY) return "\u5DF2\u533F\u540D (>90\u5929)";
  if (raw === UNKNOWN_VALUE_KEY) return "\u672A\u77E5";
  const upper = raw.toUpperCase();
  const zh = COUNTRY_NAMES[upper];
  return zh ? `${zh} (${upper})` : upper;
};
const formatRuntimeLabel = (runtime, version) => {
  const raw = String(runtime || "").trim().toLowerCase();
  if (!raw) return "\u672A\u68C0\u6D4B";
  const base = raw === "podman" ? "Podman" : raw === "docker" ? "Docker" : raw;
  const ver = String(version || "").trim();
  return ver ? `${base} ${ver}` : base;
};
const formatEditionLabel = (edition) => {
  const raw = String(edition || "").trim().toLowerCase();
  if (!raw) return "\u672A\u77E5";
  if (raw === "pro") return "\u5B98\u65B9\u5168\u529F\u80FD\u7248";
  if (raw === "oss" || raw === "community") return "\u5F00\u6E90\u793E\u533A\u7248";
  return raw;
};
const formatVirtLabel = (virt) => {
  const raw = String(virt || "").trim().toLowerCase();
  if (!raw) return "-";
  const labels = {
    kvm: "KVM \u4E91\u4E3B\u673A",
    vmware: "VMware",
    xen: "Xen",
    hyperv: "Hyper-V",
    qemu: "QEMU",
    lxc: "LXC \u5BB9\u5668",
    docker: "Docker \u5BB9\u5668",
    podman: "Podman \u5BB9\u5668",
    wsl: "WSL",
    orbstack: "OrbStack",
    baremetal: "\u7269\u7406\u673A",
    none: "\u7269\u7406\u673A",
    "apple-vm": "Apple VM",
    parallels: "Parallels",
    virtualbox: "VirtualBox",
    openvz: "OpenVZ"
  };
  return labels[raw] || raw.toUpperCase();
};
const formatMemoryMb = (memMb) => {
  if (!memMb || memMb <= 0) return "";
  if (memMb < 1024) return `${Math.round(memMb)} MB`;
  const gb = memMb / 1024;
  return gb >= 10 || Math.abs(gb - Math.round(gb)) < 0.08 ? `${Math.round(gb)} GB` : `${gb.toFixed(1)} GB`;
};
const formatDiskGb = (diskGb) => {
  if (!diskGb || diskGb <= 0) return "";
  if (diskGb >= 1024) {
    const tb = diskGb / 1024;
    return `${tb >= 10 ? Math.round(tb) : tb.toFixed(1)} TB`;
  }
  return `${Math.round(diskGb)} GB`;
};
const formatHostSpecSummary = (spec) => {
  const parts = [];
  if (spec.cpuCores && spec.cpuCores > 0) parts.push(`${spec.cpuCores}C`);
  const mem = formatMemoryMb(spec.memMb);
  if (mem) parts.push(mem);
  const disk = formatDiskGb(spec.diskGb);
  if (disk) parts.push(disk);
  return parts.join(" \xB7 ");
};
const formatRelativeTime = (iso, nowMs = Date.now()) => {
  if (!iso) return "-";
  const ms = Date.parse(iso);
  if (!Number.isFinite(ms)) return "-";
  const diffSec = Math.max(0, Math.floor((nowMs - ms) / 1e3));
  if (diffSec < 60) return "\u521A\u521A";
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)} \u5206\u949F\u524D`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} \u5C0F\u65F6\u524D`;
  const days = Math.floor(diffSec / 86400);
  if (days < 30) return `${days} \u5929\u524D`;
  if (days < 365) return `${Math.floor(days / 30)} \u4E2A\u6708\u524D`;
  return `${Math.floor(days / 365)} \u5E74\u524D`;
};
const isServerActive = (lastSeenAt, windowDays = 30, nowMs = Date.now()) => {
  if (!lastSeenAt) return false;
  const ms = Date.parse(lastSeenAt);
  if (!Number.isFinite(ms)) return false;
  return nowMs - ms <= windowDays * 24 * 60 * 60 * 1e3;
};
const isAnonymizedServer = (server, retentionDays = 90, nowMs = Date.now()) => {
  if (server.publicIp) return false;
  if (!server.lastSeenAt) return false;
  const ms = Date.parse(server.lastSeenAt);
  if (!Number.isFinite(ms)) return false;
  return nowMs - ms >= retentionDays * 24 * 60 * 60 * 1e3;
};
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "InstallDistributionCard",
  __ssrInlineRender: true,
  props: {
    title: {},
    subtitle: {},
    icon: { default: "ph:chart-bar-horizontal" },
    iconClass: { default: "text-blue-500" },
    barClass: { default: "bg-blue-500/80 dark:bg-blue-400/80" },
    items: {},
    loading: { type: Boolean, default: false },
    clickable: { type: Boolean, default: true },
    selected: { default: "" },
    highlightValue: { default: null },
    highlightLabel: { default: "\u6700\u65B0" },
    collapseAfter: { default: 6 },
    emptyText: { default: "\u6682\u65E0\u6570\u636E" },
    labelFormatter: {}
  },
  emits: ["select"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const expanded = ref(false);
    const displayedItems = computed(
      () => expanded.value || props.items.length <= props.collapseAfter ? props.items : props.items.slice(0, props.collapseAfter)
    );
    const hiddenCount = computed(() => Math.max(0, props.items.length - props.collapseAfter));
    const formatLabel = (raw) => props.labelFormatter ? props.labelFormatter(raw) : raw || "\u672A\u77E5";
    const normalizeFilterKey = (raw) => raw ? raw : UNKNOWN_VALUE_KEY;
    const isSelected = (raw) => Boolean(props.selected && props.selected === normalizeFilterKey(raw));
    const handleClick = (raw) => {
      if (!props.clickable) return;
      const key = normalizeFilterKey(raw);
      emit("select", props.selected === key ? "" : key);
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UCard = _sfc_main$t;
      const _component_UIcon = _sfc_main$J;
      const _component_UBadge = _sfc_main$z;
      _push(ssrRenderComponent(_component_UCard, mergeProps({ class: "border border-gray-200 bg-white dark:border-gray-800/60 dark:bg-[#121214]" }, _attrs), {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center justify-between gap-2"${_scopeId}><div class="flex items-center gap-2 font-semibold text-gray-900 dark:text-white"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: __props.icon,
              class: ["h-4 w-4", __props.iconClass]
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-sm"${_scopeId}>${ssrInterpolate(__props.title)}</span></div>`);
            if (__props.subtitle) {
              _push2(`<span class="text-[11px] text-gray-400"${_scopeId}>${ssrInterpolate(__props.subtitle)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center justify-between gap-2" }, [
                createVNode("div", { class: "flex items-center gap-2 font-semibold text-gray-900 dark:text-white" }, [
                  createVNode(_component_UIcon, {
                    name: __props.icon,
                    class: ["h-4 w-4", __props.iconClass]
                  }, null, 8, ["name", "class"]),
                  createVNode("span", { class: "text-sm" }, toDisplayString(__props.title), 1)
                ]),
                __props.subtitle ? (openBlock(), createBlock("span", {
                  key: 0,
                  class: "text-[11px] text-gray-400"
                }, toDisplayString(__props.subtitle), 1)) : createCommentVNode("", true)
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (__props.loading) {
              _push2(`<div class="space-y-3"${_scopeId}><!--[-->`);
              ssrRenderList(4, (i) => {
                _push2(`<div class="space-y-1.5"${_scopeId}><div class="h-3.5 w-2/3 animate-pulse rounded bg-gray-100 dark:bg-gray-800"${_scopeId}></div><div class="h-1.5 w-full animate-pulse rounded bg-gray-100 dark:bg-gray-800"${_scopeId}></div></div>`);
              });
              _push2(`<!--]--></div>`);
            } else if (!__props.items.length) {
              _push2(`<div class="py-6 text-center text-xs text-gray-500 dark:text-gray-400"${_scopeId}>${ssrInterpolate(__props.emptyText)}</div>`);
            } else {
              _push2(`<div class="space-y-2"${_scopeId}><!--[-->`);
              ssrRenderList(displayedItems.value, (item) => {
                _push2(`<button type="button" class="${ssrRenderClass([[
                  __props.clickable ? "cursor-pointer" : "cursor-default",
                  isSelected(item.name) ? "border-blue-500/70 bg-blue-50/70 dark:border-blue-500/60 dark:bg-blue-950/30" : "border-transparent hover:border-gray-200 hover:bg-gray-50 dark:hover:border-gray-800 dark:hover:bg-white/[0.03]"
                ], "group block w-full rounded-lg border px-2.5 py-2 text-left transition"])}"${_scopeId}><div class="flex items-center justify-between gap-2 text-xs"${_scopeId}><div class="flex min-w-0 items-center gap-1.5"${_scopeId}><span class="${ssrRenderClass([item.name ? "text-gray-800 dark:text-gray-100" : "text-gray-400 dark:text-gray-500", "truncate font-medium"])}"${_scopeId}>${ssrInterpolate(formatLabel(item.name))}</span>`);
                if (__props.highlightValue && item.name === __props.highlightValue) {
                  _push2(ssrRenderComponent(_component_UBadge, {
                    color: "success",
                    variant: "subtle",
                    size: "xs"
                  }, {
                    default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                      if (_push3) {
                        _push3(`${ssrInterpolate(__props.highlightLabel)}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString(__props.highlightLabel), 1)
                        ];
                      }
                    }),
                    _: 2
                  }, _parent2, _scopeId));
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div><div class="flex shrink-0 items-center gap-1.5 font-mono"${_scopeId}><span class="font-semibold text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(item.total)}</span><span class="w-10 text-right text-[11px] text-gray-400"${_scopeId}>${ssrInterpolate(item.percent)}%</span></div></div><div class="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800"${_scopeId}><div class="${ssrRenderClass([__props.highlightValue && item.name === __props.highlightValue ? "bg-emerald-500" : __props.barClass, "h-full rounded-full transition-all duration-300"])}" style="${ssrRenderStyle({ width: `${Math.max(item.total > 0 ? 3 : 0, Math.min(100, item.percent))}%` })}"${_scopeId}></div></div></button>`);
              });
              _push2(`<!--]-->`);
              if (hiddenCount.value > 0) {
                _push2(`<button type="button" class="mt-1 w-full rounded-md py-1 text-center text-xs text-gray-500 transition hover:bg-gray-50 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-200"${_scopeId}>${ssrInterpolate(expanded.value ? "\u6536\u8D77" : `\u5C55\u5F00\u5176\u4F59 ${hiddenCount.value} \u9879`)}</button>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            }
          } else {
            return [
              __props.loading ? (openBlock(), createBlock("div", {
                key: 0,
                class: "space-y-3"
              }, [
                (openBlock(), createBlock(Fragment, null, renderList(4, (i) => {
                  return createVNode("div", {
                    key: i,
                    class: "space-y-1.5"
                  }, [
                    createVNode("div", { class: "h-3.5 w-2/3 animate-pulse rounded bg-gray-100 dark:bg-gray-800" }),
                    createVNode("div", { class: "h-1.5 w-full animate-pulse rounded bg-gray-100 dark:bg-gray-800" })
                  ]);
                }), 64))
              ])) : !__props.items.length ? (openBlock(), createBlock("div", {
                key: 1,
                class: "py-6 text-center text-xs text-gray-500 dark:text-gray-400"
              }, toDisplayString(__props.emptyText), 1)) : (openBlock(), createBlock("div", {
                key: 2,
                class: "space-y-2"
              }, [
                (openBlock(true), createBlock(Fragment, null, renderList(displayedItems.value, (item) => {
                  return openBlock(), createBlock("button", {
                    key: item.name || "__empty__",
                    type: "button",
                    class: ["group block w-full rounded-lg border px-2.5 py-2 text-left transition", [
                      __props.clickable ? "cursor-pointer" : "cursor-default",
                      isSelected(item.name) ? "border-blue-500/70 bg-blue-50/70 dark:border-blue-500/60 dark:bg-blue-950/30" : "border-transparent hover:border-gray-200 hover:bg-gray-50 dark:hover:border-gray-800 dark:hover:bg-white/[0.03]"
                    ]],
                    onClick: ($event) => handleClick(item.name)
                  }, [
                    createVNode("div", { class: "flex items-center justify-between gap-2 text-xs" }, [
                      createVNode("div", { class: "flex min-w-0 items-center gap-1.5" }, [
                        createVNode("span", {
                          class: ["truncate font-medium", item.name ? "text-gray-800 dark:text-gray-100" : "text-gray-400 dark:text-gray-500"]
                        }, toDisplayString(formatLabel(item.name)), 3),
                        __props.highlightValue && item.name === __props.highlightValue ? (openBlock(), createBlock(_component_UBadge, {
                          key: 0,
                          color: "success",
                          variant: "subtle",
                          size: "xs"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(__props.highlightLabel), 1)
                          ]),
                          _: 1
                        })) : createCommentVNode("", true)
                      ]),
                      createVNode("div", { class: "flex shrink-0 items-center gap-1.5 font-mono" }, [
                        createVNode("span", { class: "font-semibold text-gray-900 dark:text-white" }, toDisplayString(item.total), 1),
                        createVNode("span", { class: "w-10 text-right text-[11px] text-gray-400" }, toDisplayString(item.percent) + "%", 1)
                      ])
                    ]),
                    createVNode("div", { class: "mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800" }, [
                      createVNode("div", {
                        class: ["h-full rounded-full transition-all duration-300", __props.highlightValue && item.name === __props.highlightValue ? "bg-emerald-500" : __props.barClass],
                        style: { width: `${Math.max(item.total > 0 ? 3 : 0, Math.min(100, item.percent))}%` }
                      }, null, 6)
                    ])
                  ], 10, ["onClick"]);
                }), 128)),
                hiddenCount.value > 0 ? (openBlock(), createBlock("button", {
                  key: 0,
                  type: "button",
                  class: "mt-1 w-full rounded-md py-1 text-center text-xs text-gray-500 transition hover:bg-gray-50 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-200",
                  onClick: ($event) => expanded.value = !expanded.value
                }, toDisplayString(expanded.value ? "\u6536\u8D77" : `\u5C55\u5F00\u5176\u4F59 ${hiddenCount.value} \u9879`), 9, ["onClick"])) : createCommentVNode("", true)
              ]))
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/panel/admin/components/installs/InstallDistributionCard.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "InstallEventsTable",
  __ssrInlineRender: true,
  props: {
    events: {},
    total: {},
    page: {},
    pageSize: {},
    loading: { type: Boolean },
    error: {},
    eventFilter: {}
  },
  emits: ["update:page", "update:eventFilter", "inspect-install"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const { formatDateTime } = useFormatTime();
    const EVENT_FILTERS = [
      { value: "", label: "\u5168\u90E8\u4E8B\u4EF6", activeColor: "primary" },
      { value: "install_success", label: "\u65B0\u589E\u5B89\u88C5", activeColor: "success" },
      { value: "upgrade_success", label: "\u5347\u7EA7\u6210\u529F", activeColor: "primary" },
      { value: "upgrade_failed", label: "\u5347\u7EA7\u5931\u8D25", activeColor: "error" },
      { value: "agent_upgrade_success", label: "Agent \u5347\u7EA7", activeColor: "neutral" }
    ];
    const columns = [
      { accessorKey: "createdAt", header: "\u65F6\u95F4" },
      { accessorKey: "event", header: "\u4E8B\u4EF6" },
      { accessorKey: "version", header: "\u7248\u672C\u53D8\u66F4" },
      { id: "host", header: "\u4E3B\u673A\u73AF\u5883 / \u89C4\u683C" },
      { accessorKey: "publicIp", header: "\u516C\u7F51 IP / \u5730\u533A" },
      { accessorKey: "source", header: "\u6765\u6E90" },
      { id: "actions", header: "" }
    ];
    const EVENT_META = {
      install_success: { label: "\u5B89\u88C5", color: "success" },
      upgrade_success: { label: "\u5347\u7EA7", color: "primary" },
      upgrade_failed: { label: "\u5347\u7EA7\u5931\u8D25", color: "error" },
      agent_upgrade_success: { label: "Agent \u5347\u7EA7", color: "neutral" }
    };
    const eventMeta = (event) => EVENT_META[event] || { label: event, color: "neutral" };
    const SOURCE_LABELS = { script: "\u5B89\u88C5\u811A\u672C", panel: "\u9762\u677F", legacy: "\u5386\u53F2\u6570\u636E" };
    const sourceLabel = (source) => source && SOURCE_LABELS[source] || source || "-";
    const formatLocation = (item) => {
      const country = item.country ? formatCountryLabel(item.country) : "";
      return [...new Set([country, item.region, item.city].filter(Boolean))].join(" \xB7 ") || "-";
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UButton = _sfc_main$E;
      const _component_UAlert = _sfc_main$u;
      const _component_UTable = _sfc_main$A;
      const _component_UBadge = _sfc_main$z;
      const _component_UPagination = _sfc_main$y;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-4" }, _attrs))}><div class="flex flex-wrap items-center justify-between gap-3"><div class="flex flex-wrap items-center gap-1.5"><!--[-->`);
      ssrRenderList(EVENT_FILTERS, (opt) => {
        _push(ssrRenderComponent(_component_UButton, {
          key: opt.value,
          size: "xs",
          color: __props.eventFilter === opt.value ? opt.activeColor : "neutral",
          variant: __props.eventFilter === opt.value ? "solid" : "soft",
          onClick: ($event) => emit("update:eventFilter", opt.value)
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
      _push(`<!--]--></div><span class="text-xs text-gray-500 dark:text-gray-400">\u5171 ${ssrInterpolate(__props.total)} \u6761\u4E8B\u4EF6\uFF08\u8FD1 90 \u5929\uFF09</span></div>`);
      if (__props.error) {
        _push(ssrRenderComponent(_component_UAlert, {
          color: "error",
          variant: "subtle",
          icon: "ph:warning",
          title: __props.error
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_UTable, {
        data: __props.events,
        columns,
        loading: __props.loading,
        sticky: "",
        class: "min-w-full"
      }, {
        "createdAt-cell": withCtx(({ row }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="text-sm text-gray-800 dark:text-gray-200"${_scopeId}>${ssrInterpolate(unref(formatRelativeTime)(row.original.createdAt))}</p><p class="mt-0.5 font-mono text-[11px] text-gray-400"${_scopeId}>${ssrInterpolate(unref(formatDateTime)(row.original.createdAt))}</p>`);
          } else {
            return [
              createVNode("p", { class: "text-sm text-gray-800 dark:text-gray-200" }, toDisplayString(unref(formatRelativeTime)(row.original.createdAt)), 1),
              createVNode("p", { class: "mt-0.5 font-mono text-[11px] text-gray-400" }, toDisplayString(unref(formatDateTime)(row.original.createdAt)), 1)
            ];
          }
        }),
        "event-cell": withCtx(({ row }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UBadge, {
              color: eventMeta(row.original.event).color,
              variant: "subtle"
            }, {
              default: withCtx((_, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(eventMeta(row.original.event).label)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(eventMeta(row.original.event).label), 1)
                  ];
                }
              }),
              _: 2
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UBadge, {
                color: eventMeta(row.original.event).color,
                variant: "subtle"
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(eventMeta(row.original.event).label), 1)
                ]),
                _: 2
              }, 1032, ["color"])
            ];
          }
        }),
        "version-cell": withCtx(({ row }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="font-mono text-xs text-gray-800 dark:text-gray-200"${_scopeId}>${ssrInterpolate(row.original.fromVersion ? `${row.original.fromVersion} \u2192 ` : "")}${ssrInterpolate(row.original.version || "-")}</p>`);
            if (row.original.edition) {
              _push2(`<p class="mt-0.5 text-[11px] text-gray-400"${_scopeId}>${ssrInterpolate(unref(formatEditionLabel)(row.original.edition))}</p>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode("p", { class: "font-mono text-xs text-gray-800 dark:text-gray-200" }, toDisplayString(row.original.fromVersion ? `${row.original.fromVersion} \u2192 ` : "") + toDisplayString(row.original.version || "-"), 1),
              row.original.edition ? (openBlock(), createBlock("p", {
                key: 0,
                class: "mt-0.5 text-[11px] text-gray-400"
              }, toDisplayString(unref(formatEditionLabel)(row.original.edition)), 1)) : createCommentVNode("", true)
            ];
          }
        }),
        "host-cell": withCtx(({ row }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="text-xs text-gray-800 dark:text-gray-200"${_scopeId}>${ssrInterpolate([[row.original.os, row.original.arch].filter(Boolean).join("/"), row.original.distro].filter(Boolean).join(" \xB7 ") || "-")}</p><p class="mt-0.5 text-[11px] text-gray-400"${_scopeId}>${ssrInterpolate([unref(formatHostSpecSummary)(row.original), row.original.runtime ? unref(formatRuntimeLabel)(row.original.runtime, row.original.runtimeVersion) : ""].filter(Boolean).join(" \xB7 ") || "-")}</p>`);
          } else {
            return [
              createVNode("p", { class: "text-xs text-gray-800 dark:text-gray-200" }, toDisplayString([[row.original.os, row.original.arch].filter(Boolean).join("/"), row.original.distro].filter(Boolean).join(" \xB7 ") || "-"), 1),
              createVNode("p", { class: "mt-0.5 text-[11px] text-gray-400" }, toDisplayString([unref(formatHostSpecSummary)(row.original), row.original.runtime ? unref(formatRuntimeLabel)(row.original.runtime, row.original.runtimeVersion) : ""].filter(Boolean).join(" \xB7 ") || "-"), 1)
            ];
          }
        }),
        "publicIp-cell": withCtx(({ row }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="font-mono text-xs text-gray-800 dark:text-gray-200"${_scopeId}>${ssrInterpolate(row.original.publicIp || "-")}</p><p class="mt-0.5 text-[11px] text-gray-400"${_scopeId}>${ssrInterpolate(formatLocation(row.original))}</p>`);
          } else {
            return [
              createVNode("p", { class: "font-mono text-xs text-gray-800 dark:text-gray-200" }, toDisplayString(row.original.publicIp || "-"), 1),
              createVNode("p", { class: "mt-0.5 text-[11px] text-gray-400" }, toDisplayString(formatLocation(row.original)), 1)
            ];
          }
        }),
        "source-cell": withCtx(({ row }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="text-xs text-gray-600 dark:text-gray-300"${_scopeId}>${ssrInterpolate(sourceLabel(row.original.source))}</span>`);
          } else {
            return [
              createVNode("span", { class: "text-xs text-gray-600 dark:text-gray-300" }, toDisplayString(sourceLabel(row.original.source)), 1)
            ];
          }
        }),
        "actions-cell": withCtx(({ row }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (row.original.installId) {
              _push2(ssrRenderComponent(_component_UButton, {
                color: "neutral",
                variant: "soft",
                size: "xs",
                icon: "ph:hard-drives",
                onClick: ($event) => emit("inspect-install", row.original.installId)
              }, {
                default: withCtx((_, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` \u4E3B\u673A `);
                  } else {
                    return [
                      createTextVNode(" \u4E3B\u673A ")
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              row.original.installId ? (openBlock(), createBlock(_component_UButton, {
                key: 0,
                color: "neutral",
                variant: "soft",
                size: "xs",
                icon: "ph:hard-drives",
                onClick: ($event) => emit("inspect-install", row.original.installId)
              }, {
                default: withCtx(() => [
                  createTextVNode(" \u4E3B\u673A ")
                ]),
                _: 1
              }, 8, ["onClick"])) : createCommentVNode("", true)
            ];
          }
        }),
        empty: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="py-8 text-center text-sm text-gray-500 dark:text-gray-400"${_scopeId}>\u6682\u65E0\u5339\u914D\u4E8B\u4EF6</p>`);
          } else {
            return [
              createVNode("p", { class: "py-8 text-center text-sm text-gray-500 dark:text-gray-400" }, "\u6682\u65E0\u5339\u914D\u4E8B\u4EF6")
            ];
          }
        }),
        _: 1
      }, _parent));
      if (__props.total > __props.pageSize) {
        _push(`<div class="flex justify-center border-t border-gray-200 px-4 pt-4 dark:border-gray-800/50">`);
        _push(ssrRenderComponent(_component_UPagination, {
          page: __props.page,
          total: __props.total,
          "items-per-page": __props.pageSize,
          max: 5,
          "onUpdate:page": ($event) => emit("update:page", $event)
        }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/panel/admin/components/installs/InstallEventsTable.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "InstallServerDetailModal",
  __ssrInlineRender: true,
  props: {
    open: { type: Boolean },
    server: {},
    events: {},
    total: {},
    page: {},
    pageSize: {},
    loading: { type: Boolean },
    error: {}
  },
  emits: ["update:open", "update:page", "copy"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const { formatDateTime } = useFormatTime();
    const hasHostProfile = computed(() => {
      const s = props.server;
      return Boolean(s && (s.cpuCores || s.cpuModel || s.memMb || s.diskGb || s.virt || s.runtimeVersion || s.edition || s.timezone));
    });
    const formatLocation = (item) => {
      const country = item.country ? formatCountryLabel(item.country) : "";
      return [...new Set([country, item.region, item.city].filter(Boolean))].join(" \xB7 ") || "-";
    };
    const profileFields = computed(() => {
      const s = props.server;
      if (!s) return [];
      return [
        { label: "\u5F52\u5C5E\u5730", value: formatLocation(s) },
        { label: "\u7248\u672C\uFF08\u9996\u88C5 / Agent\uFF09", value: `${s.currentVersion || "-"} (${s.firstVersion || "-"} / ${s.agentVersion || "-"})` },
        { label: "\u7CFB\u7EDF / \u67B6\u6784", value: [s.os, s.arch].filter(Boolean).join("/") || "-" },
        { label: "\u53D1\u884C\u7248 / \u5185\u6838", value: [s.distro, s.kernel].filter(Boolean).join(" \xB7 ") || "-" },
        { label: "CPU", value: [s.cpuCores ? `${s.cpuCores} \u6838` : "", s.cpuModel].filter(Boolean).join(" \xB7 ") || "-" },
        { label: "\u5185\u5B58 / \u78C1\u76D8", value: [formatMemoryMb(s.memMb), formatDiskGb(s.diskGb)].filter(Boolean).join(" / ") || "-" },
        { label: "\u5BB9\u5668\u8FD0\u884C\u65F6", value: formatRuntimeLabel(s.runtime, s.runtimeVersion) },
        { label: "\u865A\u62DF\u5316 / \u5BBF\u4E3B\u673A", value: formatVirtLabel(s.virt) },
        { label: "\u670D\u52A1\u7BA1\u7406 / \u65F6\u533A", value: [s.initSystem, s.timezone].filter(Boolean).join(" \xB7 ") || "-" },
        { label: "\u8BED\u8A00\u504F\u597D", value: s.lang || "-" },
        { label: "\u5B89\u88C5 / \u5347\u7EA7 / \u5931\u8D25", value: `${s.installCount} / ${s.upgradeCount} / ${s.upgradeFailedCount}` },
        { label: "\u9996\u6B21 / \u6700\u540E\u6D3B\u8DC3", value: `${formatRelativeTime(s.firstSeenAt)} / ${formatRelativeTime(s.lastSeenAt)}` }
      ];
    });
    const eventColumns = [
      { accessorKey: "createdAt", header: "\u65F6\u95F4" },
      { accessorKey: "event", header: "\u4E8B\u4EF6" },
      { accessorKey: "version", header: "\u7248\u672C\u53D8\u66F4" },
      { id: "spec", header: "\u4E3B\u673A\u89C4\u683C / \u8FD0\u884C\u65F6" },
      { accessorKey: "publicIp", header: "IP / \u5730\u533A" },
      { accessorKey: "source", header: "\u6765\u6E90" }
    ];
    const EVENT_META = {
      install_success: { label: "\u5B89\u88C5", color: "success" },
      upgrade_success: { label: "\u5347\u7EA7\u6210\u529F", color: "primary" },
      upgrade_failed: { label: "\u5347\u7EA7\u5931\u8D25", color: "error" },
      agent_upgrade_success: { label: "Agent \u5347\u7EA7", color: "neutral" }
    };
    const eventMeta = (event) => EVENT_META[event] || { label: event, color: "neutral" };
    const SOURCE_LABELS = { script: "\u5B89\u88C5\u811A\u672C", panel: "\u9762\u677F", legacy: "\u5386\u53F2\u6570\u636E" };
    const sourceLabel = (source) => source && SOURCE_LABELS[source] || source || "-";
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UModal = _sfc_main$x;
      const _component_UBadge = _sfc_main$z;
      const _component_UButton = _sfc_main$E;
      const _component_UAlert = _sfc_main$u;
      const _component_UTable = _sfc_main$A;
      const _component_UPagination = _sfc_main$y;
      _push(ssrRenderComponent(_component_UModal, mergeProps({
        open: __props.open,
        ui: { content: "sm:max-w-4xl" },
        "onUpdate:open": ($event) => emit("update:open", $event)
      }, _attrs), {
        content: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
          if (_push2) {
            _push2(`<div class="space-y-5 p-5"${_scopeId}><div class="flex items-start justify-between gap-4 border-b border-gray-100 pb-3 dark:border-gray-800"${_scopeId}><div class="min-w-0"${_scopeId}><div class="flex flex-wrap items-center gap-2"${_scopeId}><h3 class="text-base font-bold text-gray-900 dark:text-white"${_scopeId}>\u4E3B\u673A\u753B\u50CF\u4E0E\u4E0A\u62A5\u8BB0\u5F55</h3>`);
            if ((_a = __props.server) == null ? void 0 : _a.edition) {
              _push2(ssrRenderComponent(_component_UBadge, {
                color: "primary",
                variant: "subtle",
                size: "xs"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(unref(formatEditionLabel)(__props.server.edition))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(unref(formatEditionLabel)(__props.server.edition)), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if ((_b = __props.server) == null ? void 0 : _b.currentVersion) {
              _push2(ssrRenderComponent(_component_UBadge, {
                color: "neutral",
                variant: "subtle",
                size: "xs",
                class: "font-mono"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` v${ssrInterpolate(__props.server.currentVersion)}`);
                  } else {
                    return [
                      createTextVNode(" v" + toDisplayString(__props.server.currentVersion), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="mt-1 flex flex-wrap items-center gap-2 font-mono text-xs text-gray-500 dark:text-gray-400"${_scopeId}><span${_scopeId}>${ssrInterpolate(((_c = __props.server) == null ? void 0 : _c.publicIp) || (__props.server && unref(isAnonymizedServer)(__props.server) ? "\u5DF2\u533F\u540D (>90\u5929)" : "-"))}</span><span${_scopeId}>\xB7</span><span class="truncate"${_scopeId}>${ssrInterpolate(((_d = __props.server) == null ? void 0 : _d.installId) || "-")}</span>`);
            if ((_e = __props.server) == null ? void 0 : _e.installId) {
              _push2(ssrRenderComponent(_component_UButton, {
                color: "neutral",
                variant: "ghost",
                icon: "ph:copy",
                size: "xs",
                onClick: ($event) => emit("copy", __props.server.installId)
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div>`);
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "ghost",
              icon: "ph:x",
              onClick: ($event) => emit("update:open", false)
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
            if (__props.server) {
              _push2(`<div class="rounded-xl border border-gray-200 bg-gray-50/70 p-4 dark:border-gray-800 dark:bg-black/25"${_scopeId}><div class="mb-3 flex items-center justify-between"${_scopeId}><span class="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400"${_scopeId}> \u5B89\u88C5\u4E3B\u673A\u753B\u50CF </span>`);
              if (!hasHostProfile.value) {
                _push2(`<span class="text-[11px] text-gray-400"${_scopeId}> \u786C\u4EF6\u89C4\u683C\u7531\u65B0\u7248\u5BA2\u6237\u7AEF\u5728\u5B89\u88C5 / \u5347\u7EA7\u65F6\u81EA\u52A8\u8865\u5168 </span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div><div class="grid grid-cols-2 gap-3 text-xs sm:grid-cols-3 lg:grid-cols-4"${_scopeId}><!--[-->`);
              ssrRenderList(profileFields.value, (field) => {
                _push2(`<div class="min-w-0"${_scopeId}><p class="text-[11px] text-gray-400"${_scopeId}>${ssrInterpolate(field.label)}</p><p class="mt-0.5 truncate font-medium text-gray-800 dark:text-gray-100"${ssrRenderAttr("title", field.value)}${_scopeId}>${ssrInterpolate(field.value)}</p></div>`);
              });
              _push2(`<!--]--></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (__props.error) {
              _push2(ssrRenderComponent(_component_UAlert, {
                color: "error",
                variant: "subtle",
                icon: "ph:warning",
                title: __props.error
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div${_scopeId}><div class="mb-2 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400"${_scopeId}><span class="font-semibold text-gray-700 dark:text-gray-300"${_scopeId}>\u5B89\u88C5\u4E0E\u5347\u7EA7\u6D41\u6C34\uFF08\u8FD1 90 \u5929\u4FDD\u7559\uFF09</span><span${_scopeId}>\u5171 ${ssrInterpolate(__props.total)} \u6761</span></div>`);
            _push2(ssrRenderComponent(_component_UTable, {
              data: __props.events,
              columns: eventColumns,
              loading: __props.loading,
              class: "max-h-[48vh] min-w-full"
            }, {
              "createdAt-cell": withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p class="text-xs font-medium text-gray-800 dark:text-gray-200"${_scopeId2}>${ssrInterpolate(unref(formatRelativeTime)(row.original.createdAt))}</p><p class="mt-0.5 font-mono text-[11px] text-gray-400"${_scopeId2}>${ssrInterpolate(unref(formatDateTime)(row.original.createdAt))}</p>`);
                } else {
                  return [
                    createVNode("p", { class: "text-xs font-medium text-gray-800 dark:text-gray-200" }, toDisplayString(unref(formatRelativeTime)(row.original.createdAt)), 1),
                    createVNode("p", { class: "mt-0.5 font-mono text-[11px] text-gray-400" }, toDisplayString(unref(formatDateTime)(row.original.createdAt)), 1)
                  ];
                }
              }),
              "event-cell": withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_UBadge, {
                    color: eventMeta(row.original.event).color,
                    variant: "subtle",
                    size: "xs"
                  }, {
                    default: withCtx((_2, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`${ssrInterpolate(eventMeta(row.original.event).label)}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString(eventMeta(row.original.event).label), 1)
                        ];
                      }
                    }),
                    _: 2
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_UBadge, {
                      color: eventMeta(row.original.event).color,
                      variant: "subtle",
                      size: "xs"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(eventMeta(row.original.event).label), 1)
                      ]),
                      _: 2
                    }, 1032, ["color"])
                  ];
                }
              }),
              "version-cell": withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="font-mono text-xs text-gray-800 dark:text-gray-200"${_scopeId2}>${ssrInterpolate(row.original.fromVersion ? `${row.original.fromVersion} \u2192 ` : "")}${ssrInterpolate(row.original.version || "-")}</span>`);
                } else {
                  return [
                    createVNode("span", { class: "font-mono text-xs text-gray-800 dark:text-gray-200" }, toDisplayString(row.original.fromVersion ? `${row.original.fromVersion} \u2192 ` : "") + toDisplayString(row.original.version || "-"), 1)
                  ];
                }
              }),
              "spec-cell": withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p class="text-xs text-gray-700 dark:text-gray-300"${_scopeId2}>${ssrInterpolate(unref(formatHostSpecSummary)(row.original) || "-")}</p>`);
                  if (row.original.runtime) {
                    _push3(`<p class="mt-0.5 text-[11px] text-gray-400"${_scopeId2}>${ssrInterpolate(unref(formatRuntimeLabel)(row.original.runtime, row.original.runtimeVersion))}</p>`);
                  } else {
                    _push3(`<!---->`);
                  }
                } else {
                  return [
                    createVNode("p", { class: "text-xs text-gray-700 dark:text-gray-300" }, toDisplayString(unref(formatHostSpecSummary)(row.original) || "-"), 1),
                    row.original.runtime ? (openBlock(), createBlock("p", {
                      key: 0,
                      class: "mt-0.5 text-[11px] text-gray-400"
                    }, toDisplayString(unref(formatRuntimeLabel)(row.original.runtime, row.original.runtimeVersion)), 1)) : createCommentVNode("", true)
                  ];
                }
              }),
              "publicIp-cell": withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p class="font-mono text-xs text-gray-800 dark:text-gray-200"${_scopeId2}>${ssrInterpolate(row.original.publicIp || "-")}</p><p class="mt-0.5 text-[11px] text-gray-400"${_scopeId2}>${ssrInterpolate(formatLocation(row.original))}</p>`);
                } else {
                  return [
                    createVNode("p", { class: "font-mono text-xs text-gray-800 dark:text-gray-200" }, toDisplayString(row.original.publicIp || "-"), 1),
                    createVNode("p", { class: "mt-0.5 text-[11px] text-gray-400" }, toDisplayString(formatLocation(row.original)), 1)
                  ];
                }
              }),
              "source-cell": withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="text-xs text-gray-600 dark:text-gray-300"${_scopeId2}>${ssrInterpolate(sourceLabel(row.original.source))}</span>`);
                } else {
                  return [
                    createVNode("span", { class: "text-xs text-gray-600 dark:text-gray-300" }, toDisplayString(sourceLabel(row.original.source)), 1)
                  ];
                }
              }),
              empty: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p class="py-6 text-center text-sm text-gray-500 dark:text-gray-400"${_scopeId2}>\u8FD1 90 \u5929\u5185\u6682\u65E0\u660E\u7EC6\u4E8B\u4EF6</p>`);
                } else {
                  return [
                    createVNode("p", { class: "py-6 text-center text-sm text-gray-500 dark:text-gray-400" }, "\u8FD1 90 \u5929\u5185\u6682\u65E0\u660E\u7EC6\u4E8B\u4EF6")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            if (__props.total > __props.pageSize) {
              _push2(`<div class="mt-3 flex justify-center"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UPagination, {
                page: __props.page,
                total: __props.total,
                "items-per-page": __props.pageSize,
                max: 5,
                "onUpdate:page": ($event) => emit("update:page", $event)
              }, null, _parent2, _scopeId));
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-5 p-5" }, [
                createVNode("div", { class: "flex items-start justify-between gap-4 border-b border-gray-100 pb-3 dark:border-gray-800" }, [
                  createVNode("div", { class: "min-w-0" }, [
                    createVNode("div", { class: "flex flex-wrap items-center gap-2" }, [
                      createVNode("h3", { class: "text-base font-bold text-gray-900 dark:text-white" }, "\u4E3B\u673A\u753B\u50CF\u4E0E\u4E0A\u62A5\u8BB0\u5F55"),
                      ((_f = __props.server) == null ? void 0 : _f.edition) ? (openBlock(), createBlock(_component_UBadge, {
                        key: 0,
                        color: "primary",
                        variant: "subtle",
                        size: "xs"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(formatEditionLabel)(__props.server.edition)), 1)
                        ]),
                        _: 1
                      })) : createCommentVNode("", true),
                      ((_g = __props.server) == null ? void 0 : _g.currentVersion) ? (openBlock(), createBlock(_component_UBadge, {
                        key: 1,
                        color: "neutral",
                        variant: "subtle",
                        size: "xs",
                        class: "font-mono"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" v" + toDisplayString(__props.server.currentVersion), 1)
                        ]),
                        _: 1
                      })) : createCommentVNode("", true)
                    ]),
                    createVNode("div", { class: "mt-1 flex flex-wrap items-center gap-2 font-mono text-xs text-gray-500 dark:text-gray-400" }, [
                      createVNode("span", null, toDisplayString(((_h = __props.server) == null ? void 0 : _h.publicIp) || (__props.server && unref(isAnonymizedServer)(__props.server) ? "\u5DF2\u533F\u540D (>90\u5929)" : "-")), 1),
                      createVNode("span", null, "\xB7"),
                      createVNode("span", { class: "truncate" }, toDisplayString(((_i = __props.server) == null ? void 0 : _i.installId) || "-"), 1),
                      ((_j = __props.server) == null ? void 0 : _j.installId) ? (openBlock(), createBlock(_component_UButton, {
                        key: 0,
                        color: "neutral",
                        variant: "ghost",
                        icon: "ph:copy",
                        size: "xs",
                        onClick: ($event) => emit("copy", __props.server.installId)
                      }, null, 8, ["onClick"])) : createCommentVNode("", true)
                    ])
                  ]),
                  createVNode(_component_UButton, {
                    color: "neutral",
                    variant: "ghost",
                    icon: "ph:x",
                    onClick: ($event) => emit("update:open", false)
                  }, null, 8, ["onClick"])
                ]),
                __props.server ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "rounded-xl border border-gray-200 bg-gray-50/70 p-4 dark:border-gray-800 dark:bg-black/25"
                }, [
                  createVNode("div", { class: "mb-3 flex items-center justify-between" }, [
                    createVNode("span", { class: "text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, " \u5B89\u88C5\u4E3B\u673A\u753B\u50CF "),
                    !hasHostProfile.value ? (openBlock(), createBlock("span", {
                      key: 0,
                      class: "text-[11px] text-gray-400"
                    }, " \u786C\u4EF6\u89C4\u683C\u7531\u65B0\u7248\u5BA2\u6237\u7AEF\u5728\u5B89\u88C5 / \u5347\u7EA7\u65F6\u81EA\u52A8\u8865\u5168 ")) : createCommentVNode("", true)
                  ]),
                  createVNode("div", { class: "grid grid-cols-2 gap-3 text-xs sm:grid-cols-3 lg:grid-cols-4" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(profileFields.value, (field) => {
                      return openBlock(), createBlock("div", {
                        key: field.label,
                        class: "min-w-0"
                      }, [
                        createVNode("p", { class: "text-[11px] text-gray-400" }, toDisplayString(field.label), 1),
                        createVNode("p", {
                          class: "mt-0.5 truncate font-medium text-gray-800 dark:text-gray-100",
                          title: field.value
                        }, toDisplayString(field.value), 9, ["title"])
                      ]);
                    }), 128))
                  ])
                ])) : createCommentVNode("", true),
                __props.error ? (openBlock(), createBlock(_component_UAlert, {
                  key: 1,
                  color: "error",
                  variant: "subtle",
                  icon: "ph:warning",
                  title: __props.error
                }, null, 8, ["title"])) : createCommentVNode("", true),
                createVNode("div", null, [
                  createVNode("div", { class: "mb-2 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400" }, [
                    createVNode("span", { class: "font-semibold text-gray-700 dark:text-gray-300" }, "\u5B89\u88C5\u4E0E\u5347\u7EA7\u6D41\u6C34\uFF08\u8FD1 90 \u5929\u4FDD\u7559\uFF09"),
                    createVNode("span", null, "\u5171 " + toDisplayString(__props.total) + " \u6761", 1)
                  ]),
                  createVNode(_component_UTable, {
                    data: __props.events,
                    columns: eventColumns,
                    loading: __props.loading,
                    class: "max-h-[48vh] min-w-full"
                  }, {
                    "createdAt-cell": withCtx(({ row }) => [
                      createVNode("p", { class: "text-xs font-medium text-gray-800 dark:text-gray-200" }, toDisplayString(unref(formatRelativeTime)(row.original.createdAt)), 1),
                      createVNode("p", { class: "mt-0.5 font-mono text-[11px] text-gray-400" }, toDisplayString(unref(formatDateTime)(row.original.createdAt)), 1)
                    ]),
                    "event-cell": withCtx(({ row }) => [
                      createVNode(_component_UBadge, {
                        color: eventMeta(row.original.event).color,
                        variant: "subtle",
                        size: "xs"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(eventMeta(row.original.event).label), 1)
                        ]),
                        _: 2
                      }, 1032, ["color"])
                    ]),
                    "version-cell": withCtx(({ row }) => [
                      createVNode("span", { class: "font-mono text-xs text-gray-800 dark:text-gray-200" }, toDisplayString(row.original.fromVersion ? `${row.original.fromVersion} \u2192 ` : "") + toDisplayString(row.original.version || "-"), 1)
                    ]),
                    "spec-cell": withCtx(({ row }) => [
                      createVNode("p", { class: "text-xs text-gray-700 dark:text-gray-300" }, toDisplayString(unref(formatHostSpecSummary)(row.original) || "-"), 1),
                      row.original.runtime ? (openBlock(), createBlock("p", {
                        key: 0,
                        class: "mt-0.5 text-[11px] text-gray-400"
                      }, toDisplayString(unref(formatRuntimeLabel)(row.original.runtime, row.original.runtimeVersion)), 1)) : createCommentVNode("", true)
                    ]),
                    "publicIp-cell": withCtx(({ row }) => [
                      createVNode("p", { class: "font-mono text-xs text-gray-800 dark:text-gray-200" }, toDisplayString(row.original.publicIp || "-"), 1),
                      createVNode("p", { class: "mt-0.5 text-[11px] text-gray-400" }, toDisplayString(formatLocation(row.original)), 1)
                    ]),
                    "source-cell": withCtx(({ row }) => [
                      createVNode("span", { class: "text-xs text-gray-600 dark:text-gray-300" }, toDisplayString(sourceLabel(row.original.source)), 1)
                    ]),
                    empty: withCtx(() => [
                      createVNode("p", { class: "py-6 text-center text-sm text-gray-500 dark:text-gray-400" }, "\u8FD1 90 \u5929\u5185\u6682\u65E0\u660E\u7EC6\u4E8B\u4EF6")
                    ]),
                    _: 1
                  }, 8, ["data", "loading"]),
                  __props.total > __props.pageSize ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "mt-3 flex justify-center"
                  }, [
                    createVNode(_component_UPagination, {
                      page: __props.page,
                      total: __props.total,
                      "items-per-page": __props.pageSize,
                      max: 5,
                      "onUpdate:page": ($event) => emit("update:page", $event)
                    }, null, 8, ["page", "total", "items-per-page", "onUpdate:page"])
                  ])) : createCommentVNode("", true)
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
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/panel/admin/components/installs/InstallServerDetailModal.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "InstallServersTable",
  __ssrInlineRender: true,
  props: {
    servers: {},
    total: {},
    page: {},
    pageSize: {},
    loading: { type: Boolean },
    latestVersion: {}
  },
  emits: ["update:page", "detail", "copy"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const { formatDateTime } = useFormatTime();
    const columns = [
      { accessorKey: "publicIp", header: "\u516C\u7F51 IP / \u5730\u533A" },
      { accessorKey: "currentVersion", header: "\u7248\u672C" },
      { id: "host", header: "\u4E3B\u673A\u73AF\u5883 / \u89C4\u683C" },
      { id: "counts", header: "\u5B89\u88C5 / \u5347\u7EA7" },
      { accessorKey: "lastSeenAt", header: "\u6D3B\u8DC3\u65F6\u95F4" },
      { id: "actions", header: "" }
    ];
    const isLatestVersion = (ver) => Boolean(ver && props.latestVersion && ver === props.latestVersion);
    const formatLocation = (item) => {
      const country = item.country ? formatCountryLabel(item.country) : "";
      return [...new Set([country, item.region, item.city].filter(Boolean))].join(" \xB7 ") || "-";
    };
    const formatSystem = (server) => [[server.os, server.arch].filter(Boolean).join("/"), server.distro].filter(Boolean).join(" \xB7 ") || "-";
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UTable = _sfc_main$A;
      const _component_UBadge = _sfc_main$z;
      const _component_UButton = _sfc_main$E;
      const _component_UPagination = _sfc_main$y;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-4" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_UTable, {
        data: __props.servers,
        columns,
        loading: __props.loading,
        sticky: "",
        class: "min-w-full"
      }, {
        "publicIp-cell": withCtx(({ row }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center gap-1.5"${_scopeId}><span class="${ssrRenderClass([unref(isServerActive)(row.original.lastSeenAt, 30) ? "bg-emerald-500" : "bg-gray-300 dark:bg-gray-600", "h-2 w-2 shrink-0 rounded-full"])}"${ssrRenderAttr("title", unref(isServerActive)(row.original.lastSeenAt, 30) ? "30 \u5929\u5185\u6D3B\u8DC3" : "\u8D85\u8FC7 30 \u5929\u672A\u4E0A\u62A5")}${_scopeId}></span>`);
            if (row.original.publicIp) {
              _push2(`<p class="font-mono text-sm text-gray-800 dark:text-gray-200"${_scopeId}>${ssrInterpolate(row.original.publicIp)}</p>`);
            } else if (unref(isAnonymizedServer)(row.original)) {
              _push2(ssrRenderComponent(_component_UBadge, {
                color: "neutral",
                variant: "subtle",
                size: "xs"
              }, {
                default: withCtx((_, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` \u5DF2\u533F\u540D (&gt;90\u5929) `);
                  } else {
                    return [
                      createTextVNode(" \u5DF2\u533F\u540D (>90\u5929) ")
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            } else {
              _push2(`<span class="text-sm text-gray-400"${_scopeId}>-</span>`);
            }
            _push2(`</div><p class="mt-0.5 pl-3.5 text-xs text-gray-500 dark:text-gray-400"${_scopeId}>${ssrInterpolate(formatLocation(row.original))}</p>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center gap-1.5" }, [
                createVNode("span", {
                  class: ["h-2 w-2 shrink-0 rounded-full", unref(isServerActive)(row.original.lastSeenAt, 30) ? "bg-emerald-500" : "bg-gray-300 dark:bg-gray-600"],
                  title: unref(isServerActive)(row.original.lastSeenAt, 30) ? "30 \u5929\u5185\u6D3B\u8DC3" : "\u8D85\u8FC7 30 \u5929\u672A\u4E0A\u62A5"
                }, null, 10, ["title"]),
                row.original.publicIp ? (openBlock(), createBlock("p", {
                  key: 0,
                  class: "font-mono text-sm text-gray-800 dark:text-gray-200"
                }, toDisplayString(row.original.publicIp), 1)) : unref(isAnonymizedServer)(row.original) ? (openBlock(), createBlock(_component_UBadge, {
                  key: 1,
                  color: "neutral",
                  variant: "subtle",
                  size: "xs"
                }, {
                  default: withCtx(() => [
                    createTextVNode(" \u5DF2\u533F\u540D (>90\u5929) ")
                  ]),
                  _: 1
                })) : (openBlock(), createBlock("span", {
                  key: 2,
                  class: "text-sm text-gray-400"
                }, "-"))
              ]),
              createVNode("p", { class: "mt-0.5 pl-3.5 text-xs text-gray-500 dark:text-gray-400" }, toDisplayString(formatLocation(row.original)), 1)
            ];
          }
        }),
        "currentVersion-cell": withCtx(({ row }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex flex-wrap items-center gap-1.5"${_scopeId}>`);
            if (row.original.currentVersion) {
              _push2(ssrRenderComponent(_component_UBadge, {
                color: isLatestVersion(row.original.currentVersion) ? "success" : "neutral",
                variant: "subtle",
                size: "xs",
                class: "font-mono"
              }, {
                default: withCtx((_, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` v${ssrInterpolate(row.original.currentVersion)}`);
                  } else {
                    return [
                      createTextVNode(" v" + toDisplayString(row.original.currentVersion), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            } else {
              _push2(`<span class="text-xs text-gray-400"${_scopeId}>-</span>`);
            }
            if (row.original.edition) {
              _push2(ssrRenderComponent(_component_UBadge, {
                color: "primary",
                variant: "soft",
                size: "xs"
              }, {
                default: withCtx((_, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(row.original.edition)}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(row.original.edition), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><p class="mt-1 text-[11px] text-gray-500 dark:text-gray-400"${_scopeId}>`);
            if (row.original.firstVersion) {
              _push2(`<span${_scopeId}>\u9996\u88C5 ${ssrInterpolate(row.original.firstVersion)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            if (row.original.firstVersion && row.original.agentVersion) {
              _push2(`<span${_scopeId}> \xB7 </span>`);
            } else {
              _push2(`<!---->`);
            }
            if (row.original.agentVersion) {
              _push2(`<span${_scopeId}>agent ${ssrInterpolate(row.original.agentVersion)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</p>`);
          } else {
            return [
              createVNode("div", { class: "flex flex-wrap items-center gap-1.5" }, [
                row.original.currentVersion ? (openBlock(), createBlock(_component_UBadge, {
                  key: 0,
                  color: isLatestVersion(row.original.currentVersion) ? "success" : "neutral",
                  variant: "subtle",
                  size: "xs",
                  class: "font-mono"
                }, {
                  default: withCtx(() => [
                    createTextVNode(" v" + toDisplayString(row.original.currentVersion), 1)
                  ]),
                  _: 2
                }, 1032, ["color"])) : (openBlock(), createBlock("span", {
                  key: 1,
                  class: "text-xs text-gray-400"
                }, "-")),
                row.original.edition ? (openBlock(), createBlock(_component_UBadge, {
                  key: 2,
                  color: "primary",
                  variant: "soft",
                  size: "xs"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(row.original.edition), 1)
                  ]),
                  _: 2
                }, 1024)) : createCommentVNode("", true)
              ]),
              createVNode("p", { class: "mt-1 text-[11px] text-gray-500 dark:text-gray-400" }, [
                row.original.firstVersion ? (openBlock(), createBlock("span", { key: 0 }, "\u9996\u88C5 " + toDisplayString(row.original.firstVersion), 1)) : createCommentVNode("", true),
                row.original.firstVersion && row.original.agentVersion ? (openBlock(), createBlock("span", { key: 1 }, " \xB7 ")) : createCommentVNode("", true),
                row.original.agentVersion ? (openBlock(), createBlock("span", { key: 2 }, "agent " + toDisplayString(row.original.agentVersion), 1)) : createCommentVNode("", true)
              ])
            ];
          }
        }),
        "host-cell": withCtx(({ row }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="text-sm text-gray-800 dark:text-gray-200"${_scopeId}>${ssrInterpolate(formatSystem(row.original))}</p><div class="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400"${_scopeId}>`);
            if (unref(formatHostSpecSummary)(row.original)) {
              _push2(`<span class="font-mono text-gray-700 dark:text-gray-300"${_scopeId}>${ssrInterpolate(unref(formatHostSpecSummary)(row.original))}</span>`);
            } else {
              _push2(`<!---->`);
            }
            if (row.original.virt) {
              _push2(`<span class="rounded bg-gray-100 px-1.5 py-0.5 text-[11px] dark:bg-gray-800"${_scopeId}>${ssrInterpolate(unref(formatVirtLabel)(row.original.virt))}</span>`);
            } else {
              _push2(`<!---->`);
            }
            if (row.original.runtime) {
              _push2(`<span class="rounded bg-cyan-50 px-1.5 py-0.5 text-[11px] text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300"${_scopeId}>${ssrInterpolate(unref(formatRuntimeLabel)(row.original.runtime, row.original.runtimeVersion))}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("p", { class: "text-sm text-gray-800 dark:text-gray-200" }, toDisplayString(formatSystem(row.original)), 1),
              createVNode("div", { class: "mt-1 flex flex-wrap items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400" }, [
                unref(formatHostSpecSummary)(row.original) ? (openBlock(), createBlock("span", {
                  key: 0,
                  class: "font-mono text-gray-700 dark:text-gray-300"
                }, toDisplayString(unref(formatHostSpecSummary)(row.original)), 1)) : createCommentVNode("", true),
                row.original.virt ? (openBlock(), createBlock("span", {
                  key: 1,
                  class: "rounded bg-gray-100 px-1.5 py-0.5 text-[11px] dark:bg-gray-800"
                }, toDisplayString(unref(formatVirtLabel)(row.original.virt)), 1)) : createCommentVNode("", true),
                row.original.runtime ? (openBlock(), createBlock("span", {
                  key: 2,
                  class: "rounded bg-cyan-50 px-1.5 py-0.5 text-[11px] text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300"
                }, toDisplayString(unref(formatRuntimeLabel)(row.original.runtime, row.original.runtimeVersion)), 1)) : createCommentVNode("", true)
              ])
            ];
          }
        }),
        "counts-cell": withCtx(({ row }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="font-mono text-sm text-gray-700 dark:text-gray-300"${_scopeId}>${ssrInterpolate(row.original.installCount)} / ${ssrInterpolate(row.original.upgradeCount)}</span>`);
            if (row.original.upgradeFailedCount) {
              _push2(ssrRenderComponent(_component_UBadge, {
                color: "error",
                variant: "subtle",
                size: "xs",
                class: "ml-2"
              }, {
                default: withCtx((_, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` \u5931\u8D25 ${ssrInterpolate(row.original.upgradeFailedCount)}`);
                  } else {
                    return [
                      createTextVNode(" \u5931\u8D25 " + toDisplayString(row.original.upgradeFailedCount), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode("span", { class: "font-mono text-sm text-gray-700 dark:text-gray-300" }, toDisplayString(row.original.installCount) + " / " + toDisplayString(row.original.upgradeCount), 1),
              row.original.upgradeFailedCount ? (openBlock(), createBlock(_component_UBadge, {
                key: 0,
                color: "error",
                variant: "subtle",
                size: "xs",
                class: "ml-2"
              }, {
                default: withCtx(() => [
                  createTextVNode(" \u5931\u8D25 " + toDisplayString(row.original.upgradeFailedCount), 1)
                ]),
                _: 2
              }, 1024)) : createCommentVNode("", true)
            ];
          }
        }),
        "lastSeenAt-cell": withCtx(({ row }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="text-sm text-gray-800 dark:text-gray-200"${ssrRenderAttr("title", unref(formatDateTime)(row.original.lastSeenAt))}${_scopeId}>${ssrInterpolate(unref(formatRelativeTime)(row.original.lastSeenAt))}</p><p class="mt-0.5 font-mono text-[11px] text-gray-400"${_scopeId}> \u9996\u6B21 ${ssrInterpolate(unref(formatRelativeTime)(row.original.firstSeenAt))}</p>`);
          } else {
            return [
              createVNode("p", {
                class: "text-sm text-gray-800 dark:text-gray-200",
                title: unref(formatDateTime)(row.original.lastSeenAt)
              }, toDisplayString(unref(formatRelativeTime)(row.original.lastSeenAt)), 9, ["title"]),
              createVNode("p", { class: "mt-0.5 font-mono text-[11px] text-gray-400" }, " \u9996\u6B21 " + toDisplayString(unref(formatRelativeTime)(row.original.firstSeenAt)), 1)
            ];
          }
        }),
        "actions-cell": withCtx(({ row }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center justify-end gap-1"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "ghost",
              size: "xs",
              icon: "ph:copy",
              title: `\u590D\u5236 install_id: ${row.original.installId}`,
              onClick: ($event) => emit("copy", row.original.installId)
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "soft",
              size: "xs",
              icon: "ph:list-bullets",
              onClick: ($event) => emit("detail", row.original)
            }, {
              default: withCtx((_, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` \u8BE6\u60C5 `);
                } else {
                  return [
                    createTextVNode(" \u8BE6\u60C5 ")
                  ];
                }
              }),
              _: 2
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center justify-end gap-1" }, [
                createVNode(_component_UButton, {
                  color: "neutral",
                  variant: "ghost",
                  size: "xs",
                  icon: "ph:copy",
                  title: `\u590D\u5236 install_id: ${row.original.installId}`,
                  onClick: ($event) => emit("copy", row.original.installId)
                }, null, 8, ["title", "onClick"]),
                createVNode(_component_UButton, {
                  color: "neutral",
                  variant: "soft",
                  size: "xs",
                  icon: "ph:list-bullets",
                  onClick: ($event) => emit("detail", row.original)
                }, {
                  default: withCtx(() => [
                    createTextVNode(" \u8BE6\u60C5 ")
                  ]),
                  _: 1
                }, 8, ["onClick"])
              ])
            ];
          }
        }),
        empty: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="py-8 text-center text-sm text-gray-500 dark:text-gray-400"${_scopeId}>\u6682\u65E0\u7B26\u5408\u6761\u4EF6\u7684\u670D\u52A1\u5668\u8BB0\u5F55</p>`);
          } else {
            return [
              createVNode("p", { class: "py-8 text-center text-sm text-gray-500 dark:text-gray-400" }, "\u6682\u65E0\u7B26\u5408\u6761\u4EF6\u7684\u670D\u52A1\u5668\u8BB0\u5F55")
            ];
          }
        }),
        _: 1
      }, _parent));
      if (__props.total > __props.pageSize) {
        _push(`<div class="flex justify-center border-t border-gray-200 px-4 pt-4 dark:border-gray-800/50">`);
        _push(ssrRenderComponent(_component_UPagination, {
          page: __props.page,
          total: __props.total,
          "items-per-page": __props.pageSize,
          max: 5,
          "onUpdate:page": ($event) => emit("update:page", $event)
        }, null, _parent));
        _push(`</div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/panel/admin/components/installs/InstallServersTable.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "InstallTrendChart",
  __ssrInlineRender: true,
  props: {
    points: {},
    days: {},
    loading: { type: Boolean }
  },
  setup(__props) {
    const props = __props;
    const SERIES = [
      { key: "install_success", label: "\u65B0\u88C5", dotClass: "bg-emerald-500" },
      { key: "upgrade_success", label: "\u5347\u7EA7\u6210\u529F", dotClass: "bg-blue-500" },
      { key: "upgrade_failed", label: "\u5347\u7EA7\u5931\u8D25", dotClass: "bg-red-500" },
      { key: "agent_upgrade_success", label: "Agent", dotClass: "bg-slate-400" }
    ];
    const visibleSeries = reactive({
      install_success: true,
      upgrade_success: true,
      upgrade_failed: true,
      agent_upgrade_success: true
    });
    const toggleSeries = (key) => {
      visibleSeries[key] = !visibleSeries[key];
    };
    const hoveredIndex = ref(null);
    const hoveredPoint = computed(() => {
      var _a;
      return hoveredIndex.value !== null ? (_a = props.points[hoveredIndex.value]) != null ? _a : null : null;
    });
    const visibleCount = (point) => (visibleSeries.install_success ? point.install_success : 0) + (visibleSeries.upgrade_success ? point.upgrade_success : 0) + (visibleSeries.upgrade_failed ? point.upgrade_failed : 0) + (visibleSeries.agent_upgrade_success ? point.agent_upgrade_success : 0);
    const seriesTotals = computed(() => {
      const acc = {
        install_success: 0,
        upgrade_success: 0,
        upgrade_failed: 0,
        agent_upgrade_success: 0
      };
      for (const p of props.points) {
        acc.install_success += p.install_success;
        acc.upgrade_success += p.upgrade_success;
        acc.upgrade_failed += p.upgrade_failed;
        acc.agent_upgrade_success += p.agent_upgrade_success;
      }
      return acc;
    });
    const windowTotal = computed(() => props.points.reduce((sum, p) => sum + visibleCount(p), 0));
    const peakValue = computed(() => props.points.reduce((max, p) => Math.max(max, visibleCount(p)), 0));
    const maxBarValue = computed(() => Math.max(1, peakValue.value));
    const yTicks = computed(() => {
      const max = maxBarValue.value;
      const mid = Math.ceil(max / 2);
      return [max, mid, 0];
    });
    const xLabels = computed(() => {
      const list = props.points;
      if (!list.length) return [];
      if (list.length <= 7) return list.map((p) => p.date.slice(5));
      const indices = [0, Math.floor(list.length / 3), Math.floor(list.length * 2 / 3), list.length - 1];
      return [...new Set(indices)].map((i) => list[i].date.slice(5));
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UCard = _sfc_main$t;
      const _component_UIcon = _sfc_main$J;
      _push(ssrRenderComponent(_component_UCard, mergeProps({ class: "border border-gray-200 bg-white dark:border-gray-800/60 dark:bg-[#121214]" }, _attrs), {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"${_scopeId}><div class="flex items-center gap-2 font-semibold text-gray-900 dark:text-white"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:chart-bar",
              class: "h-5 w-5 text-blue-500"
            }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>\u6BCF\u65E5\u5B89\u88C5\u4E0E\u5347\u7EA7\u8D8B\u52BF</span><span class="text-xs font-normal text-gray-500 dark:text-gray-400"${_scopeId}> \u8FD1 ${ssrInterpolate(__props.days)} \u5929 \xB7 \u5171 ${ssrInterpolate(windowTotal.value)} \u6B21\u4E8B\u4EF6 </span></div><div class="flex flex-wrap items-center gap-1.5"${_scopeId}><!--[-->`);
            ssrRenderList(SERIES, (series) => {
              _push2(`<button type="button" class="${ssrRenderClass([visibleSeries[series.key] ? "border-gray-200 bg-gray-50 text-gray-800 dark:border-gray-700 dark:bg-gray-800/70 dark:text-gray-100" : "border-transparent bg-transparent text-gray-400 line-through dark:text-gray-500", "inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs transition"])}"${_scopeId}><span class="${ssrRenderClass([series.dotClass, "h-2 w-2 rounded-full"])}"${_scopeId}></span><span${_scopeId}>${ssrInterpolate(series.label)}</span><span class="font-mono text-[11px] opacity-75"${_scopeId}>${ssrInterpolate(seriesTotals.value[series.key])}</span></button>`);
            });
            _push2(`<!--]--></div></div>`);
          } else {
            return [
              createVNode("div", { class: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between" }, [
                createVNode("div", { class: "flex items-center gap-2 font-semibold text-gray-900 dark:text-white" }, [
                  createVNode(_component_UIcon, {
                    name: "ph:chart-bar",
                    class: "h-5 w-5 text-blue-500"
                  }),
                  createVNode("span", null, "\u6BCF\u65E5\u5B89\u88C5\u4E0E\u5347\u7EA7\u8D8B\u52BF"),
                  createVNode("span", { class: "text-xs font-normal text-gray-500 dark:text-gray-400" }, " \u8FD1 " + toDisplayString(__props.days) + " \u5929 \xB7 \u5171 " + toDisplayString(windowTotal.value) + " \u6B21\u4E8B\u4EF6 ", 1)
                ]),
                createVNode("div", { class: "flex flex-wrap items-center gap-1.5" }, [
                  (openBlock(), createBlock(Fragment, null, renderList(SERIES, (series) => {
                    return createVNode("button", {
                      key: series.key,
                      type: "button",
                      class: ["inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs transition", visibleSeries[series.key] ? "border-gray-200 bg-gray-50 text-gray-800 dark:border-gray-700 dark:bg-gray-800/70 dark:text-gray-100" : "border-transparent bg-transparent text-gray-400 line-through dark:text-gray-500"],
                      onClick: ($event) => toggleSeries(series.key)
                    }, [
                      createVNode("span", {
                        class: ["h-2 w-2 rounded-full", series.dotClass]
                      }, null, 2),
                      createVNode("span", null, toDisplayString(series.label), 1),
                      createVNode("span", { class: "font-mono text-[11px] opacity-75" }, toDisplayString(seriesTotals.value[series.key]), 1)
                    ], 10, ["onClick"]);
                  }), 64))
                ])
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (__props.loading) {
              _push2(`<div class="flex h-52 items-end gap-1.5 pt-4"${_scopeId}><!--[-->`);
              ssrRenderList(18, (i) => {
                _push2(`<div class="flex-1 animate-pulse rounded-t bg-gray-100 dark:bg-gray-800" style="${ssrRenderStyle({ height: `${20 + i * 19 % 70}%` })}"${_scopeId}></div>`);
              });
              _push2(`<!--]--></div>`);
            } else if (!__props.points.length) {
              _push2(`<div class="flex h-52 items-center justify-center text-sm text-gray-500 dark:text-gray-400"${_scopeId}> \u6682\u65E0\u8D8B\u52BF\u6570\u636E </div>`);
            } else {
              _push2(`<div class="relative"${_scopeId}><div class="mb-3 flex min-h-6 flex-wrap items-center justify-between gap-2 rounded-lg bg-gray-50 px-3 py-1.5 text-xs dark:bg-black/30"${_scopeId}>`);
              if (hoveredPoint.value) {
                _push2(`<!--[--><span class="font-mono font-medium text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(hoveredPoint.value.date)}</span><div class="flex flex-wrap items-center gap-3"${_scopeId}>`);
                if (visibleSeries.install_success) {
                  _push2(`<span class="text-emerald-600 dark:text-emerald-400"${_scopeId}> \u5B89\u88C5 ${ssrInterpolate(hoveredPoint.value.install_success)}</span>`);
                } else {
                  _push2(`<!---->`);
                }
                if (visibleSeries.upgrade_success) {
                  _push2(`<span class="text-blue-600 dark:text-blue-400"${_scopeId}> \u5347\u7EA7 ${ssrInterpolate(hoveredPoint.value.upgrade_success)}</span>`);
                } else {
                  _push2(`<!---->`);
                }
                if (visibleSeries.upgrade_failed) {
                  _push2(`<span class="text-red-600 dark:text-red-400"${_scopeId}> \u5931\u8D25 ${ssrInterpolate(hoveredPoint.value.upgrade_failed)}</span>`);
                } else {
                  _push2(`<!---->`);
                }
                if (visibleSeries.agent_upgrade_success) {
                  _push2(`<span class="text-slate-600 dark:text-slate-300"${_scopeId}> Agent ${ssrInterpolate(hoveredPoint.value.agent_upgrade_success)}</span>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`<span class="font-mono font-semibold text-gray-800 dark:text-gray-100"${_scopeId}> \u5408\u8BA1 ${ssrInterpolate(visibleCount(hoveredPoint.value))}</span></div><!--]-->`);
              } else {
                _push2(`<!--[--><span class="text-gray-500 dark:text-gray-400"${_scopeId}>\u60AC\u505C\u67F1\u6761\u67E5\u770B\u5F53\u65E5\u4E8B\u4EF6\u660E\u7EC6\uFF08\u6309 UTC \u81EA\u7136\u65E5\u6C47\u603B\uFF09</span><span class="font-mono text-gray-500 dark:text-gray-400"${_scopeId}>\u5CF0\u503C ${ssrInterpolate(peakValue.value)} / \u5929</span><!--]-->`);
              }
              _push2(`</div><div class="relative h-44 select-none"${_scopeId}><div class="pointer-events-none absolute inset-0 flex flex-col justify-between"${_scopeId}><!--[-->`);
              ssrRenderList(yTicks.value, (tick) => {
                _push2(`<div class="flex items-center gap-2 border-t border-dashed border-gray-100 first:border-t-0 dark:border-gray-800/80"${_scopeId}><span class="w-6 text-right font-mono text-[10px] text-gray-400"${_scopeId}>${ssrInterpolate(tick)}</span></div>`);
              });
              _push2(`<!--]--></div><div class="${ssrRenderClass([__props.points.length > 45 ? "gap-0.5" : "gap-1", "absolute inset-y-0 right-0 left-8 flex items-end pt-1"])}"${_scopeId}><!--[-->`);
              ssrRenderList(__props.points, (point, index) => {
                _push2(`<div class="${ssrRenderClass([hoveredIndex.value === index ? "bg-gray-100/80 dark:bg-white/5" : "", "group relative flex h-full flex-1 cursor-pointer flex-col justify-end rounded-t transition-colors"])}"${_scopeId}>`);
                if (visibleCount(point) > 0) {
                  _push2(`<div class="mx-auto flex w-full max-w-5 flex-col-reverse overflow-hidden rounded-t-sm transition-all" style="${ssrRenderStyle({ height: `${Math.max(4, Math.round(visibleCount(point) / maxBarValue.value * 100))}%` })}"${_scopeId}>`);
                  if (visibleSeries.install_success && point.install_success > 0) {
                    _push2(`<div class="w-full bg-emerald-500" style="${ssrRenderStyle({ flexGrow: point.install_success })}"${_scopeId}></div>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  if (visibleSeries.upgrade_success && point.upgrade_success > 0) {
                    _push2(`<div class="w-full bg-blue-500" style="${ssrRenderStyle({ flexGrow: point.upgrade_success })}"${_scopeId}></div>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  if (visibleSeries.agent_upgrade_success && point.agent_upgrade_success > 0) {
                    _push2(`<div class="w-full bg-slate-400 dark:bg-slate-500" style="${ssrRenderStyle({ flexGrow: point.agent_upgrade_success })}"${_scopeId}></div>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  if (visibleSeries.upgrade_failed && point.upgrade_failed > 0) {
                    _push2(`<div class="w-full bg-red-500" style="${ssrRenderStyle({ flexGrow: point.upgrade_failed })}"${_scopeId}></div>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  _push2(`</div>`);
                } else {
                  _push2(`<div class="mx-auto h-0.5 w-full max-w-5 rounded bg-gray-100 dark:bg-gray-800/80"${_scopeId}></div>`);
                }
                _push2(`</div>`);
              });
              _push2(`<!--]--></div></div><div class="mt-2 flex items-center justify-between pl-8 font-mono text-[10px] text-gray-400"${_scopeId}><!--[-->`);
              ssrRenderList(xLabels.value, (label) => {
                _push2(`<span${_scopeId}>${ssrInterpolate(label)}</span>`);
              });
              _push2(`<!--]--></div></div>`);
            }
          } else {
            return [
              __props.loading ? (openBlock(), createBlock("div", {
                key: 0,
                class: "flex h-52 items-end gap-1.5 pt-4"
              }, [
                (openBlock(), createBlock(Fragment, null, renderList(18, (i) => {
                  return createVNode("div", {
                    key: i,
                    class: "flex-1 animate-pulse rounded-t bg-gray-100 dark:bg-gray-800",
                    style: { height: `${20 + i * 19 % 70}%` }
                  }, null, 4);
                }), 64))
              ])) : !__props.points.length ? (openBlock(), createBlock("div", {
                key: 1,
                class: "flex h-52 items-center justify-center text-sm text-gray-500 dark:text-gray-400"
              }, " \u6682\u65E0\u8D8B\u52BF\u6570\u636E ")) : (openBlock(), createBlock("div", {
                key: 2,
                class: "relative"
              }, [
                createVNode("div", { class: "mb-3 flex min-h-6 flex-wrap items-center justify-between gap-2 rounded-lg bg-gray-50 px-3 py-1.5 text-xs dark:bg-black/30" }, [
                  hoveredPoint.value ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                    createVNode("span", { class: "font-mono font-medium text-gray-900 dark:text-white" }, toDisplayString(hoveredPoint.value.date), 1),
                    createVNode("div", { class: "flex flex-wrap items-center gap-3" }, [
                      visibleSeries.install_success ? (openBlock(), createBlock("span", {
                        key: 0,
                        class: "text-emerald-600 dark:text-emerald-400"
                      }, " \u5B89\u88C5 " + toDisplayString(hoveredPoint.value.install_success), 1)) : createCommentVNode("", true),
                      visibleSeries.upgrade_success ? (openBlock(), createBlock("span", {
                        key: 1,
                        class: "text-blue-600 dark:text-blue-400"
                      }, " \u5347\u7EA7 " + toDisplayString(hoveredPoint.value.upgrade_success), 1)) : createCommentVNode("", true),
                      visibleSeries.upgrade_failed ? (openBlock(), createBlock("span", {
                        key: 2,
                        class: "text-red-600 dark:text-red-400"
                      }, " \u5931\u8D25 " + toDisplayString(hoveredPoint.value.upgrade_failed), 1)) : createCommentVNode("", true),
                      visibleSeries.agent_upgrade_success ? (openBlock(), createBlock("span", {
                        key: 3,
                        class: "text-slate-600 dark:text-slate-300"
                      }, " Agent " + toDisplayString(hoveredPoint.value.agent_upgrade_success), 1)) : createCommentVNode("", true),
                      createVNode("span", { class: "font-mono font-semibold text-gray-800 dark:text-gray-100" }, " \u5408\u8BA1 " + toDisplayString(visibleCount(hoveredPoint.value)), 1)
                    ])
                  ], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                    createVNode("span", { class: "text-gray-500 dark:text-gray-400" }, "\u60AC\u505C\u67F1\u6761\u67E5\u770B\u5F53\u65E5\u4E8B\u4EF6\u660E\u7EC6\uFF08\u6309 UTC \u81EA\u7136\u65E5\u6C47\u603B\uFF09"),
                    createVNode("span", { class: "font-mono text-gray-500 dark:text-gray-400" }, "\u5CF0\u503C " + toDisplayString(peakValue.value) + " / \u5929", 1)
                  ], 64))
                ]),
                createVNode("div", { class: "relative h-44 select-none" }, [
                  createVNode("div", { class: "pointer-events-none absolute inset-0 flex flex-col justify-between" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(yTicks.value, (tick) => {
                      return openBlock(), createBlock("div", {
                        key: tick,
                        class: "flex items-center gap-2 border-t border-dashed border-gray-100 first:border-t-0 dark:border-gray-800/80"
                      }, [
                        createVNode("span", { class: "w-6 text-right font-mono text-[10px] text-gray-400" }, toDisplayString(tick), 1)
                      ]);
                    }), 128))
                  ]),
                  createVNode("div", {
                    class: ["absolute inset-y-0 right-0 left-8 flex items-end pt-1", __props.points.length > 45 ? "gap-0.5" : "gap-1"],
                    onMouseleave: ($event) => hoveredIndex.value = null
                  }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(__props.points, (point, index) => {
                      return openBlock(), createBlock("div", {
                        key: point.date,
                        class: ["group relative flex h-full flex-1 cursor-pointer flex-col justify-end rounded-t transition-colors", hoveredIndex.value === index ? "bg-gray-100/80 dark:bg-white/5" : ""],
                        onMouseenter: ($event) => hoveredIndex.value = index
                      }, [
                        visibleCount(point) > 0 ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "mx-auto flex w-full max-w-5 flex-col-reverse overflow-hidden rounded-t-sm transition-all",
                          style: { height: `${Math.max(4, Math.round(visibleCount(point) / maxBarValue.value * 100))}%` }
                        }, [
                          visibleSeries.install_success && point.install_success > 0 ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "w-full bg-emerald-500",
                            style: { flexGrow: point.install_success }
                          }, null, 4)) : createCommentVNode("", true),
                          visibleSeries.upgrade_success && point.upgrade_success > 0 ? (openBlock(), createBlock("div", {
                            key: 1,
                            class: "w-full bg-blue-500",
                            style: { flexGrow: point.upgrade_success }
                          }, null, 4)) : createCommentVNode("", true),
                          visibleSeries.agent_upgrade_success && point.agent_upgrade_success > 0 ? (openBlock(), createBlock("div", {
                            key: 2,
                            class: "w-full bg-slate-400 dark:bg-slate-500",
                            style: { flexGrow: point.agent_upgrade_success }
                          }, null, 4)) : createCommentVNode("", true),
                          visibleSeries.upgrade_failed && point.upgrade_failed > 0 ? (openBlock(), createBlock("div", {
                            key: 3,
                            class: "w-full bg-red-500",
                            style: { flexGrow: point.upgrade_failed }
                          }, null, 4)) : createCommentVNode("", true)
                        ], 4)) : (openBlock(), createBlock("div", {
                          key: 1,
                          class: "mx-auto h-0.5 w-full max-w-5 rounded bg-gray-100 dark:bg-gray-800/80"
                        }))
                      ], 42, ["onMouseenter"]);
                    }), 128))
                  ], 42, ["onMouseleave"])
                ]),
                createVNode("div", { class: "mt-2 flex items-center justify-between pl-8 font-mono text-[10px] text-gray-400" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(xLabels.value, (label) => {
                    return openBlock(), createBlock("span", { key: label }, toDisplayString(label), 1);
                  }), 128))
                ])
              ]))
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/panel/admin/components/installs/InstallTrendChart.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const PKG = "gopanel";
const API_BASE = "/api/admin/panel/installs";
const serverPageSize = 25;
const globalEventPageSize = 25;
const detailEventPageSize = 20;
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "install-stats",
  __ssrInlineRender: true,
  setup(__props) {
    const toast = useToast();
    const SCOPE_OPTIONS = [
      { value: "active", label: "\u8FD1 30 \u5929\u6D3B\u8DC3" },
      { value: "all", label: "\u5168\u90E8\u5386\u53F2" }
    ];
    const DAY_OPTIONS = [7, 30, 90];
    const ACTIVE_FILTERS = [
      { value: "", label: "\u5168\u90E8" },
      { value: "7d", label: "7 \u5929\u6D3B\u8DC3" },
      { value: "30d", label: "30 \u5929\u6D3B\u8DC3" },
      { value: "inactive", label: "\u6C89\u9ED8" }
    ];
    const scope = ref("active");
    const windowDays = ref(30);
    const activeTab = ref("servers");
    const stats = ref(null);
    const statsPending = ref(false);
    const loadError = ref("");
    const errorMessage = (error) => {
      const data = error == null ? void 0 : error.data;
      return (data == null ? void 0 : data.statusMessage) || (data == null ? void 0 : data.message) || (error instanceof Error ? error.message : "\u8BF7\u6C42\u5931\u8D25");
    };
    const loadStats = async () => {
      statsPending.value = true;
      try {
        stats.value = await $fetch(`${API_BASE}/stats`, {
          query: { pkg: PKG, days: windowDays.value, scope: scope.value }
        });
      } catch (error) {
        loadError.value = `\u7EDF\u8BA1\u52A0\u8F7D\u5931\u8D25\uFF1A${errorMessage(error)}`;
      } finally {
        statsPending.value = false;
      }
    };
    const kpiCards = computed(() => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m;
      const t = (_a = stats.value) == null ? void 0 : _a.totals;
      const w = (_b = stats.value) == null ? void 0 : _b.window;
      const c = (_c = stats.value) == null ? void 0 : _c.coverage;
      const successRate = w == null ? void 0 : w.upgradeSuccessRate;
      const successTone = successRate == null ? "text-gray-500 dark:text-gray-400" : successRate >= 95 ? "text-emerald-600 dark:text-emerald-400" : successRate >= 85 ? "text-amber-500 dark:text-amber-400" : "text-red-500 dark:text-red-400";
      return [
        {
          label: "\u8FD1 30 \u5929\u6D3B\u8DC3\u670D\u52A1\u5668",
          value: String((_d = t == null ? void 0 : t.active) != null ? _d : 0),
          tone: "text-emerald-600 dark:text-emerald-400",
          icon: "ph:pulse",
          iconClass: "text-emerald-500",
          hint: `7 \u5929\u6D3B\u8DC3 ${(_e = t == null ? void 0 : t.active7d) != null ? _e : 0} \u53F0 \xB7 \u7D2F\u8BA1 ${(_f = t == null ? void 0 : t.servers) != null ? _f : 0} \u53F0`
        },
        {
          label: `\u8FD1 ${windowDays.value} \u5929\u65B0\u589E\u5B89\u88C5`,
          value: String((_g = w == null ? void 0 : w.installs) != null ? _g : 0),
          tone: "text-blue-600 dark:text-blue-400",
          icon: "ph:download-simple",
          iconClass: "text-blue-500",
          hint: `\u7D2F\u8BA1\u5B89\u88C5 ${(_h = t == null ? void 0 : t.installs) != null ? _h : 0} \xB7 \u8FD1 90 \u5929\u72EC\u7ACB IP ${(_i = t == null ? void 0 : t.ips) != null ? _i : 0}`
        },
        {
          label: `\u5347\u7EA7\u6210\u529F\u7387\uFF08\u8FD1 ${windowDays.value} \u5929\uFF09`,
          value: successRate == null ? "-" : `${successRate}%`,
          tone: successTone,
          icon: "ph:shield-check",
          iconClass: "text-cyan-500",
          progress: successRate != null ? successRate : void 0,
          progressClass: successRate != null && successRate < 85 ? "bg-red-500" : "bg-emerald-500",
          hint: `\u6210\u529F ${(_j = w == null ? void 0 : w.upgrades) != null ? _j : 0} \xB7 \u5931\u8D25 ${(_k = w == null ? void 0 : w.upgradeFailures) != null ? _k : 0} \xB7 \u7D2F\u8BA1\u5347\u7EA7 ${(_l = t == null ? void 0 : t.upgrades) != null ? _l : 0}`
        },
        {
          label: "\u6700\u65B0\u7248\u672C\u8986\u76D6\u7387",
          value: (c == null ? void 0 : c.latestRate) == null ? "-" : `${c.latestRate}%`,
          tone: "text-gray-900 dark:text-white",
          icon: "ph:rocket-launch",
          iconClass: "text-violet-500",
          progress: (_m = c == null ? void 0 : c.latestRate) != null ? _m : void 0,
          progressClass: "bg-violet-500",
          hint: (c == null ? void 0 : c.latestVersion) ? `\u6700\u65B0 v${c.latestVersion} \xB7 \u6D3B\u8DC3\u8282\u70B9 ${c.latestCount}/${c.activeTotal} \u53F0` : "\u6682\u672A\u83B7\u53D6\u5230\u6700\u65B0\u7248\u672C\u4FE1\u606F"
        }
      ];
    });
    const hasHostProfileDistributions = computed(() => {
      var _a;
      const d = (_a = stats.value) == null ? void 0 : _a.distributions;
      if (!d) return false;
      return Boolean(d.virts.length || d.memTiers.length || d.cpuTiers.length || d.editions.length);
    });
    const filters = reactive({
      version: "",
      country: "",
      runtime: "",
      osArch: "",
      distroMajor: "",
      virt: "",
      edition: "",
      active: "",
      failedOnly: false
    });
    const keyword = ref("");
    const debouncedKeyword = ref("");
    let keywordTimer;
    watch(keyword, (value) => {
      clearTimeout(keywordTimer);
      keywordTimer = setTimeout(() => {
        debouncedKeyword.value = value.trim();
      }, 300);
    });
    const applyFilter = (key, value) => {
      filters[key] = value;
      activeTab.value = "servers";
    };
    const activeFilterChips = computed(() => {
      var _a;
      const chips = [];
      if (filters.version) chips.push({ key: "version", label: `\u7248\u672C: ${filters.version === UNKNOWN_VALUE_KEY ? "\u672A\u77E5" : `v${filters.version}`}` });
      if (filters.country) chips.push({ key: "country", label: `\u5730\u533A: ${formatCountryLabel(filters.country)}` });
      if (filters.runtime) chips.push({ key: "runtime", label: `\u8FD0\u884C\u65F6: ${filters.runtime === UNKNOWN_VALUE_KEY ? "\u672A\u68C0\u6D4B" : formatRuntimeLabel(filters.runtime)}` });
      if (filters.osArch) chips.push({ key: "osArch", label: `\u7CFB\u7EDF: ${filters.osArch}` });
      if (filters.distroMajor) chips.push({ key: "distroMajor", label: `\u53D1\u884C\u7248: ${filters.distroMajor === UNKNOWN_VALUE_KEY ? "\u672A\u77E5" : filters.distroMajor}` });
      if (filters.virt) chips.push({ key: "virt", label: `\u73AF\u5883: ${formatVirtLabel(filters.virt)}` });
      if (filters.edition) chips.push({ key: "edition", label: `\u5F62\u6001: ${formatEditionLabel(filters.edition)}` });
      if (filters.active) {
        const label = ((_a = ACTIVE_FILTERS.find((item) => item.value === filters.active)) == null ? void 0 : _a.label) || filters.active;
        chips.push({ key: "active", label: `\u6D3B\u8DC3\u5EA6: ${label}` });
      }
      if (filters.failedOnly) chips.push({ key: "failedOnly", label: "\u4EC5\u770B\u5347\u7EA7\u5931\u8D25" });
      return chips;
    });
    const clearSingleFilter = (key) => {
      if (key === "failedOnly") filters.failedOnly = false;
      else filters[key] = "";
    };
    const clearAllFilters = () => {
      filters.version = "";
      filters.country = "";
      filters.runtime = "";
      filters.osArch = "";
      filters.distroMajor = "";
      filters.virt = "";
      filters.edition = "";
      filters.active = "";
      filters.failedOnly = false;
      keyword.value = "";
    };
    const servers = ref([]);
    const serverTotal = ref(0);
    const serverPage = ref(1);
    const serversPending = ref(false);
    const loadServers = async () => {
      serversPending.value = true;
      try {
        const result = await $fetch(`${API_BASE}/servers`, {
          query: {
            pkg: PKG,
            page: serverPage.value,
            pageSize: serverPageSize,
            q: debouncedKeyword.value || void 0,
            version: filters.version || void 0,
            country: filters.country || void 0,
            runtime: filters.runtime || void 0,
            osArch: filters.osArch || void 0,
            distroMajor: filters.distroMajor || void 0,
            virt: filters.virt || void 0,
            edition: filters.edition || void 0,
            active: filters.active || void 0,
            failedOnly: filters.failedOnly ? "1" : void 0
          }
        });
        servers.value = result.servers;
        serverTotal.value = result.total;
      } catch (error) {
        loadError.value = `\u670D\u52A1\u5668\u5217\u8868\u52A0\u8F7D\u5931\u8D25\uFF1A${errorMessage(error)}`;
      } finally {
        serversPending.value = false;
      }
    };
    const globalEvents = ref([]);
    const globalEventTotal = ref(0);
    const globalEventPage = ref(1);
    const globalEventsPending = ref(false);
    const globalEventsError = ref("");
    const globalEventsLoaded = ref(false);
    const globalEventFilter = ref("");
    const loadGlobalEvents = async () => {
      globalEventsPending.value = true;
      globalEventsError.value = "";
      try {
        const result = await $fetch(`${API_BASE}/events`, {
          query: {
            pkg: PKG,
            page: globalEventPage.value,
            pageSize: globalEventPageSize,
            event: globalEventFilter.value || void 0
          }
        });
        globalEvents.value = result.events;
        globalEventTotal.value = result.total;
        globalEventsLoaded.value = true;
      } catch (error) {
        globalEventsError.value = `\u4E8B\u4EF6\u6D41\u6C34\u52A0\u8F7D\u5931\u8D25\uFF1A${errorMessage(error)}`;
      } finally {
        globalEventsPending.value = false;
      }
    };
    const switchToEventsTab = () => {
      activeTab.value = "events";
      if (!globalEventsLoaded.value) loadGlobalEvents();
    };
    const onGlobalEventFilterChange = (val) => {
      globalEventFilter.value = val;
      if (globalEventPage.value === 1) loadGlobalEvents();
      else globalEventPage.value = 1;
    };
    const detailOpen = ref(false);
    const selectedServer = ref(null);
    const detailEvents = ref([]);
    const detailEventTotal = ref(0);
    const detailEventPage = ref(1);
    const detailEventsPending = ref(false);
    const detailEventsError = ref("");
    const loadDetailEvents = async () => {
      if (!selectedServer.value) return;
      detailEventsPending.value = true;
      detailEventsError.value = "";
      try {
        const result = await $fetch(`${API_BASE}/events`, {
          query: {
            pkg: PKG,
            installId: selectedServer.value.installId,
            page: detailEventPage.value,
            pageSize: detailEventPageSize
          }
        });
        detailEvents.value = result.events;
        detailEventTotal.value = result.total;
      } catch (error) {
        detailEventsError.value = `\u8BB0\u5F55\u52A0\u8F7D\u5931\u8D25\uFF1A${errorMessage(error)}`;
      } finally {
        detailEventsPending.value = false;
      }
    };
    const openServerDetail = (server) => {
      selectedServer.value = server;
      detailEvents.value = [];
      detailEventTotal.value = 0;
      detailOpen.value = true;
      if (detailEventPage.value === 1) loadDetailEvents();
      else detailEventPage.value = 1;
    };
    const inspectServerById = async (installId) => {
      const cached = servers.value.find((s) => s.installId === installId);
      if (cached) {
        openServerDetail(cached);
        return;
      }
      try {
        const res = await $fetch(`${API_BASE}/servers`, {
          query: { pkg: PKG, q: installId, page: 1, pageSize: 5 }
        });
        const exact = res.servers.find((s) => s.installId === installId) || res.servers[0];
        if (exact) openServerDetail(exact);
      } catch (error) {
        toast.add({ title: `\u52A0\u8F7D\u4E3B\u673A\u8BE6\u60C5\u5931\u8D25\uFF1A${errorMessage(error)}`, color: "error" });
      }
    };
    const copyText = async (value) => {
      try {
        await (void 0).clipboard.writeText(value);
        toast.add({ title: "\u5DF2\u590D\u5236 install_id", color: "success" });
      } catch {
        toast.add({ title: "\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u9009\u62E9\u6587\u672C", color: "error" });
      }
    };
    const refreshAll = async () => {
      loadError.value = "";
      const jobs = [loadStats(), loadServers()];
      if (activeTab.value === "events" || globalEventsLoaded.value) jobs.push(loadGlobalEvents());
      await Promise.all(jobs);
    };
    watch([scope, windowDays], loadStats);
    watch(
      [
        debouncedKeyword,
        () => filters.version,
        () => filters.country,
        () => filters.runtime,
        () => filters.osArch,
        () => filters.distroMajor,
        () => filters.virt,
        () => filters.edition,
        () => filters.active,
        () => filters.failedOnly
      ],
      () => {
        if (serverPage.value === 1) loadServers();
        else serverPage.value = 1;
      }
    );
    watch(serverPage, loadServers);
    watch(globalEventPage, loadGlobalEvents);
    watch(detailEventPage, loadDetailEvents);
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q;
      const _component_UButton = _sfc_main$E;
      const _component_UAlert = _sfc_main$u;
      const _component_UCard = _sfc_main$t;
      const _component_UIcon = _sfc_main$J;
      const _component_UInput = _sfc_main$C;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"><div><h1 class="text-3xl font-bold tracking-tight text-gray-900 dark:text-white"> \u5B89\u88C5\u4E0E\u5347\u7EA7\u7EDF\u8BA1 </h1><p class="mt-2 text-sm text-gray-500 dark:text-gray-400"> \u533F\u540D\u7EDF\u8BA1 GoPanel \u5B89\u88C5\u589E\u957F\u3001\u7248\u672C\u6F14\u8FDB\u4E0E\u5B89\u88C5\u4E3B\u673A\u753B\u50CF\uFF1B\u70B9\u51FB\u4EFB\u610F\u5206\u5E03\u9879\u53EF\u8054\u52A8\u7B5B\u9009\u4E0B\u65B9\u670D\u52A1\u5668\u5217\u8868\u3002 </p></div><div class="flex flex-wrap items-center gap-2"><div class="inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5 dark:border-gray-800 dark:bg-[#121214]"><!--[-->`);
      ssrRenderList(SCOPE_OPTIONS, (opt) => {
        _push(`<button type="button" class="${ssrRenderClass([scope.value === opt.value ? "bg-white text-gray-900 shadow-xs dark:bg-gray-800 dark:text-white" : "text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200", "rounded-md px-2.5 py-1 text-xs font-medium transition"])}">${ssrInterpolate(opt.label)}</button>`);
      });
      _push(`<!--]--></div><div class="inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5 dark:border-gray-800 dark:bg-[#121214]"><!--[-->`);
      ssrRenderList(DAY_OPTIONS, (d) => {
        _push(`<button type="button" class="${ssrRenderClass([windowDays.value === d ? "bg-white text-gray-900 shadow-xs dark:bg-gray-800 dark:text-white" : "text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200", "rounded-md px-2.5 py-1 text-xs font-medium transition"])}">${ssrInterpolate(d)} \u5929 </button>`);
      });
      _push(`<!--]--></div>`);
      _push(ssrRenderComponent(_component_UButton, {
        color: "neutral",
        variant: "outline",
        size: "sm",
        icon: "ph:arrows-clockwise",
        loading: statsPending.value || serversPending.value || globalEventsPending.value,
        onClick: refreshAll
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` \u5237\u65B0 `);
          } else {
            return [
              createTextVNode(" \u5237\u65B0 ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
      if (loadError.value) {
        _push(ssrRenderComponent(_component_UAlert, {
          color: "error",
          variant: "subtle",
          icon: "ph:warning",
          title: loadError.value
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"><!--[-->`);
      ssrRenderList(kpiCards.value, (card) => {
        _push(ssrRenderComponent(_component_UCard, {
          key: card.label,
          class: "border border-gray-200 bg-white dark:border-gray-800/60 dark:bg-[#121214]"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="flex items-center justify-between gap-2"${_scopeId}><p class="text-xs font-medium text-gray-500 dark:text-gray-400"${_scopeId}>${ssrInterpolate(card.label)}</p>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: card.icon,
                class: ["h-4 w-4", card.iconClass]
              }, null, _parent2, _scopeId));
              _push2(`</div><p class="${ssrRenderClass([card.tone, "mt-2 font-mono text-3xl font-bold tracking-tight"])}"${_scopeId}>${ssrInterpolate(card.value)}</p>`);
              if (card.progress !== void 0) {
                _push2(`<div class="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800"${_scopeId}><div class="${ssrRenderClass([card.progressClass, "h-full rounded-full transition-all duration-300"])}" style="${ssrRenderStyle({ width: `${Math.max(0, Math.min(100, card.progress))}%` })}"${_scopeId}></div></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<p class="mt-2 text-xs text-gray-500 dark:text-gray-400"${_scopeId}>${ssrInterpolate(card.hint)}</p>`);
            } else {
              return [
                createVNode("div", { class: "flex items-center justify-between gap-2" }, [
                  createVNode("p", { class: "text-xs font-medium text-gray-500 dark:text-gray-400" }, toDisplayString(card.label), 1),
                  createVNode(_component_UIcon, {
                    name: card.icon,
                    class: ["h-4 w-4", card.iconClass]
                  }, null, 8, ["name", "class"])
                ]),
                createVNode("p", {
                  class: ["mt-2 font-mono text-3xl font-bold tracking-tight", card.tone]
                }, toDisplayString(card.value), 3),
                card.progress !== void 0 ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800"
                }, [
                  createVNode("div", {
                    class: ["h-full rounded-full transition-all duration-300", card.progressClass],
                    style: { width: `${Math.max(0, Math.min(100, card.progress))}%` }
                  }, null, 6)
                ])) : createCommentVNode("", true),
                createVNode("p", { class: "mt-2 text-xs text-gray-500 dark:text-gray-400" }, toDisplayString(card.hint), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div><div class="grid grid-cols-1 gap-4 xl:grid-cols-12"><div class="xl:col-span-8">`);
      _push(ssrRenderComponent(_sfc_main$1, {
        points: ((_a = stats.value) == null ? void 0 : _a.daily) || [],
        days: windowDays.value,
        loading: statsPending.value && !stats.value
      }, null, _parent));
      _push(`</div><div class="xl:col-span-4">`);
      _push(ssrRenderComponent(_sfc_main$5, {
        title: "\u7248\u672C\u5206\u5E03",
        subtitle: scope.value === "active" ? `\u8FD1 30 \u5929\u6D3B\u8DC3 (${(_c = (_b = stats.value) == null ? void 0 : _b.scopedCount) != null ? _c : 0} \u53F0)` : `\u5168\u90E8\u5386\u53F2 (${(_e = (_d = stats.value) == null ? void 0 : _d.scopedCount) != null ? _e : 0} \u53F0)`,
        icon: "ph:tag",
        "icon-class": "text-emerald-500",
        "bar-class": "bg-blue-500/80",
        items: ((_f = stats.value) == null ? void 0 : _f.distributions.versions) || [],
        loading: statsPending.value && !stats.value,
        selected: filters.version,
        "highlight-value": ((_g = stats.value) == null ? void 0 : _g.coverage.latestVersion) || null,
        "highlight-label": "\u6700\u65B0",
        "collapse-after": 6,
        onSelect: ($event) => applyFilter("version", $event)
      }, null, _parent));
      _push(`</div></div><div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">`);
      _push(ssrRenderComponent(_sfc_main$5, {
        title: "\u56FD\u5BB6 / \u5730\u533A",
        subtitle: scope.value === "all" && (((_h = stats.value) == null ? void 0 : _h.totals.anonymizedIps) || 0) > 0 ? `${(_i = stats.value) == null ? void 0 : _i.totals.anonymizedIps} \u53F0\u8D85 90 \u5929\u5DF2\u533F\u540D` : "",
        icon: "ph:globe-hemisphere-east",
        "icon-class": "text-blue-500",
        "bar-class": "bg-indigo-500/80",
        items: ((_j = stats.value) == null ? void 0 : _j.distributions.countries) || [],
        loading: statsPending.value && !stats.value,
        selected: filters.country,
        "label-formatter": unref(formatCountryLabel),
        onSelect: ($event) => applyFilter("country", $event)
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$5, {
        title: "\u5BB9\u5668\u8FD0\u884C\u65F6",
        icon: "ph:cube",
        "icon-class": "text-cyan-500",
        "bar-class": "bg-cyan-500/80",
        items: ((_k = stats.value) == null ? void 0 : _k.distributions.runtimes) || [],
        loading: statsPending.value && !stats.value,
        selected: filters.runtime,
        "label-formatter": (raw) => unref(formatRuntimeLabel)(raw),
        onSelect: ($event) => applyFilter("runtime", $event)
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$5, {
        title: "\u7CFB\u7EDF\u4E0E\u67B6\u6784",
        icon: "ph:cpu",
        "icon-class": "text-violet-500",
        "bar-class": "bg-violet-500/80",
        items: ((_l = stats.value) == null ? void 0 : _l.distributions.osArch) || [],
        loading: statsPending.value && !stats.value,
        selected: filters.osArch,
        onSelect: ($event) => applyFilter("osArch", $event)
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$5, {
        title: "Linux \u53D1\u884C\u7248",
        subtitle: "\u6309\u4E3B\u7248\u672C\u5F52\u5E76",
        icon: "ph:linux-logo",
        "icon-class": "text-amber-500",
        "bar-class": "bg-amber-500/80",
        items: ((_m = stats.value) == null ? void 0 : _m.distributions.distros) || [],
        loading: statsPending.value && !stats.value,
        selected: filters.distroMajor,
        onSelect: ($event) => applyFilter("distroMajor", $event)
      }, null, _parent));
      _push(`</div>`);
      if (hasHostProfileDistributions.value) {
        _push(`<div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">`);
        _push(ssrRenderComponent(_sfc_main$5, {
          title: "\u865A\u62DF\u5316 / \u90E8\u7F72\u73AF\u5883",
          icon: "ph:cloud",
          "icon-class": "text-sky-500",
          "bar-class": "bg-sky-500/80",
          items: ((_n = stats.value) == null ? void 0 : _n.distributions.virts) || [],
          loading: statsPending.value && !stats.value,
          selected: filters.virt,
          "label-formatter": unref(formatVirtLabel),
          onSelect: ($event) => applyFilter("virt", $event)
        }, null, _parent));
        _push(ssrRenderComponent(_sfc_main$5, {
          title: "\u5185\u5B58\u89C4\u683C",
          icon: "ph:memory",
          "icon-class": "text-emerald-500",
          "bar-class": "bg-emerald-500/80",
          items: ((_o = stats.value) == null ? void 0 : _o.distributions.memTiers) || [],
          loading: statsPending.value && !stats.value,
          clickable: false
        }, null, _parent));
        _push(ssrRenderComponent(_sfc_main$5, {
          title: "CPU \u6838\u6570",
          icon: "ph:circuitry",
          "icon-class": "text-orange-500",
          "bar-class": "bg-orange-500/80",
          items: ((_p = stats.value) == null ? void 0 : _p.distributions.cpuTiers) || [],
          loading: statsPending.value && !stats.value,
          clickable: false
        }, null, _parent));
        _push(ssrRenderComponent(_sfc_main$5, {
          title: "\u7248\u672C\u5F62\u6001",
          icon: "ph:sparkle",
          "icon-class": "text-fuchsia-500",
          "bar-class": "bg-fuchsia-500/80",
          items: ((_q = stats.value) == null ? void 0 : _q.distributions.editions) || [],
          loading: statsPending.value && !stats.value,
          selected: filters.edition,
          "label-formatter": unref(formatEditionLabel),
          onSelect: ($event) => applyFilter("edition", $event)
        }, null, _parent));
        _push(`</div>`);
      } else if (stats.value) {
        _push(`<div class="flex items-center justify-between gap-3 rounded-xl border border-dashed border-gray-200 bg-gray-50/70 px-4 py-2.5 text-xs text-gray-500 dark:border-gray-800 dark:bg-[#121214] dark:text-gray-400"><div class="flex items-center gap-2">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:info",
          class: "h-4 w-4 text-blue-500"
        }, null, _parent));
        _push(`<span> \u4E3B\u673A\u786C\u4EF6\u753B\u50CF\uFF08CPU / \u5185\u5B58 / \u78C1\u76D8 / \u865A\u62DF\u5316 / \u7248\u672C\u5F62\u6001 / \u65F6\u533A\uFF09\u5DF2\u5C31\u7EEA\uFF1A\u5F85\u65B0\u7248\u5BA2\u6237\u7AEF\u5B89\u88C5\u6216\u5347\u7EA7\u4E0A\u62A5\u540E\u81EA\u52A8\u5C55\u5F00\u7EDF\u8BA1\u5206\u5E03\u3002 </span></div><span class="shrink-0 font-mono">\u5DF2\u91C7\u96C6 ${ssrInterpolate(stats.value.totals.hostProfiled)}/${ssrInterpolate(stats.value.totals.servers)}</span></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_UCard, { class: "border border-gray-200 bg-white dark:border-gray-800/60 dark:bg-[#121214]" }, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"${_scopeId}><div class="flex items-center gap-1 rounded-lg border border-gray-200 bg-gray-50 p-0.5 dark:border-gray-800 dark:bg-black/30"${_scopeId}><button type="button" class="${ssrRenderClass([activeTab.value === "servers" ? "bg-white text-gray-900 shadow-xs dark:bg-gray-800 dark:text-white" : "text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200", "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition"])}"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:hard-drives",
              class: "h-4 w-4 text-emerald-500"
            }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>\u670D\u52A1\u5668\u5217\u8868</span><span class="font-mono text-[11px] opacity-70"${_scopeId}>${ssrInterpolate(serverTotal.value)}</span></button><button type="button" class="${ssrRenderClass([activeTab.value === "events" ? "bg-white text-gray-900 shadow-xs dark:bg-gray-800 dark:text-white" : "text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200", "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition"])}"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:activity",
              class: "h-4 w-4 text-blue-500"
            }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>\u5168\u5C40\u4E8B\u4EF6\u6D41\u6C34</span>`);
            if (globalEventsLoaded.value) {
              _push2(`<span class="font-mono text-[11px] opacity-70"${_scopeId}>${ssrInterpolate(globalEventTotal.value)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</button></div>`);
            if (activeTab.value === "servers") {
              _push2(`<div class="flex flex-wrap items-center gap-2"${_scopeId}><div class="inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5 dark:border-gray-800 dark:bg-black/30"${_scopeId}><!--[-->`);
              ssrRenderList(ACTIVE_FILTERS, (opt) => {
                _push2(`<button type="button" class="${ssrRenderClass([filters.active === opt.value ? "bg-white font-medium text-gray-900 shadow-xs dark:bg-gray-800 dark:text-white" : "text-gray-500 hover:text-gray-800 dark:text-gray-400", "rounded-md px-2 py-1 text-xs transition"])}"${_scopeId}>${ssrInterpolate(opt.label)}</button>`);
              });
              _push2(`<!--]--></div>`);
              _push2(ssrRenderComponent(_component_UButton, {
                size: "xs",
                color: filters.failedOnly ? "error" : "neutral",
                variant: filters.failedOnly ? "solid" : "outline",
                icon: "ph:warning-circle",
                onClick: ($event) => filters.failedOnly = !filters.failedOnly
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` \u4EC5\u770B\u5347\u7EA7\u5931\u8D25 `);
                  } else {
                    return [
                      createTextVNode(" \u4EC5\u770B\u5347\u7EA7\u5931\u8D25 ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(ssrRenderComponent(_component_UInput, {
                modelValue: keyword.value,
                "onUpdate:modelValue": ($event) => keyword.value = $event,
                icon: "ph:magnifying-glass",
                size: "sm",
                class: "w-full sm:w-64",
                placeholder: "\u641C IP / install_id / CPU / \u57CE\u5E02"
              }, null, _parent2, _scopeId));
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
            if (activeTab.value === "servers" && activeFilterChips.value.length) {
              _push2(`<div class="mt-3 flex flex-wrap items-center gap-2"${_scopeId}><span class="text-xs text-gray-400"${_scopeId}>\u5DF2\u9009\u7B5B\u9009\uFF1A</span><!--[-->`);
              ssrRenderList(activeFilterChips.value, (chip) => {
                _push2(`<button type="button" class="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 transition hover:bg-blue-100 dark:border-blue-800/70 dark:bg-blue-950/50 dark:text-blue-300"${_scopeId}><span${_scopeId}>${ssrInterpolate(chip.label)}</span>`);
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:x",
                  class: "h-3 w-3"
                }, null, _parent2, _scopeId));
                _push2(`</button>`);
              });
              _push2(`<!--]--><button type="button" class="text-xs text-gray-500 underline-offset-2 hover:text-gray-800 hover:underline dark:text-gray-400 dark:hover:text-gray-200"${_scopeId}> \u6E05\u7A7A\u5168\u90E8 </button></div>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode("div", { class: "flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between" }, [
                createVNode("div", { class: "flex items-center gap-1 rounded-lg border border-gray-200 bg-gray-50 p-0.5 dark:border-gray-800 dark:bg-black/30" }, [
                  createVNode("button", {
                    type: "button",
                    class: ["inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition", activeTab.value === "servers" ? "bg-white text-gray-900 shadow-xs dark:bg-gray-800 dark:text-white" : "text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"],
                    onClick: ($event) => activeTab.value = "servers"
                  }, [
                    createVNode(_component_UIcon, {
                      name: "ph:hard-drives",
                      class: "h-4 w-4 text-emerald-500"
                    }),
                    createVNode("span", null, "\u670D\u52A1\u5668\u5217\u8868"),
                    createVNode("span", { class: "font-mono text-[11px] opacity-70" }, toDisplayString(serverTotal.value), 1)
                  ], 10, ["onClick"]),
                  createVNode("button", {
                    type: "button",
                    class: ["inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition", activeTab.value === "events" ? "bg-white text-gray-900 shadow-xs dark:bg-gray-800 dark:text-white" : "text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"],
                    onClick: switchToEventsTab
                  }, [
                    createVNode(_component_UIcon, {
                      name: "ph:activity",
                      class: "h-4 w-4 text-blue-500"
                    }),
                    createVNode("span", null, "\u5168\u5C40\u4E8B\u4EF6\u6D41\u6C34"),
                    globalEventsLoaded.value ? (openBlock(), createBlock("span", {
                      key: 0,
                      class: "font-mono text-[11px] opacity-70"
                    }, toDisplayString(globalEventTotal.value), 1)) : createCommentVNode("", true)
                  ], 2)
                ]),
                activeTab.value === "servers" ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "flex flex-wrap items-center gap-2"
                }, [
                  createVNode("div", { class: "inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5 dark:border-gray-800 dark:bg-black/30" }, [
                    (openBlock(), createBlock(Fragment, null, renderList(ACTIVE_FILTERS, (opt) => {
                      return createVNode("button", {
                        key: opt.value,
                        type: "button",
                        class: ["rounded-md px-2 py-1 text-xs transition", filters.active === opt.value ? "bg-white font-medium text-gray-900 shadow-xs dark:bg-gray-800 dark:text-white" : "text-gray-500 hover:text-gray-800 dark:text-gray-400"],
                        onClick: ($event) => applyFilter("active", opt.value)
                      }, toDisplayString(opt.label), 11, ["onClick"]);
                    }), 64))
                  ]),
                  createVNode(_component_UButton, {
                    size: "xs",
                    color: filters.failedOnly ? "error" : "neutral",
                    variant: filters.failedOnly ? "solid" : "outline",
                    icon: "ph:warning-circle",
                    onClick: ($event) => filters.failedOnly = !filters.failedOnly
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" \u4EC5\u770B\u5347\u7EA7\u5931\u8D25 ")
                    ]),
                    _: 1
                  }, 8, ["color", "variant", "onClick"]),
                  createVNode(_component_UInput, {
                    modelValue: keyword.value,
                    "onUpdate:modelValue": ($event) => keyword.value = $event,
                    icon: "ph:magnifying-glass",
                    size: "sm",
                    class: "w-full sm:w-64",
                    placeholder: "\u641C IP / install_id / CPU / \u57CE\u5E02"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ])) : createCommentVNode("", true)
              ]),
              activeTab.value === "servers" && activeFilterChips.value.length ? (openBlock(), createBlock("div", {
                key: 0,
                class: "mt-3 flex flex-wrap items-center gap-2"
              }, [
                createVNode("span", { class: "text-xs text-gray-400" }, "\u5DF2\u9009\u7B5B\u9009\uFF1A"),
                (openBlock(true), createBlock(Fragment, null, renderList(activeFilterChips.value, (chip) => {
                  return openBlock(), createBlock("button", {
                    key: chip.key,
                    type: "button",
                    class: "inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 transition hover:bg-blue-100 dark:border-blue-800/70 dark:bg-blue-950/50 dark:text-blue-300",
                    onClick: ($event) => clearSingleFilter(chip.key)
                  }, [
                    createVNode("span", null, toDisplayString(chip.label), 1),
                    createVNode(_component_UIcon, {
                      name: "ph:x",
                      class: "h-3 w-3"
                    })
                  ], 8, ["onClick"]);
                }), 128)),
                createVNode("button", {
                  type: "button",
                  class: "text-xs text-gray-500 underline-offset-2 hover:text-gray-800 hover:underline dark:text-gray-400 dark:hover:text-gray-200",
                  onClick: clearAllFilters
                }, " \u6E05\u7A7A\u5168\u90E8 ")
              ])) : createCommentVNode("", true)
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a2, _b2;
          if (_push2) {
            if (activeTab.value === "servers") {
              _push2(ssrRenderComponent(_sfc_main$2, {
                servers: servers.value,
                total: serverTotal.value,
                page: serverPage.value,
                "page-size": serverPageSize,
                loading: serversPending.value,
                "latest-version": ((_a2 = stats.value) == null ? void 0 : _a2.coverage.latestVersion) || null,
                "onUpdate:page": ($event) => serverPage.value = $event,
                onDetail: openServerDetail,
                onCopy: copyText
              }, null, _parent2, _scopeId));
            } else {
              _push2(ssrRenderComponent(_sfc_main$4, {
                events: globalEvents.value,
                total: globalEventTotal.value,
                page: globalEventPage.value,
                "page-size": globalEventPageSize,
                loading: globalEventsPending.value,
                error: globalEventsError.value,
                "event-filter": globalEventFilter.value,
                "onUpdate:page": ($event) => globalEventPage.value = $event,
                "onUpdate:eventFilter": onGlobalEventFilterChange,
                onInspectInstall: inspectServerById
              }, null, _parent2, _scopeId));
            }
          } else {
            return [
              activeTab.value === "servers" ? (openBlock(), createBlock(_sfc_main$2, {
                key: 0,
                servers: servers.value,
                total: serverTotal.value,
                page: serverPage.value,
                "page-size": serverPageSize,
                loading: serversPending.value,
                "latest-version": ((_b2 = stats.value) == null ? void 0 : _b2.coverage.latestVersion) || null,
                "onUpdate:page": ($event) => serverPage.value = $event,
                onDetail: openServerDetail,
                onCopy: copyText
              }, null, 8, ["servers", "total", "page", "loading", "latest-version", "onUpdate:page"])) : (openBlock(), createBlock(_sfc_main$4, {
                key: 1,
                events: globalEvents.value,
                total: globalEventTotal.value,
                page: globalEventPage.value,
                "page-size": globalEventPageSize,
                loading: globalEventsPending.value,
                error: globalEventsError.value,
                "event-filter": globalEventFilter.value,
                "onUpdate:page": ($event) => globalEventPage.value = $event,
                "onUpdate:eventFilter": onGlobalEventFilterChange,
                onInspectInstall: inspectServerById
              }, null, 8, ["events", "total", "page", "loading", "error", "event-filter", "onUpdate:page"]))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$3, {
        open: detailOpen.value,
        "onUpdate:open": ($event) => detailOpen.value = $event,
        server: selectedServer.value,
        events: detailEvents.value,
        total: detailEventTotal.value,
        page: detailEventPage.value,
        "page-size": detailEventPageSize,
        loading: detailEventsPending.value,
        error: detailEventsError.value,
        "onUpdate:page": ($event) => detailEventPage.value = $event,
        onCopy: copyText
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/panel/admin/pages/install-stats.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=install-stats-BEZP9Td0.mjs.map
