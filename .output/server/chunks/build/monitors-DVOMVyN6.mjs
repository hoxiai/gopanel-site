import { u as useI18n, aC as useRequestURL, bm as useSeoMeta, e as _sfc_main$E, n as _sfc_main$J, i as _sfc_main$x } from './server.mjs';
import { defineComponent, ref, reactive, computed, mergeProps, withCtx, createTextVNode, toDisplayString, unref, createVNode, withDirectives, vModelText, openBlock, createBlock, createCommentVNode, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrRenderAttr } from 'vue/server-renderer';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "monitors",
  __ssrInlineRender: true,
  setup(__props) {
    const emptySummary = () => ({
      windowHours: 24,
      total: 0,
      okCount: 0,
      failCount: 0,
      uptimePercent: null,
      avgLatencyMs: null
    });
    const { t } = useI18n();
    const { formatDateTime } = useFormatTime();
    const requestUrl = useRequestURL();
    const kindOptions = ["heartbeat", "http", "tcp"];
    const targets = ref([]);
    const limit = ref(3);
    const used = ref(0);
    const loading = ref(true);
    const error = ref("");
    const actionError = ref("");
    const copiedId = ref(null);
    const targetModalOpen = ref(false);
    const savingTarget = ref(false);
    const targetModalError = ref("");
    const editingTargetId = ref(null);
    const form = reactive({ name: "", kind: "heartbeat", intervalSeconds: 180, targetUrl: "" });
    const historyOpen = ref(false);
    const historyLoading = ref(false);
    const historyError = ref("");
    const historyTarget = ref(null);
    const historyChecks = ref([]);
    const historySummary = ref(emptySummary());
    let historyRequestSeq = 0;
    const bindOpen = ref(false);
    const binding = ref(false);
    const bindError = ref("");
    const bindForm = reactive({ installId: "" });
    const atLimit = computed(() => used.value >= limit.value);
    const canSubmit = computed(() => Boolean(form.name.trim()) && (form.kind === "heartbeat" || Boolean(form.targetUrl.trim())));
    const historySubtitle = computed(() => {
      if (!historyTarget.value) return "";
      if (historyTarget.value.source === "panel") return historyTarget.value.installId || "";
      return historyTarget.value.targetUrl || "";
    });
    const load = async () => {
      loading.value = true;
      error.value = "";
      try {
        const res = await $fetch("/api/panel/monitors");
        targets.value = res.targets;
        limit.value = res.limit;
        used.value = res.used;
      } catch {
        error.value = t("panel.monitor.loadError");
      } finally {
        loading.value = false;
      }
    };
    const checkinUrl = (target) => target.token ? `${requestUrl.origin}/api/panel/monitors/checkin/${target.token}` : "";
    const kindLabel = (kind) => t(`panel.monitor.kind.${kind}`);
    const statusLabel = (status) => t(`panel.monitor.status.${status}`);
    const statusClass = (status) => {
      if (status === "up") return "bg-emerald-50 text-emerald-600";
      if (status === "down") return "bg-rose-50 text-rose-600";
      return "bg-gray-100 text-gray-500";
    };
    const uptimeClass = (uptimePercent) => {
      if (uptimePercent === null) return "text-gray-400";
      if (uptimePercent >= 99) return "text-emerald-600";
      if (uptimePercent >= 95) return "text-amber-600";
      return "text-rose-600";
    };
    const copy = async (target) => {
      try {
        await (void 0).clipboard.writeText(checkinUrl(target));
        copiedId.value = target.id;
        setTimeout(() => {
          if (copiedId.value === target.id) copiedId.value = null;
        }, 1500);
      } catch {
      }
    };
    const openCreate = () => {
      if (atLimit.value) return;
      editingTargetId.value = null;
      form.name = "";
      form.kind = "heartbeat";
      form.intervalSeconds = 180;
      form.targetUrl = "";
      targetModalError.value = "";
      targetModalOpen.value = true;
    };
    const openEdit = (target) => {
      if (target.source === "panel") return;
      editingTargetId.value = target.id;
      form.kind = target.kind;
      form.name = target.name;
      form.intervalSeconds = target.intervalSeconds;
      form.targetUrl = target.targetUrl || "";
      targetModalError.value = "";
      targetModalOpen.value = true;
    };
    const submitTarget = async () => {
      var _a, _b, _c;
      if (savingTarget.value || !canSubmit.value) return;
      savingTarget.value = true;
      targetModalError.value = "";
      const isEditing = editingTargetId.value !== null;
      try {
        if (isEditing) {
          await $fetch(`/api/panel/monitors/${editingTargetId.value}`, {
            method: "PUT",
            body: {
              name: form.name.trim(),
              intervalSeconds: form.intervalSeconds,
              ...form.kind === "heartbeat" ? {} : { targetUrl: form.targetUrl.trim() }
            }
          });
        } else {
          await $fetch("/api/panel/monitors", {
            method: "POST",
            body: {
              name: form.name.trim(),
              kind: form.kind,
              intervalSeconds: form.intervalSeconds,
              targetUrl: form.kind === "heartbeat" ? void 0 : form.targetUrl.trim()
            }
          });
        }
        targetModalOpen.value = false;
        await load();
      } catch (err) {
        const code = ((_b = (_a = err == null ? void 0 : err.data) == null ? void 0 : _a.data) == null ? void 0 : _b.code) || ((_c = err == null ? void 0 : err.data) == null ? void 0 : _c.code);
        if (code === "MONITOR_LIMIT_REACHED") targetModalError.value = t("panel.monitor.limit.desc");
        else if (code === "MONITOR_TARGET_PRIVATE") targetModalError.value = t("panel.monitor.errorPrivateTarget");
        else if (code === "MONITOR_TARGET_INVALID") targetModalError.value = t("panel.monitor.errorInvalidTarget");
        else targetModalError.value = isEditing ? t("panel.monitor.edit.error") : t("panel.monitor.createError");
      } finally {
        savingTarget.value = false;
      }
    };
    const loadHistory = async (targetId) => {
      const seq = ++historyRequestSeq;
      historyLoading.value = true;
      historyError.value = "";
      try {
        const res = await $fetch(`/api/panel/monitors/${targetId}/checks`, {
          query: { limit: 50 }
        });
        if (seq !== historyRequestSeq) return;
        if (res.target) historyTarget.value = res.target;
        historyChecks.value = res.checks;
        historySummary.value = res.summary;
      } catch {
        if (seq !== historyRequestSeq) return;
        historyError.value = t("panel.monitor.history.loadError");
      } finally {
        if (seq === historyRequestSeq) historyLoading.value = false;
      }
    };
    const openHistory = (target) => {
      historyTarget.value = target;
      historyChecks.value = [];
      historySummary.value = emptySummary();
      historyError.value = "";
      historyOpen.value = true;
      void loadHistory(target.id);
    };
    const refreshHistory = () => {
      if (!historyTarget.value) return;
      void loadHistory(historyTarget.value.id);
    };
    const toggleEnabled = async (target) => {
      actionError.value = "";
      try {
        await $fetch(`/api/panel/monitors/${target.id}`, { method: "PUT", body: { enabled: !target.enabled } });
        await load();
      } catch {
        actionError.value = t("panel.monitor.actionError");
      }
    };
    const removeTarget = async (target) => {
      actionError.value = "";
      try {
        await $fetch(`/api/panel/monitors/${target.id}`, { method: "DELETE" });
        await load();
      } catch {
        actionError.value = t("panel.monitor.actionError");
      }
    };
    const openBind = () => {
      bindForm.installId = "";
      bindError.value = "";
      bindOpen.value = true;
    };
    const submitBind = async () => {
      var _a, _b, _c;
      if (binding.value || !bindForm.installId.trim()) return;
      binding.value = true;
      bindError.value = "";
      try {
        await $fetch("/api/panel/monitors/panel/claim", { method: "POST", body: { installId: bindForm.installId.trim() } });
        bindOpen.value = false;
        await load();
      } catch (err) {
        const code = ((_b = (_a = err == null ? void 0 : err.data) == null ? void 0 : _a.data) == null ? void 0 : _b.code) || ((_c = err == null ? void 0 : err.data) == null ? void 0 : _c.code);
        if (code === "MONITOR_BIND_NOT_FOUND") bindError.value = t("panel.monitor.bind.notFound");
        else if (code === "MONITOR_BIND_TAKEN") bindError.value = t("panel.monitor.bind.taken");
        else if (code === "MONITOR_BIND_INVALID") bindError.value = t("panel.monitor.bind.invalid");
        else bindError.value = t("panel.monitor.createError");
      } finally {
        binding.value = false;
      }
    };
    const unbind = async (target) => {
      if (!target.installId) return;
      actionError.value = "";
      try {
        await $fetch("/api/panel/monitors/panel/release", { method: "POST", body: { installId: target.installId } });
        await load();
      } catch {
        actionError.value = t("panel.monitor.actionError");
      }
    };
    useSeoMeta({
      robots: "noindex, nofollow"
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UButton = _sfc_main$E;
      const _component_UIcon = _sfc_main$J;
      const _component_UModal = _sfc_main$x;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><p class="text-sm text-gray-500">${ssrInterpolate(_ctx.$t("panel.monitor.usage", { used: used.value, limit: limit.value }))}</p><div class="flex items-center gap-2">`);
      _push(ssrRenderComponent(_component_UButton, {
        variant: "soft",
        onClick: openBind
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("panel.monitor.bind.button"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("panel.monitor.bind.button")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UButton, {
        disabled: atLimit.value,
        color: "primary",
        onClick: openCreate
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("panel.monitor.new"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("panel.monitor.new")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
      if (atLimit.value) {
        _push(`<div class="rounded-2xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-700"><p class="font-semibold">${ssrInterpolate(_ctx.$t("panel.monitor.limit.title", { limit: limit.value }))}</p><p class="mt-1 text-blue-600">${ssrInterpolate(_ctx.$t("panel.monitor.limit.desc"))}</p><a href="https://github.com/hoxiai/gopanel" target="_blank" rel="noopener noreferrer" class="mt-2 inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:github-logo-bold",
          class: "w-4 h-4"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("panel.monitor.limit.cta"))}</a></div>`);
      } else {
        _push(`<!---->`);
      }
      if (actionError.value) {
        _push(`<div class="flex items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-600"><span>${ssrInterpolate(actionError.value)}</span><button type="button" class="shrink-0 font-semibold underline">${ssrInterpolate(_ctx.$t("panel.monitor.history.close"))}</button></div>`);
      } else {
        _push(`<!---->`);
      }
      if (error.value) {
        _push(`<div class="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-600"><span>${ssrInterpolate(error.value)}</span><button type="button" class="ml-2 font-semibold underline">${ssrInterpolate(_ctx.$t("panel.monitor.retry"))}</button></div>`);
      } else if (loading.value) {
        _push(`<div class="rounded-2xl border border-gray-100 bg-white p-10 text-center text-sm text-gray-400">${ssrInterpolate(_ctx.$t("panel.monitor.loading"))}</div>`);
      } else if (!targets.value.length) {
        _push(`<div class="rounded-2xl border border-dashed border-gray-200 bg-white p-10 text-center"><div class="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-50">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:crosshair-duotone",
          class: "h-6 w-6 text-blue-500"
        }, null, _parent));
        _push(`</div><h2 class="mt-4 text-base font-semibold text-gray-900">${ssrInterpolate(_ctx.$t("panel.monitor.empty.title"))}</h2><p class="mx-auto mt-2 max-w-md text-sm leading-relaxed text-gray-500">${ssrInterpolate(_ctx.$t("panel.monitor.empty.desc"))}</p></div>`);
      } else {
        _push(`<div class="space-y-3"><!--[-->`);
        ssrRenderList(targets.value, (target) => {
          _push(`<div class="rounded-2xl border border-gray-100 bg-white p-4"><div class="flex items-start justify-between gap-4"><div class="min-w-0"><div class="flex flex-wrap items-center gap-2"><span class="truncate font-semibold text-gray-900">${ssrInterpolate(target.name)}</span>`);
          if (target.source === "panel") {
            _push(`<span class="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-600">${ssrInterpolate(_ctx.$t("panel.monitor.source.panel"))}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<span class="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-500">${ssrInterpolate(kindLabel(target.kind))}</span><span class="${ssrRenderClass([statusClass(target.status), "rounded-full px-2 py-0.5 text-xs font-medium"])}">${ssrInterpolate(statusLabel(target.status))}</span></div><p class="mt-1 text-xs text-gray-500">${ssrInterpolate(_ctx.$t("panel.monitor.interval"))}: ${ssrInterpolate(target.intervalSeconds)}s \xB7 ${ssrInterpolate(_ctx.$t("panel.monitor.lastSeen"))}: ${ssrInterpolate(target.lastSeenAt ? unref(formatDateTime)(target.lastSeenAt) : _ctx.$t("panel.monitor.never"))}</p></div><div class="flex shrink-0 flex-wrap items-center justify-end gap-1.5">`);
          _push(ssrRenderComponent(_component_UButton, {
            size: "xs",
            variant: "ghost",
            onClick: ($event) => openHistory(target)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(_ctx.$t("panel.monitor.history.button"))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(_ctx.$t("panel.monitor.history.button")), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          if (target.source === "panel") {
            _push(ssrRenderComponent(_component_UButton, {
              size: "xs",
              variant: "ghost",
              color: "error",
              onClick: ($event) => unbind(target)
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(_ctx.$t("panel.monitor.unbind"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(_ctx.$t("panel.monitor.unbind")), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
          } else {
            _push(`<!--[-->`);
            _push(ssrRenderComponent(_component_UButton, {
              size: "xs",
              variant: "ghost",
              onClick: ($event) => openEdit(target)
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(_ctx.$t("panel.monitor.edit.button"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(_ctx.$t("panel.monitor.edit.button")), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(ssrRenderComponent(_component_UButton, {
              size: "xs",
              variant: "ghost",
              onClick: ($event) => toggleEnabled(target)
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(target.enabled ? _ctx.$t("panel.monitor.disable") : _ctx.$t("panel.monitor.enable"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(target.enabled ? _ctx.$t("panel.monitor.disable") : _ctx.$t("panel.monitor.enable")), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(ssrRenderComponent(_component_UButton, {
              size: "xs",
              variant: "ghost",
              color: "error",
              onClick: ($event) => removeTarget(target)
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(_ctx.$t("panel.monitor.delete"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(_ctx.$t("panel.monitor.delete")), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(`<!--]-->`);
          }
          _push(`</div></div>`);
          if (target.source === "panel") {
            _push(`<div class="mt-3 flex items-center gap-2"><code class="min-w-0 flex-1 truncate rounded-lg bg-gray-50 px-3 py-2 text-xs text-gray-600">${ssrInterpolate(target.installId)}</code></div>`);
          } else if (target.kind === "heartbeat" && target.token) {
            _push(`<div class="mt-3 flex items-center gap-2"><code class="min-w-0 flex-1 truncate rounded-lg bg-gray-50 px-3 py-2 text-xs text-gray-600">${ssrInterpolate(checkinUrl(target))}</code>`);
            _push(ssrRenderComponent(_component_UButton, {
              size: "xs",
              variant: "soft",
              onClick: ($event) => copy(target)
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(copiedId.value === target.id ? _ctx.$t("panel.monitor.copied") : _ctx.$t("panel.monitor.copyUrl"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(copiedId.value === target.id ? _ctx.$t("panel.monitor.copied") : _ctx.$t("panel.monitor.copyUrl")), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(`</div>`);
          } else if (target.targetUrl) {
            _push(`<div class="mt-3 flex items-center gap-2"><code class="min-w-0 flex-1 truncate rounded-lg bg-gray-50 px-3 py-2 text-xs text-gray-600">${ssrInterpolate(target.targetUrl)}</code></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        });
        _push(`<!--]--></div>`);
      }
      _push(ssrRenderComponent(_component_UModal, {
        open: bindOpen.value,
        "onUpdate:open": ($event) => bindOpen.value = $event
      }, {
        content: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="space-y-4 p-6"${_scopeId}><h3 class="text-base font-semibold text-gray-900"${_scopeId}>${ssrInterpolate(_ctx.$t("panel.monitor.bind.title"))}</h3><div${_scopeId}><label class="mb-1.5 block text-xs font-semibold text-gray-700"${_scopeId}>${ssrInterpolate(_ctx.$t("panel.monitor.bind.installId"))}</label><input${ssrRenderAttr("value", bindForm.installId)} type="text"${ssrRenderAttr("placeholder", _ctx.$t("panel.monitor.bind.placeholder"))} class="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-600 focus:outline-none"${_scopeId}><p class="mt-1 text-xs text-gray-400"${_scopeId}>${ssrInterpolate(_ctx.$t("panel.monitor.bind.hint"))}</p></div>`);
            if (bindError.value) {
              _push2(`<p class="text-xs text-rose-600"${_scopeId}>${ssrInterpolate(bindError.value)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="flex justify-end gap-2 pt-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UButton, {
              variant: "ghost",
              onClick: ($event) => bindOpen.value = false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(_ctx.$t("panel.monitor.cancel"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(_ctx.$t("panel.monitor.cancel")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UButton, {
              loading: binding.value,
              disabled: !bindForm.installId.trim(),
              color: "primary",
              onClick: submitBind
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(_ctx.$t("panel.monitor.bind.submit"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(_ctx.$t("panel.monitor.bind.submit")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-4 p-6" }, [
                createVNode("h3", { class: "text-base font-semibold text-gray-900" }, toDisplayString(_ctx.$t("panel.monitor.bind.title")), 1),
                createVNode("div", null, [
                  createVNode("label", { class: "mb-1.5 block text-xs font-semibold text-gray-700" }, toDisplayString(_ctx.$t("panel.monitor.bind.installId")), 1),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => bindForm.installId = $event,
                    type: "text",
                    placeholder: _ctx.$t("panel.monitor.bind.placeholder"),
                    class: "h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-600 focus:outline-none"
                  }, null, 8, ["onUpdate:modelValue", "placeholder"]), [
                    [vModelText, bindForm.installId]
                  ]),
                  createVNode("p", { class: "mt-1 text-xs text-gray-400" }, toDisplayString(_ctx.$t("panel.monitor.bind.hint")), 1)
                ]),
                bindError.value ? (openBlock(), createBlock("p", {
                  key: 0,
                  class: "text-xs text-rose-600"
                }, toDisplayString(bindError.value), 1)) : createCommentVNode("", true),
                createVNode("div", { class: "flex justify-end gap-2 pt-2" }, [
                  createVNode(_component_UButton, {
                    variant: "ghost",
                    onClick: ($event) => bindOpen.value = false
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(_ctx.$t("panel.monitor.cancel")), 1)
                    ]),
                    _: 1
                  }, 8, ["onClick"]),
                  createVNode(_component_UButton, {
                    loading: binding.value,
                    disabled: !bindForm.installId.trim(),
                    color: "primary",
                    onClick: submitBind
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(_ctx.$t("panel.monitor.bind.submit")), 1)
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
        open: targetModalOpen.value,
        "onUpdate:open": ($event) => targetModalOpen.value = $event
      }, {
        content: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="space-y-4 p-6"${_scopeId}><div class="flex items-center justify-between gap-2"${_scopeId}><h3 class="text-base font-semibold text-gray-900"${_scopeId}>${ssrInterpolate(editingTargetId.value ? _ctx.$t("panel.monitor.edit.title") : _ctx.$t("panel.monitor.new"))}</h3>`);
            if (editingTargetId.value) {
              _push2(`<span class="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600"${_scopeId}>${ssrInterpolate(kindLabel(form.kind))}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
            if (!editingTargetId.value) {
              _push2(`<div${_scopeId}><label class="mb-1.5 block text-xs font-semibold text-gray-700"${_scopeId}>${ssrInterpolate(_ctx.$t("panel.monitor.kindLabel"))}</label><div class="grid grid-cols-3 gap-2"${_scopeId}><!--[-->`);
              ssrRenderList(kindOptions, (option) => {
                _push2(`<button type="button" class="${ssrRenderClass([form.kind === option ? "border-blue-600 bg-blue-50 text-blue-600" : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50", "rounded-xl border px-3 py-2 text-sm font-medium transition-colors"])}"${_scopeId}>${ssrInterpolate(kindLabel(option))}</button>`);
              });
              _push2(`<!--]--></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div${_scopeId}><label class="mb-1.5 block text-xs font-semibold text-gray-700"${_scopeId}>${ssrInterpolate(_ctx.$t("panel.monitor.name"))}</label><input${ssrRenderAttr("value", form.name)} type="text"${ssrRenderAttr("placeholder", _ctx.$t("panel.monitor.namePlaceholder"))} class="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-600 focus:outline-none"${_scopeId}></div>`);
            if (form.kind !== "heartbeat") {
              _push2(`<div${_scopeId}><label class="mb-1.5 block text-xs font-semibold text-gray-700"${_scopeId}>${ssrInterpolate(_ctx.$t("panel.monitor.targetUrl"))}</label><input${ssrRenderAttr("value", form.targetUrl)} type="text"${ssrRenderAttr("placeholder", form.kind === "http" ? "https://example.com" : "example.com:443")} class="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-600 focus:outline-none"${_scopeId}></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div${_scopeId}><label class="mb-1.5 block text-xs font-semibold text-gray-700"${_scopeId}>${ssrInterpolate(_ctx.$t("panel.monitor.interval"))}</label><input${ssrRenderAttr("value", form.intervalSeconds)} type="number" min="60" class="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 text-sm text-gray-900 focus:border-blue-600 focus:outline-none"${_scopeId}><p class="mt-1 text-xs text-gray-400"${_scopeId}>${ssrInterpolate(_ctx.$t("panel.monitor.intervalHint"))}</p></div>`);
            if (targetModalError.value) {
              _push2(`<p class="text-xs text-rose-600"${_scopeId}>${ssrInterpolate(targetModalError.value)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="flex justify-end gap-2 pt-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UButton, {
              variant: "ghost",
              onClick: ($event) => targetModalOpen.value = false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(_ctx.$t("panel.monitor.cancel"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(_ctx.$t("panel.monitor.cancel")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UButton, {
              loading: savingTarget.value,
              disabled: !canSubmit.value,
              color: "primary",
              onClick: submitTarget
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(editingTargetId.value ? _ctx.$t("panel.monitor.edit.save") : _ctx.$t("panel.monitor.create"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(editingTargetId.value ? _ctx.$t("panel.monitor.edit.save") : _ctx.$t("panel.monitor.create")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-4 p-6" }, [
                createVNode("div", { class: "flex items-center justify-between gap-2" }, [
                  createVNode("h3", { class: "text-base font-semibold text-gray-900" }, toDisplayString(editingTargetId.value ? _ctx.$t("panel.monitor.edit.title") : _ctx.$t("panel.monitor.new")), 1),
                  editingTargetId.value ? (openBlock(), createBlock("span", {
                    key: 0,
                    class: "rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600"
                  }, toDisplayString(kindLabel(form.kind)), 1)) : createCommentVNode("", true)
                ]),
                !editingTargetId.value ? (openBlock(), createBlock("div", { key: 0 }, [
                  createVNode("label", { class: "mb-1.5 block text-xs font-semibold text-gray-700" }, toDisplayString(_ctx.$t("panel.monitor.kindLabel")), 1),
                  createVNode("div", { class: "grid grid-cols-3 gap-2" }, [
                    (openBlock(), createBlock(Fragment, null, renderList(kindOptions, (option) => {
                      return createVNode("button", {
                        key: option,
                        type: "button",
                        class: ["rounded-xl border px-3 py-2 text-sm font-medium transition-colors", form.kind === option ? "border-blue-600 bg-blue-50 text-blue-600" : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"],
                        onClick: ($event) => form.kind = option
                      }, toDisplayString(kindLabel(option)), 11, ["onClick"]);
                    }), 64))
                  ])
                ])) : createCommentVNode("", true),
                createVNode("div", null, [
                  createVNode("label", { class: "mb-1.5 block text-xs font-semibold text-gray-700" }, toDisplayString(_ctx.$t("panel.monitor.name")), 1),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => form.name = $event,
                    type: "text",
                    placeholder: _ctx.$t("panel.monitor.namePlaceholder"),
                    class: "h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-600 focus:outline-none"
                  }, null, 8, ["onUpdate:modelValue", "placeholder"]), [
                    [vModelText, form.name]
                  ])
                ]),
                form.kind !== "heartbeat" ? (openBlock(), createBlock("div", { key: 1 }, [
                  createVNode("label", { class: "mb-1.5 block text-xs font-semibold text-gray-700" }, toDisplayString(_ctx.$t("panel.monitor.targetUrl")), 1),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => form.targetUrl = $event,
                    type: "text",
                    placeholder: form.kind === "http" ? "https://example.com" : "example.com:443",
                    class: "h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-600 focus:outline-none"
                  }, null, 8, ["onUpdate:modelValue", "placeholder"]), [
                    [vModelText, form.targetUrl]
                  ])
                ])) : createCommentVNode("", true),
                createVNode("div", null, [
                  createVNode("label", { class: "mb-1.5 block text-xs font-semibold text-gray-700" }, toDisplayString(_ctx.$t("panel.monitor.interval")), 1),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => form.intervalSeconds = $event,
                    type: "number",
                    min: "60",
                    class: "h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 text-sm text-gray-900 focus:border-blue-600 focus:outline-none"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [
                      vModelText,
                      form.intervalSeconds,
                      void 0,
                      { number: true }
                    ]
                  ]),
                  createVNode("p", { class: "mt-1 text-xs text-gray-400" }, toDisplayString(_ctx.$t("panel.monitor.intervalHint")), 1)
                ]),
                targetModalError.value ? (openBlock(), createBlock("p", {
                  key: 2,
                  class: "text-xs text-rose-600"
                }, toDisplayString(targetModalError.value), 1)) : createCommentVNode("", true),
                createVNode("div", { class: "flex justify-end gap-2 pt-2" }, [
                  createVNode(_component_UButton, {
                    variant: "ghost",
                    onClick: ($event) => targetModalOpen.value = false
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(_ctx.$t("panel.monitor.cancel")), 1)
                    ]),
                    _: 1
                  }, 8, ["onClick"]),
                  createVNode(_component_UButton, {
                    loading: savingTarget.value,
                    disabled: !canSubmit.value,
                    color: "primary",
                    onClick: submitTarget
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(editingTargetId.value ? _ctx.$t("panel.monitor.edit.save") : _ctx.$t("panel.monitor.create")), 1)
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
        open: historyOpen.value,
        "onUpdate:open": ($event) => historyOpen.value = $event,
        ui: { content: "sm:max-w-2xl" }
      }, {
        content: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b, _c, _d;
          if (_push2) {
            _push2(`<div class="space-y-4 p-6"${_scopeId}><div class="flex items-start justify-between gap-3 border-b border-gray-100 pb-3"${_scopeId}><div class="min-w-0"${_scopeId}><div class="flex flex-wrap items-center gap-2"${_scopeId}><h3 class="truncate text-base font-semibold text-gray-900"${_scopeId}>${ssrInterpolate(((_a = historyTarget.value) == null ? void 0 : _a.name) || _ctx.$t("panel.monitor.history.title"))}</h3>`);
            if (((_b = historyTarget.value) == null ? void 0 : _b.source) === "panel") {
              _push2(`<span class="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-600"${_scopeId}>${ssrInterpolate(_ctx.$t("panel.monitor.source.panel"))}</span>`);
            } else {
              _push2(`<!---->`);
            }
            if (historyTarget.value) {
              _push2(`<span class="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-500"${_scopeId}>${ssrInterpolate(kindLabel(historyTarget.value.kind))}</span>`);
            } else {
              _push2(`<!---->`);
            }
            if (historyTarget.value) {
              _push2(`<span class="${ssrRenderClass([statusClass(historyTarget.value.status), "rounded-full px-2 py-0.5 text-xs font-medium"])}"${_scopeId}>${ssrInterpolate(statusLabel(historyTarget.value.status))}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
            if (historySubtitle.value) {
              _push2(`<p class="mt-1 truncate font-mono text-xs text-gray-500"${_scopeId}>${ssrInterpolate(historySubtitle.value)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="flex shrink-0 items-center gap-1"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UButton, {
              size: "xs",
              variant: "soft",
              loading: historyLoading.value,
              onClick: refreshHistory
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(_ctx.$t("panel.monitor.history.refresh"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(_ctx.$t("panel.monitor.history.refresh")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UButton, {
              size: "xs",
              variant: "ghost",
              icon: "ph:x",
              "aria-label": _ctx.$t("panel.monitor.history.close"),
              onClick: ($event) => historyOpen.value = false
            }, null, _parent2, _scopeId));
            _push2(`</div></div>`);
            if (historyError.value) {
              _push2(`<div class="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-600"${_scopeId}><span${_scopeId}>${ssrInterpolate(historyError.value)}</span><button type="button" class="ml-2 font-semibold underline"${_scopeId}>${ssrInterpolate(_ctx.$t("panel.monitor.retry"))}</button></div>`);
            } else if (historyLoading.value) {
              _push2(`<div class="rounded-2xl border border-gray-100 bg-gray-50/50 p-10 text-center text-sm text-gray-400"${_scopeId}>${ssrInterpolate(_ctx.$t("panel.monitor.loading"))}</div>`);
            } else {
              _push2(`<!--[--><div class="grid grid-cols-1 gap-3 sm:grid-cols-3"${_scopeId}><div class="rounded-xl border border-gray-100 bg-gray-50/70 p-3.5"${_scopeId}><p class="text-xs text-gray-500"${_scopeId}>${ssrInterpolate(_ctx.$t("panel.monitor.history.uptime24h"))}</p><p class="${ssrRenderClass([uptimeClass(historySummary.value.uptimePercent), "mt-1 text-lg font-semibold"])}"${_scopeId}>${ssrInterpolate(historySummary.value.uptimePercent !== null ? `${historySummary.value.uptimePercent}%` : "-")}</p></div><div class="rounded-xl border border-gray-100 bg-gray-50/70 p-3.5"${_scopeId}><p class="text-xs text-gray-500"${_scopeId}>${ssrInterpolate(_ctx.$t("panel.monitor.history.checks24h"))}</p><p class="mt-1 text-lg font-semibold text-gray-900"${_scopeId}>${ssrInterpolate(historySummary.value.total)}</p><p class="mt-0.5 text-xs text-gray-400"${_scopeId}>${ssrInterpolate(_ctx.$t("panel.monitor.history.okFail", { ok: historySummary.value.okCount, fail: historySummary.value.failCount }))}</p></div><div class="rounded-xl border border-gray-100 bg-gray-50/70 p-3.5"${_scopeId}><p class="text-xs text-gray-500"${_scopeId}>${ssrInterpolate(_ctx.$t("panel.monitor.history.avgLatency24h"))}</p><p class="mt-1 text-lg font-semibold text-gray-900"${_scopeId}>${ssrInterpolate(historySummary.value.avgLatencyMs !== null ? _ctx.$t("panel.monitor.history.latency", { ms: historySummary.value.avgLatencyMs }) : "-")}</p></div></div>`);
              if (!historyChecks.value.length) {
                _push2(`<div class="rounded-2xl border border-dashed border-gray-200 p-8 text-center"${_scopeId}><div class="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-gray-100"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:clock-counter-clockwise-duotone",
                  class: "h-5 w-5 text-gray-400"
                }, null, _parent2, _scopeId));
                _push2(`</div><p class="mt-3 text-sm font-semibold text-gray-900"${_scopeId}>${ssrInterpolate(_ctx.$t("panel.monitor.history.emptyTitle"))}</p><p class="mx-auto mt-1 max-w-sm text-xs leading-relaxed text-gray-500"${_scopeId}>${ssrInterpolate(_ctx.$t("panel.monitor.history.emptyDesc"))}</p></div>`);
              } else {
                _push2(`<div class="space-y-2"${_scopeId}><p class="text-xs font-medium text-gray-400"${_scopeId}>${ssrInterpolate(_ctx.$t("panel.monitor.history.recentTitle"))}</p><div class="max-h-[45vh] divide-y divide-gray-100 overflow-y-auto rounded-xl border border-gray-100"${_scopeId}><!--[-->`);
                ssrRenderList(historyChecks.value, (check) => {
                  _push2(`<div class="flex items-start justify-between gap-3 px-3.5 py-2.5 text-xs"${_scopeId}><div class="min-w-0 space-y-1"${_scopeId}><div class="flex flex-wrap items-center gap-2"${_scopeId}><span class="${ssrRenderClass([check.ok ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600", "rounded-full px-2 py-0.5 font-medium"])}"${_scopeId}>${ssrInterpolate(check.ok ? _ctx.$t("panel.monitor.history.ok") : _ctx.$t("panel.monitor.history.fail"))}</span><span class="text-gray-600"${_scopeId}>${ssrInterpolate(unref(formatDateTime)(check.createdAt))}</span></div>`);
                  if (check.detail) {
                    _push2(`<p class="${ssrRenderClass([check.ok ? "text-gray-500" : "text-rose-600", "break-all"])}"${_scopeId}>${ssrInterpolate(check.detail)}</p>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  _push2(`</div><div class="flex shrink-0 items-center gap-2 text-right font-mono"${_scopeId}>`);
                  if (check.statusCode !== null) {
                    _push2(`<span class="rounded bg-gray-100 px-1.5 py-0.5 text-gray-600"${_scopeId}>${ssrInterpolate(_ctx.$t("panel.monitor.history.statusCode", { code: check.statusCode }))}</span>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  _push2(`<span class="text-gray-500"${_scopeId}>${ssrInterpolate(check.latencyMs !== null ? _ctx.$t("panel.monitor.history.latency", { ms: check.latencyMs }) : "-")}</span></div></div>`);
                });
                _push2(`<!--]--></div></div>`);
              }
              _push2(`<!--]-->`);
            }
            _push2(`<div class="flex justify-end pt-1"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UButton, {
              variant: "ghost",
              onClick: ($event) => historyOpen.value = false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(_ctx.$t("panel.monitor.history.close"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(_ctx.$t("panel.monitor.history.close")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-4 p-6" }, [
                createVNode("div", { class: "flex items-start justify-between gap-3 border-b border-gray-100 pb-3" }, [
                  createVNode("div", { class: "min-w-0" }, [
                    createVNode("div", { class: "flex flex-wrap items-center gap-2" }, [
                      createVNode("h3", { class: "truncate text-base font-semibold text-gray-900" }, toDisplayString(((_c = historyTarget.value) == null ? void 0 : _c.name) || _ctx.$t("panel.monitor.history.title")), 1),
                      ((_d = historyTarget.value) == null ? void 0 : _d.source) === "panel" ? (openBlock(), createBlock("span", {
                        key: 0,
                        class: "rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-600"
                      }, toDisplayString(_ctx.$t("panel.monitor.source.panel")), 1)) : createCommentVNode("", true),
                      historyTarget.value ? (openBlock(), createBlock("span", {
                        key: 1,
                        class: "rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-500"
                      }, toDisplayString(kindLabel(historyTarget.value.kind)), 1)) : createCommentVNode("", true),
                      historyTarget.value ? (openBlock(), createBlock("span", {
                        key: 2,
                        class: ["rounded-full px-2 py-0.5 text-xs font-medium", statusClass(historyTarget.value.status)]
                      }, toDisplayString(statusLabel(historyTarget.value.status)), 3)) : createCommentVNode("", true)
                    ]),
                    historySubtitle.value ? (openBlock(), createBlock("p", {
                      key: 0,
                      class: "mt-1 truncate font-mono text-xs text-gray-500"
                    }, toDisplayString(historySubtitle.value), 1)) : createCommentVNode("", true)
                  ]),
                  createVNode("div", { class: "flex shrink-0 items-center gap-1" }, [
                    createVNode(_component_UButton, {
                      size: "xs",
                      variant: "soft",
                      loading: historyLoading.value,
                      onClick: refreshHistory
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(_ctx.$t("panel.monitor.history.refresh")), 1)
                      ]),
                      _: 1
                    }, 8, ["loading"]),
                    createVNode(_component_UButton, {
                      size: "xs",
                      variant: "ghost",
                      icon: "ph:x",
                      "aria-label": _ctx.$t("panel.monitor.history.close"),
                      onClick: ($event) => historyOpen.value = false
                    }, null, 8, ["aria-label", "onClick"])
                  ])
                ]),
                historyError.value ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-600"
                }, [
                  createVNode("span", null, toDisplayString(historyError.value), 1),
                  createVNode("button", {
                    type: "button",
                    class: "ml-2 font-semibold underline",
                    onClick: refreshHistory
                  }, toDisplayString(_ctx.$t("panel.monitor.retry")), 1)
                ])) : historyLoading.value ? (openBlock(), createBlock("div", {
                  key: 1,
                  class: "rounded-2xl border border-gray-100 bg-gray-50/50 p-10 text-center text-sm text-gray-400"
                }, toDisplayString(_ctx.$t("panel.monitor.loading")), 1)) : (openBlock(), createBlock(Fragment, { key: 2 }, [
                  createVNode("div", { class: "grid grid-cols-1 gap-3 sm:grid-cols-3" }, [
                    createVNode("div", { class: "rounded-xl border border-gray-100 bg-gray-50/70 p-3.5" }, [
                      createVNode("p", { class: "text-xs text-gray-500" }, toDisplayString(_ctx.$t("panel.monitor.history.uptime24h")), 1),
                      createVNode("p", {
                        class: ["mt-1 text-lg font-semibold", uptimeClass(historySummary.value.uptimePercent)]
                      }, toDisplayString(historySummary.value.uptimePercent !== null ? `${historySummary.value.uptimePercent}%` : "-"), 3)
                    ]),
                    createVNode("div", { class: "rounded-xl border border-gray-100 bg-gray-50/70 p-3.5" }, [
                      createVNode("p", { class: "text-xs text-gray-500" }, toDisplayString(_ctx.$t("panel.monitor.history.checks24h")), 1),
                      createVNode("p", { class: "mt-1 text-lg font-semibold text-gray-900" }, toDisplayString(historySummary.value.total), 1),
                      createVNode("p", { class: "mt-0.5 text-xs text-gray-400" }, toDisplayString(_ctx.$t("panel.monitor.history.okFail", { ok: historySummary.value.okCount, fail: historySummary.value.failCount })), 1)
                    ]),
                    createVNode("div", { class: "rounded-xl border border-gray-100 bg-gray-50/70 p-3.5" }, [
                      createVNode("p", { class: "text-xs text-gray-500" }, toDisplayString(_ctx.$t("panel.monitor.history.avgLatency24h")), 1),
                      createVNode("p", { class: "mt-1 text-lg font-semibold text-gray-900" }, toDisplayString(historySummary.value.avgLatencyMs !== null ? _ctx.$t("panel.monitor.history.latency", { ms: historySummary.value.avgLatencyMs }) : "-"), 1)
                    ])
                  ]),
                  !historyChecks.value.length ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "rounded-2xl border border-dashed border-gray-200 p-8 text-center"
                  }, [
                    createVNode("div", { class: "mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-gray-100" }, [
                      createVNode(_component_UIcon, {
                        name: "ph:clock-counter-clockwise-duotone",
                        class: "h-5 w-5 text-gray-400"
                      })
                    ]),
                    createVNode("p", { class: "mt-3 text-sm font-semibold text-gray-900" }, toDisplayString(_ctx.$t("panel.monitor.history.emptyTitle")), 1),
                    createVNode("p", { class: "mx-auto mt-1 max-w-sm text-xs leading-relaxed text-gray-500" }, toDisplayString(_ctx.$t("panel.monitor.history.emptyDesc")), 1)
                  ])) : (openBlock(), createBlock("div", {
                    key: 1,
                    class: "space-y-2"
                  }, [
                    createVNode("p", { class: "text-xs font-medium text-gray-400" }, toDisplayString(_ctx.$t("panel.monitor.history.recentTitle")), 1),
                    createVNode("div", { class: "max-h-[45vh] divide-y divide-gray-100 overflow-y-auto rounded-xl border border-gray-100" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(historyChecks.value, (check) => {
                        return openBlock(), createBlock("div", {
                          key: check.id,
                          class: "flex items-start justify-between gap-3 px-3.5 py-2.5 text-xs"
                        }, [
                          createVNode("div", { class: "min-w-0 space-y-1" }, [
                            createVNode("div", { class: "flex flex-wrap items-center gap-2" }, [
                              createVNode("span", {
                                class: ["rounded-full px-2 py-0.5 font-medium", check.ok ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"]
                              }, toDisplayString(check.ok ? _ctx.$t("panel.monitor.history.ok") : _ctx.$t("panel.monitor.history.fail")), 3),
                              createVNode("span", { class: "text-gray-600" }, toDisplayString(unref(formatDateTime)(check.createdAt)), 1)
                            ]),
                            check.detail ? (openBlock(), createBlock("p", {
                              key: 0,
                              class: ["break-all", check.ok ? "text-gray-500" : "text-rose-600"]
                            }, toDisplayString(check.detail), 3)) : createCommentVNode("", true)
                          ]),
                          createVNode("div", { class: "flex shrink-0 items-center gap-2 text-right font-mono" }, [
                            check.statusCode !== null ? (openBlock(), createBlock("span", {
                              key: 0,
                              class: "rounded bg-gray-100 px-1.5 py-0.5 text-gray-600"
                            }, toDisplayString(_ctx.$t("panel.monitor.history.statusCode", { code: check.statusCode })), 1)) : createCommentVNode("", true),
                            createVNode("span", { class: "text-gray-500" }, toDisplayString(check.latencyMs !== null ? _ctx.$t("panel.monitor.history.latency", { ms: check.latencyMs }) : "-"), 1)
                          ])
                        ]);
                      }), 128))
                    ])
                  ]))
                ], 64)),
                createVNode("div", { class: "flex justify-end pt-1" }, [
                  createVNode(_component_UButton, {
                    variant: "ghost",
                    onClick: ($event) => historyOpen.value = false
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(_ctx.$t("panel.monitor.history.close")), 1)
                    ]),
                    _: 1
                  }, 8, ["onClick"])
                ])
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
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/panel/pages/user/monitors.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=monitors-DVOMVyN6.mjs.map
