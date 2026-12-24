import { u as useI18n, $ as useLocalePath, ai as useRouter, a as useToast, d as useSettings, bi as useEffectiveTheme, aK as useUserSession, az as useHead, bj as resolveSiteBrandName, aj as __nuxt_component_3$2, e as _sfc_main$E, _ as _sfc_main$z, n as _sfc_main$J, b as useConfirm, i as _sfc_main$x, a2 as _sfc_main$D, h as _sfc_main$w, g as _sfc_main$C } from './server.mjs';
import { defineComponent, computed, ref, watch, watchEffect, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, reactive, withModifiers, openBlock, createBlock, withDirectives, vModelCheckbox, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderClass, ssrRenderList, ssrIncludeBooleanAttr, ssrLooseContain } from 'vue/server-renderer';
import { u as useFormatTime } from './useFormatTime-BCbC7BD0.mjs';
import { u as useCurrencyFormat } from './useCurrencyFormat-Gk700AhJ.mjs';
import { s as setInterval } from './interval-BBg9qvAV.mjs';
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

function useAccountDeletion() {
  const summary = ref(null);
  const loading = ref(false);
  const submitting = ref(false);
  const cancelling = ref(false);
  const fetchSummary = async () => {
    loading.value = true;
    try {
      const res = await $fetch("/api/users/account-deletion");
      summary.value = res;
      return res;
    } finally {
      loading.value = false;
    }
  };
  const submitRequest = async (payload) => {
    submitting.value = true;
    try {
      const res = await $fetch("/api/users/account-deletion", {
        method: "POST",
        body: payload
      });
      await fetchSummary();
      return res;
    } finally {
      submitting.value = false;
    }
  };
  const cancelRequest = async (requestId) => {
    cancelling.value = true;
    try {
      const res = await $fetch("/api/users/account-deletion/cancel", {
        method: "POST",
        body: requestId ? { requestId } : {}
      });
      await fetchSummary();
      return res;
    } finally {
      cancelling.value = false;
    }
  };
  return {
    summary,
    loading,
    submitting,
    cancelling,
    fetchSummary,
    submitRequest,
    cancelRequest
  };
}
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "AccountDeletionPanel",
  __ssrInlineRender: true,
  setup(__props) {
    const { locale } = useI18n();
    const toast = useToast();
    const { confirm } = useConfirm();
    const { formatDateTime } = useFormatTime();
    const { formatCurrencyAmount } = useCurrencyFormat();
    const { getSetting, fetchSettings } = useSettings();
    const {
      summary,
      loading,
      submitting,
      cancelling,
      submitRequest,
      cancelRequest
    } = useAccountDeletion();
    void fetchSettings();
    const baseCurrency = computed(() => getSetting("currency", "USD"));
    const isZh = computed(() => (locale.value || "").toLowerCase().startsWith("zh"));
    const copy = computed(() => isZh.value ? {
      title: "\u6CE8\u9500\u5E76\u6C38\u4E45\u5C01\u5B58\u8D26\u53F7",
      subtitle: "\u63D0\u4EA4\u8D26\u53F7\u6CE8\u9500\u7533\u8BF7\u540E\uFF0C\u5C06\u7531\u540E\u53F0\u7BA1\u7406\u5458\u8FDB\u884C\u4EBA\u5DE5\u5BA1\u6838\u3002\u5BA1\u6838\u901A\u8FC7\u540E\u8D26\u53F7\u5C06\u7ACB\u5373\u5C01\u5B58\uFF0C\u6C38\u4E45\u7981\u6B62\u767B\u5F55\u3002",
      pendingBadge: "\u6CE8\u9500\u5BA1\u6838\u4E2D",
      loading: "\u6B63\u5728\u52A0\u8F7D\u8D26\u53F7\u72B6\u6001...",
      pendingTitle: "\u60A8\u7684\u8D26\u53F7\u6CE8\u9500\u7533\u8BF7\u6B63\u5728\u7B49\u5F85\u7BA1\u7406\u5458\u5BA1\u6838",
      pendingDesc: "\u5728\u7BA1\u7406\u5458\u5B8C\u6210\u5BA1\u6838\u524D\uFF0C\u60A8\u4ECD\u53EF\u6B63\u5E38\u4F7F\u7528\u5F53\u524D\u8D26\u53F7\uFF0C\u6216\u968F\u65F6\u64A4\u56DE\u672C\u6B21\u6CE8\u9500\u7533\u8BF7\u3002\u4E00\u65E6\u5BA1\u6838\u901A\u8FC7\uFF0C\u5F53\u524D\u8D26\u53F7\u5C06\u7ACB\u5373\u9000\u51FA\u4E14\u65E0\u6CD5\u6062\u590D\u3002",
      cancelBtn: "\u64A4\u56DE\u6CE8\u9500\u7533\u8BF7",
      submittedAt: "\u63D0\u4EA4\u65F6\u95F4",
      contactInfo: "\u5907\u7528\u8054\u7CFB\u65B9\u5F0F",
      reasonLabel: "\u7533\u8BF7\u539F\u56E0",
      rejectedTitle: "\u6700\u8FD1\u4E00\u6B21\u6CE8\u9500\u7533\u8BF7\u672A\u901A\u8FC7\u5BA1\u6838",
      rejectedDefaultNote: "\u7BA1\u7406\u5458\u672A\u6279\u51C6\u8BE5\u6B21\u6CE8\u9500\u7533\u8BF7\uFF0C\u5982\u6709\u7591\u95EE\u8BF7\u8054\u7CFB\u5BA2\u670D\u5904\u7406\u3002",
      balanceLabel: "\u5F53\u524D\u53EF\u7528\u4F59\u989D",
      activeSubLabel: "\u751F\u6548\u4E2D\u8BA2\u9605\u6570",
      paidOrdersLabel: "\u5386\u53F2\u5DF2\u4ED8\u8BA2\u5355",
      consequences: [
        "\u5BA1\u6838\u901A\u8FC7\u540E\uFF0C\u8D26\u53F7\u5C06\u88AB\u6C38\u4E45\u5C01\u5B58\u9501\u5B9A\uFF0C\u6240\u6709\u5DF2\u767B\u5F55\u7F51\u9875\u3001\u5BA2\u6237\u7AEF\u4F1A\u8BDD\u53CA API / MCP \u4EE4\u724C\u7ACB\u5373\u4F5C\u5E9F\u3002",
        "\u5C01\u5B58\u540E\uFF0C\u60A8\u5C06\u65E0\u6CD5\u518D\u901A\u8FC7\u5BC6\u7801\u3001\u7B2C\u4E09\u65B9\u6388\u6743\u6216\u9A8C\u8BC1\u7801\u767B\u5F55\u672C\u8D26\u53F7\uFF0C\u4E14\u539F\u7ED1\u5B9A\u90AE\u7BB1\u4E0D\u53EF\u91CD\u65B0\u6CE8\u518C\u65B0\u8D26\u53F7\u3002",
        "\u8D26\u53F7\u5185\u5C1A\u672A\u6D88\u8D39\u5B8C\u7684\u8D26\u6237\u4F59\u989D\u3001\u8D60\u9001\u989D\u5EA6\u3001\u8BA2\u9605\u6743\u76CA\u4E0E\u63A8\u5E7F\u8D44\u683C\u5C06\u968F\u5C01\u5B58\u4E00\u5E76\u7EC8\u6B62\uFF0C\u8BF7\u63D0\u524D\u786E\u8BA4\u65E0\u5F85\u5904\u7406\u8D44\u4EA7\u3002"
      ],
      applyBtn: "\u7533\u8BF7\u6CE8\u9500\u8D26\u53F7",
      modalTitle: "\u786E\u8BA4\u63D0\u4EA4\u8D26\u53F7\u6CE8\u9500\u7533\u8BF7",
      modalDesc: "\u4E3A\u9632\u6B62\u8BEF\u64CD\u4F5C\u6216\u4ED6\u4EBA\u76D7\u7528\u4F1A\u8BDD\uFF0C\u8BF7\u6838\u9A8C\u8EAB\u4EFD\u5E76\u8BF4\u660E\u6CE8\u9500\u539F\u56E0\u3002\u63D0\u4EA4\u540E\u5C06\u8FDB\u5165\u540E\u53F0\u4EBA\u5DE5\u5BA1\u6838\u961F\u5217\u3002",
      reasonFieldLabel: "\u6CE8\u9500\u539F\u56E0\u8BF4\u660E",
      reasonPlaceholder: "\u8BF7\u7B80\u8981\u8BF4\u660E\u60A8\u5E0C\u671B\u6CE8\u9500\u8D26\u53F7\u7684\u539F\u56E0...",
      contactFieldLabel: "\u5907\u7528\u8054\u7CFB\u65B9\u5F0F\uFF08\u9009\u586B\uFF09",
      contactPlaceholder: "\u5982\u9700\u5BA2\u670D\u6838\u5B9E\u53EF\u586B\u5199\u5907\u7528\u90AE\u7BB1\u6216\u5373\u65F6\u901A\u8BAF\u8D26\u53F7",
      passwordFieldLabel: "\u5F53\u524D\u767B\u5F55\u5BC6\u7801",
      passwordPlaceholder: "\u8BF7\u8F93\u5165\u5F53\u524D\u8D26\u53F7\u7684\u767B\u5F55\u5BC6\u7801",
      confirmEmailLabel: "\u8F93\u5165\u5F53\u524D\u8D26\u53F7\u90AE\u7BB1\u4EE5\u786E\u8BA4",
      ackText: "\u6211\u5DF2\u77E5\u6653\u5E76\u786E\u8BA4\uFF1A\u8D26\u53F7\u7ECF\u7BA1\u7406\u5458\u5BA1\u6838\u5C01\u5B58\u540E\u5C06\u6C38\u4E45\u65E0\u6CD5\u767B\u5F55\u6216\u91CD\u65B0\u6CE8\u518C\uFF0C\u672A\u4F7F\u7528\u7684\u4F59\u989D\u4E0E\u8BA2\u9605\u6743\u76CA\u4E0D\u4E88\u6062\u590D\u3002",
      closeBtn: "\u53D6\u6D88",
      confirmSubmitBtn: "\u786E\u8BA4\u63D0\u4EA4\u7533\u8BF7",
      cancelConfirmTitle: "\u64A4\u56DE\u6CE8\u9500\u7533\u8BF7",
      cancelConfirmDesc: "\u786E\u5B9A\u8981\u64A4\u56DE\u5F53\u524D\u7684\u8D26\u53F7\u6CE8\u9500\u7533\u8BF7\u5417\uFF1F\u64A4\u56DE\u540E\u60A8\u7684\u8D26\u53F7\u5C06\u7EE7\u7EED\u4FDD\u6301\u6B63\u5E38\u53EF\u7528\u72B6\u6001\u3002"
    } : {
      title: "Request Account Deletion & Archival",
      subtitle: "Deletion requests are reviewed by an administrator. Once approved, your account will be permanently archived and blocked from signing in.",
      pendingBadge: "Pending Review",
      loading: "Loading account status...",
      pendingTitle: "Your account deletion request is awaiting review",
      pendingDesc: "You may continue using your account or cancel this request before an administrator completes the review. Once approved, all sessions are terminated permanently.",
      cancelBtn: "Cancel Request",
      submittedAt: "Submitted At",
      contactInfo: "Contact Info",
      reasonLabel: "Reason",
      rejectedTitle: "Your previous deletion request was declined",
      rejectedDefaultNote: "The administrator declined the request. Please contact support if you need further help.",
      balanceLabel: "Available Balance",
      activeSubLabel: "Active Subscriptions",
      paidOrdersLabel: "Paid Orders",
      consequences: [
        "Once approved, your account will be permanently sealed, and all active web/app sessions plus API/MCP tokens will be revoked immediately.",
        "You will never be able to sign in again via password or OAuth, and the bound email address cannot be re-registered.",
        "Any remaining wallet balance, promotional credits, or active subscription entitlements will be forfeited upon archival."
      ],
      applyBtn: "Request Account Deletion",
      modalTitle: "Submit Account Deletion Request",
      modalDesc: "Please verify your identity and provide a reason. An administrator will review your request.",
      reasonFieldLabel: "Reason for Deletion",
      reasonPlaceholder: "Tell us why you would like to delete your account...",
      contactFieldLabel: "Backup Contact (Optional)",
      contactPlaceholder: "Optional email or handle in case review follow-up is needed",
      passwordFieldLabel: "Current Password",
      passwordPlaceholder: "Enter your current account password",
      confirmEmailLabel: "Enter your exact account email to confirm",
      ackText: "I understand that once approved and archived, this account can never sign in or re-register again and remaining balances or entitlements cannot be restored.",
      closeBtn: "Cancel",
      confirmSubmitBtn: "Submit Request",
      cancelConfirmTitle: "Cancel Deletion Request",
      cancelConfirmDesc: "Are you sure you want to withdraw your pending account deletion request?"
    });
    const isModalOpen = ref(false);
    const form = reactive({
      reason: "",
      contactInfo: "",
      password: "",
      confirmEmail: "",
      acknowledged: false
    });
    const openApplyModal = () => {
      form.reason = "";
      form.contactInfo = "";
      form.password = "";
      form.confirmEmail = "";
      form.acknowledged = false;
      isModalOpen.value = true;
    };
    const handleSubmit = async () => {
      var _a, _b, _c;
      if (!form.acknowledged || !form.reason.trim()) return;
      try {
        const res = await submitRequest({
          reason: form.reason.trim(),
          contactInfo: form.contactInfo.trim() || void 0,
          password: ((_a = summary.value) == null ? void 0 : _a.hasPassword) ? form.password : void 0,
          confirmEmail: !((_b = summary.value) == null ? void 0 : _b.hasPassword) ? form.confirmEmail.trim() : void 0
        });
        isModalOpen.value = false;
        toast.add({
          title: isZh.value ? "\u5DF2\u63D0\u4EA4\u7533\u8BF7" : "Request Submitted",
          description: res.message,
          color: "success"
        });
      } catch (err) {
        toast.add({
          title: isZh.value ? "\u63D0\u4EA4\u5931\u8D25" : "Submission Failed",
          description: ((_c = err == null ? void 0 : err.data) == null ? void 0 : _c.message) || (err == null ? void 0 : err.message) || (isZh.value ? "\u8BF7\u68C0\u67E5\u8F93\u5165\u4FE1\u606F\u540E\u91CD\u8BD5" : "Please check your input and try again"),
          color: "error"
        });
      }
    };
    const handleCancel = async () => {
      var _a, _b, _c;
      const ok = await confirm({
        title: copy.value.cancelConfirmTitle,
        description: copy.value.cancelConfirmDesc
      });
      if (!ok) return;
      try {
        const res = await cancelRequest((_b = (_a = summary.value) == null ? void 0 : _a.pendingRequest) == null ? void 0 : _b.id);
        toast.add({
          title: isZh.value ? "\u5DF2\u64A4\u56DE" : "Cancelled",
          description: res.message,
          color: "success"
        });
      } catch (err) {
        toast.add({
          title: isZh.value ? "\u64CD\u4F5C\u5931\u8D25" : "Failed",
          description: ((_c = err == null ? void 0 : err.data) == null ? void 0 : _c.message) || (err == null ? void 0 : err.message),
          color: "error"
        });
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_UIcon = _sfc_main$J;
      const _component_UBadge = _sfc_main$z;
      const _component_UButton = _sfc_main$E;
      const _component_UModal = _sfc_main$x;
      const _component_UFormField = _sfc_main$D;
      const _component_UTextarea = _sfc_main$w;
      const _component_UInput = _sfc_main$C;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "rounded-2xl border border-red-200/80 dark:border-red-900/40 bg-white dark:bg-[#0A0A0A] overflow-hidden" }, _attrs))}><div class="px-6 py-5 border-b border-red-100 dark:border-red-950/60 bg-red-50/50 dark:bg-red-950/15 flex items-start justify-between gap-4 flex-wrap"><div class="flex items-start gap-3"><div class="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:user-minus-duotone",
        class: "w-5 h-5"
      }, null, _parent));
      _push(`</div><div><h3 class="text-base font-bold text-gray-900 dark:text-white">${ssrInterpolate(copy.value.title)}</h3><p class="text-xs text-gray-600 dark:text-gray-400 mt-1 leading-relaxed">${ssrInterpolate(copy.value.subtitle)}</p></div></div>`);
      if ((_a = unref(summary)) == null ? void 0 : _a.pendingRequest) {
        _push(ssrRenderComponent(_component_UBadge, {
          color: "warning",
          variant: "subtle",
          size: "sm",
          class: "font-medium"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:clock-countdown-duotone",
                class: "w-3.5 h-3.5 mr-1"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(copy.value.pendingBadge)}`);
            } else {
              return [
                createVNode(_component_UIcon, {
                  name: "ph:clock-countdown-duotone",
                  class: "w-3.5 h-3.5 mr-1"
                }),
                createTextVNode(" " + toDisplayString(copy.value.pendingBadge), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      if (unref(loading) && !unref(summary)) {
        _push(`<div class="p-8 flex items-center justify-center text-gray-400">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:spinner-gap-bold",
          class: "w-5 h-5 animate-spin mr-2"
        }, null, _parent));
        _push(`<span class="text-sm">${ssrInterpolate(copy.value.loading)}</span></div>`);
      } else if (unref(summary)) {
        _push(`<div class="p-6 space-y-5">`);
        if (unref(summary).pendingRequest) {
          _push(`<div class="rounded-xl border border-amber-200 dark:border-amber-800/50 bg-amber-50/70 dark:bg-amber-950/20 p-4 space-y-3"><div class="flex items-start justify-between gap-3 flex-wrap"><div><div class="text-sm font-semibold text-amber-900 dark:text-amber-200">${ssrInterpolate(copy.value.pendingTitle)}</div><p class="text-xs text-amber-700 dark:text-amber-300/80 mt-1">${ssrInterpolate(copy.value.pendingDesc)}</p></div>`);
          _push(ssrRenderComponent(_component_UButton, {
            color: "neutral",
            variant: "outline",
            size: "xs",
            icon: "ph:arrow-u-up-left",
            loading: unref(cancelling),
            onClick: handleCancel
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(copy.value.cancelBtn)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(copy.value.cancelBtn), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div><div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-amber-800 dark:text-amber-200/90 pt-2 border-t border-amber-200/70 dark:border-amber-800/40"><div><span class="text-amber-600 dark:text-amber-400">${ssrInterpolate(copy.value.submittedAt)}\uFF1A</span><span class="font-mono">${ssrInterpolate(unref(formatDateTime)(unref(summary).pendingRequest.createdAt))}</span></div>`);
          if (unref(summary).pendingRequest.contactInfo) {
            _push(`<div><span class="text-amber-600 dark:text-amber-400">${ssrInterpolate(copy.value.contactInfo)}\uFF1A</span><span>${ssrInterpolate(unref(summary).pendingRequest.contactInfo)}</span></div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(summary).pendingRequest.reason) {
            _push(`<div class="sm:col-span-2"><span class="text-amber-600 dark:text-amber-400">${ssrInterpolate(copy.value.reasonLabel)}\uFF1A</span><span>${ssrInterpolate(unref(summary).pendingRequest.reason)}</span></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div></div>`);
        } else if (unref(summary).latestRequest && unref(summary).latestRequest.status === "rejected") {
          _push(`<div class="rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.03] p-4 space-y-1.5"><div class="flex items-center justify-between gap-2 flex-wrap"><span class="text-xs font-semibold text-gray-900 dark:text-white">${ssrInterpolate(copy.value.rejectedTitle)}</span><span class="text-[11px] font-mono text-gray-400">${ssrInterpolate(unref(formatDateTime)(unref(summary).latestRequest.reviewedAt || unref(summary).latestRequest.updatedAt))}</span></div><p class="text-xs text-gray-600 dark:text-gray-300">${ssrInterpolate(unref(summary).latestRequest.reviewNote || copy.value.rejectedDefaultNote)}</p></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="grid grid-cols-1 sm:grid-cols-3 gap-3"><div class="rounded-xl border border-gray-200/80 dark:border-white/10 bg-gray-50/70 dark:bg-white/[0.02] px-4 py-3"><div class="text-xs text-gray-500 dark:text-gray-400">${ssrInterpolate(copy.value.balanceLabel)}</div><div class="${ssrRenderClass([unref(summary).metrics.availableBalance > 0 ? "text-amber-600 dark:text-amber-400" : "text-gray-900 dark:text-white", "mt-1 text-base font-bold font-mono"])}">${ssrInterpolate(unref(formatCurrencyAmount)(unref(summary).metrics.availableBalance, baseCurrency.value))}</div></div><div class="rounded-xl border border-gray-200/80 dark:border-white/10 bg-gray-50/70 dark:bg-white/[0.02] px-4 py-3"><div class="text-xs text-gray-500 dark:text-gray-400">${ssrInterpolate(copy.value.activeSubLabel)}</div><div class="${ssrRenderClass([unref(summary).metrics.activeSubscriptions > 0 ? "text-amber-600 dark:text-amber-400" : "text-gray-900 dark:text-white", "mt-1 text-base font-bold font-mono"])}">${ssrInterpolate(unref(summary).metrics.activeSubscriptions)}</div></div><div class="rounded-xl border border-gray-200/80 dark:border-white/10 bg-gray-50/70 dark:bg-white/[0.02] px-4 py-3"><div class="text-xs text-gray-500 dark:text-gray-400">${ssrInterpolate(copy.value.paidOrdersLabel)}</div><div class="mt-1 text-base font-bold font-mono text-gray-900 dark:text-white">${ssrInterpolate(unref(summary).metrics.paidOrders)}</div></div></div><ul class="space-y-2 text-xs text-gray-600 dark:text-gray-400 bg-gray-50/60 dark:bg-white/[0.02] rounded-xl p-4 border border-gray-200/60 dark:border-white/5"><!--[-->`);
        ssrRenderList(copy.value.consequences, (rule, idx) => {
          _push(`<li class="flex items-start gap-2">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:warning-circle-fill",
            class: "w-4 h-4 text-red-500 shrink-0 mt-0.5"
          }, null, _parent));
          _push(`<span>${ssrInterpolate(rule)}</span></li>`);
        });
        _push(`<!--]--></ul>`);
        if (unref(summary).canApply) {
          _push(`<div class="flex justify-end pt-1">`);
          _push(ssrRenderComponent(_component_UButton, {
            color: "error",
            variant: "soft",
            icon: "ph:trash-duotone",
            class: "rounded-xl font-medium",
            onClick: openApplyModal
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(copy.value.applyBtn)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(copy.value.applyBtn), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_UModal, {
        open: isModalOpen.value,
        "onUpdate:open": ($event) => isModalOpen.value = $event,
        ui: { content: "sm:max-w-lg bg-white dark:bg-[#0A0A0A] border border-gray-200 dark:border-white/10" }
      }, {
        content: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a2, _b, _c, _d;
          if (_push2) {
            _push2(`<form class="p-6 space-y-4"${_scopeId}><div class="flex items-start gap-3"${_scopeId}><div class="w-10 h-10 rounded-full bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:warning-octagon-duotone",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`</div><div${_scopeId}><h3 class="text-lg font-bold text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(copy.value.modalTitle)}</h3><p class="text-xs text-gray-500 dark:text-gray-400 mt-1"${_scopeId}>${ssrInterpolate(copy.value.modalDesc)}</p></div></div>`);
            _push2(ssrRenderComponent(_component_UFormField, {
              label: copy.value.reasonFieldLabel,
              required: ""
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_UTextarea, {
                    modelValue: form.reason,
                    "onUpdate:modelValue": ($event) => form.reason = $event,
                    rows: 3,
                    required: "",
                    placeholder: copy.value.reasonPlaceholder,
                    class: "w-full"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_UTextarea, {
                      modelValue: form.reason,
                      "onUpdate:modelValue": ($event) => form.reason = $event,
                      rows: 3,
                      required: "",
                      placeholder: copy.value.reasonPlaceholder,
                      class: "w-full"
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UFormField, {
              label: copy.value.contactFieldLabel
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_UInput, {
                    modelValue: form.contactInfo,
                    "onUpdate:modelValue": ($event) => form.contactInfo = $event,
                    placeholder: copy.value.contactPlaceholder,
                    class: "w-full"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_UInput, {
                      modelValue: form.contactInfo,
                      "onUpdate:modelValue": ($event) => form.contactInfo = $event,
                      placeholder: copy.value.contactPlaceholder,
                      class: "w-full"
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            if ((_a2 = unref(summary)) == null ? void 0 : _a2.hasPassword) {
              _push2(ssrRenderComponent(_component_UFormField, {
                label: copy.value.passwordFieldLabel,
                required: ""
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(_component_UInput, {
                      modelValue: form.password,
                      "onUpdate:modelValue": ($event) => form.password = $event,
                      type: "password",
                      required: "",
                      placeholder: copy.value.passwordPlaceholder,
                      class: "w-full"
                    }, null, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(_component_UInput, {
                        modelValue: form.password,
                        "onUpdate:modelValue": ($event) => form.password = $event,
                        type: "password",
                        required: "",
                        placeholder: copy.value.passwordPlaceholder,
                        class: "w-full"
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(ssrRenderComponent(_component_UFormField, {
                label: copy.value.confirmEmailLabel,
                hint: ((_b = unref(summary)) == null ? void 0 : _b.email) || "",
                required: ""
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  var _a3, _b2;
                  if (_push3) {
                    _push3(ssrRenderComponent(_component_UInput, {
                      modelValue: form.confirmEmail,
                      "onUpdate:modelValue": ($event) => form.confirmEmail = $event,
                      type: "email",
                      required: "",
                      placeholder: ((_a3 = unref(summary)) == null ? void 0 : _a3.email) || "user@example.com",
                      class: "w-full"
                    }, null, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(_component_UInput, {
                        modelValue: form.confirmEmail,
                        "onUpdate:modelValue": ($event) => form.confirmEmail = $event,
                        type: "email",
                        required: "",
                        placeholder: ((_b2 = unref(summary)) == null ? void 0 : _b2.email) || "user@example.com",
                        class: "w-full"
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            }
            _push2(`<label class="flex items-start gap-2.5 p-3 rounded-xl border border-red-200 dark:border-red-900/40 bg-red-50/40 dark:bg-red-950/15 cursor-pointer"${_scopeId}><input${ssrIncludeBooleanAttr(Array.isArray(form.acknowledged) ? ssrLooseContain(form.acknowledged, null) : form.acknowledged) ? " checked" : ""} type="checkbox" required class="mt-0.5 rounded border-red-300 text-red-600 focus:ring-red-500"${_scopeId}><span class="text-xs text-gray-700 dark:text-gray-300 leading-relaxed"${_scopeId}>${ssrInterpolate(copy.value.ackText)}</span></label><div class="flex justify-end gap-2.5 pt-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "ghost",
              onClick: ($event) => isModalOpen.value = false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(copy.value.closeBtn)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(copy.value.closeBtn), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UButton, {
              type: "submit",
              color: "error",
              loading: unref(submitting),
              disabled: !form.acknowledged || !form.reason.trim()
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(copy.value.confirmSubmitBtn)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(copy.value.confirmSubmitBtn), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></form>`);
          } else {
            return [
              createVNode("form", {
                class: "p-6 space-y-4",
                onSubmit: withModifiers(handleSubmit, ["prevent"])
              }, [
                createVNode("div", { class: "flex items-start gap-3" }, [
                  createVNode("div", { class: "w-10 h-10 rounded-full bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0" }, [
                    createVNode(_component_UIcon, {
                      name: "ph:warning-octagon-duotone",
                      class: "w-5 h-5"
                    })
                  ]),
                  createVNode("div", null, [
                    createVNode("h3", { class: "text-lg font-bold text-gray-900 dark:text-white" }, toDisplayString(copy.value.modalTitle), 1),
                    createVNode("p", { class: "text-xs text-gray-500 dark:text-gray-400 mt-1" }, toDisplayString(copy.value.modalDesc), 1)
                  ])
                ]),
                createVNode(_component_UFormField, {
                  label: copy.value.reasonFieldLabel,
                  required: ""
                }, {
                  default: withCtx(() => [
                    createVNode(_component_UTextarea, {
                      modelValue: form.reason,
                      "onUpdate:modelValue": ($event) => form.reason = $event,
                      rows: 3,
                      required: "",
                      placeholder: copy.value.reasonPlaceholder,
                      class: "w-full"
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_UFormField, {
                  label: copy.value.contactFieldLabel
                }, {
                  default: withCtx(() => [
                    createVNode(_component_UInput, {
                      modelValue: form.contactInfo,
                      "onUpdate:modelValue": ($event) => form.contactInfo = $event,
                      placeholder: copy.value.contactPlaceholder,
                      class: "w-full"
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                ((_c = unref(summary)) == null ? void 0 : _c.hasPassword) ? (openBlock(), createBlock(_component_UFormField, {
                  key: 0,
                  label: copy.value.passwordFieldLabel,
                  required: ""
                }, {
                  default: withCtx(() => [
                    createVNode(_component_UInput, {
                      modelValue: form.password,
                      "onUpdate:modelValue": ($event) => form.password = $event,
                      type: "password",
                      required: "",
                      placeholder: copy.value.passwordPlaceholder,
                      class: "w-full"
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"])) : (openBlock(), createBlock(_component_UFormField, {
                  key: 1,
                  label: copy.value.confirmEmailLabel,
                  hint: ((_d = unref(summary)) == null ? void 0 : _d.email) || "",
                  required: ""
                }, {
                  default: withCtx(() => {
                    var _a3;
                    return [
                      createVNode(_component_UInput, {
                        modelValue: form.confirmEmail,
                        "onUpdate:modelValue": ($event) => form.confirmEmail = $event,
                        type: "email",
                        required: "",
                        placeholder: ((_a3 = unref(summary)) == null ? void 0 : _a3.email) || "user@example.com",
                        class: "w-full"
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                    ];
                  }),
                  _: 1
                }, 8, ["label", "hint"])),
                createVNode("label", { class: "flex items-start gap-2.5 p-3 rounded-xl border border-red-200 dark:border-red-900/40 bg-red-50/40 dark:bg-red-950/15 cursor-pointer" }, [
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => form.acknowledged = $event,
                    type: "checkbox",
                    required: "",
                    class: "mt-0.5 rounded border-red-300 text-red-600 focus:ring-red-500"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelCheckbox, form.acknowledged]
                  ]),
                  createVNode("span", { class: "text-xs text-gray-700 dark:text-gray-300 leading-relaxed" }, toDisplayString(copy.value.ackText), 1)
                ]),
                createVNode("div", { class: "flex justify-end gap-2.5 pt-2" }, [
                  createVNode(_component_UButton, {
                    color: "neutral",
                    variant: "ghost",
                    onClick: ($event) => isModalOpen.value = false
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(copy.value.closeBtn), 1)
                    ]),
                    _: 1
                  }, 8, ["onClick"]),
                  createVNode(_component_UButton, {
                    type: "submit",
                    color: "error",
                    loading: unref(submitting),
                    disabled: !form.acknowledged || !form.reason.trim()
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(copy.value.confirmSubmitBtn), 1)
                    ]),
                    _: 1
                  }, 8, ["loading", "disabled"])
                ])
              ], 32)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AccountDeletionPanel.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_4 = Object.assign(_sfc_main$1, { __name: "AccountDeletionPanel" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    const { t, locale } = useI18n();
    const localePath = useLocalePath();
    useRouter();
    const toast = useToast();
    const { settings, getSetting } = useSettings();
    const effectiveTheme = useEffectiveTheme();
    const { session, fetch: fetchSession } = useUserSession();
    const isZh = computed(() => (locale.value || "").toLowerCase().startsWith("zh"));
    const isEmployeeSession = computed(() => {
      var _a;
      return Boolean(
        (_a = session.value) == null ? void 0 : _a.employee
      );
    });
    const emailVerifyPolicy = computed(() => String(getSetting("email_verify_policy") || "banner").trim().toLowerCase());
    const emailVerifyEnabled = computed(() => emailVerifyPolicy.value !== "disabled");
    const liveEmailVerified = ref(null);
    const isEmailVerified = computed(() => {
      var _a;
      if (liveEmailVerified.value !== null) return liveEmailVerified.value;
      const u = (_a = session.value) == null ? void 0 : _a.user;
      return Boolean((u == null ? void 0 : u.emailVerified) || (u == null ? void 0 : u.emailVerifiedAt));
    });
    const showResendEmailVerifyBtn = computed(() => {
      var _a, _b;
      return emailVerifyEnabled.value && !isEmailVerified.value && !isEmployeeSession.value && Boolean((_b = (_a = session.value) == null ? void 0 : _a.user) == null ? void 0 : _b.email);
    });
    watch(
      () => {
        var _a;
        return (_a = session.value) == null ? void 0 : _a.user;
      },
      (nextUser, prevUser) => {
        if ((nextUser == null ? void 0 : nextUser.id) !== (prevUser == null ? void 0 : prevUser.id)) {
          liveEmailVerified.value = null;
        }
        if (Boolean((nextUser == null ? void 0 : nextUser.emailVerified) || (nextUser == null ? void 0 : nextUser.emailVerifiedAt))) {
          liveEmailVerified.value = true;
        }
      }
    );
    const isSendingEmailVerify = ref(false);
    ref(false);
    const emailVerifyCooldown = ref(0);
    let emailVerifyTimer = null;
    const startEmailVerifyCooldown = (seconds = 60) => {
      if (emailVerifyTimer) clearInterval(emailVerifyTimer);
      emailVerifyCooldown.value = Math.max(0, Math.floor(seconds));
      if (emailVerifyCooldown.value <= 0) {
        emailVerifyTimer = null;
        return;
      }
      emailVerifyTimer = setInterval();
    };
    const resendVerificationEmail = async () => {
      var _a, _b, _c;
      const email = (_b = (_a = session.value) == null ? void 0 : _a.user) == null ? void 0 : _b.email;
      if (emailVerifyCooldown.value > 0 || isSendingEmailVerify.value || !email) return;
      isSendingEmailVerify.value = true;
      try {
        const res = await $fetch("/api/auth/resend-verification", {
          method: "POST",
          body: { email }
        });
        if (res == null ? void 0 : res.alreadyVerified) {
          liveEmailVerified.value = true;
          await fetchSession().catch(() => {
          });
          toast.add({
            title: t("site.auth.email_verification.already_verified"),
            color: "success"
          });
          return;
        }
        startEmailVerifyCooldown((res == null ? void 0 : res.cooldownSeconds) || 60);
        toast.add({
          title: t("site.auth.email_verification.toast_sent_title"),
          description: t("site.auth.email_verification.toast_sent_desc", { email }),
          color: "success"
        });
      } catch (err) {
        toast.add({
          title: t("common.error"),
          description: ((_c = err == null ? void 0 : err.data) == null ? void 0 : _c.message) || (err == null ? void 0 : err.message) || t("site.auth.email_verification.toast_failed"),
          color: "error"
        });
      } finally {
        isSendingEmailVerify.value = false;
      }
    };
    useHead(() => {
      const baseTitle = isZh.value ? "\u8D26\u53F7\u5B89\u5168" : "Account Security";
      const siteName = resolveSiteBrandName(settings.value, locale.value, effectiveTheme.value);
      return {
        title: siteName ? `${baseTitle} - ${siteName}` : baseTitle
      };
    });
    watchEffect(() => {
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_NuxtLink = __nuxt_component_3$2;
      const _component_UButton = _sfc_main$E;
      const _component_UBadge = _sfc_main$z;
      const _component_UIcon = _sfc_main$J;
      const _component_AccountDeletionPanel = __nuxt_component_4;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-gray-50 dark:bg-[#050505] pt-28 pb-20 px-6" }, _attrs))}><div class="max-w-3xl mx-auto space-y-6"><div class="flex items-center justify-between gap-4 flex-wrap"><div><h1 class="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">${ssrInterpolate(isZh.value ? "\u8D26\u53F7\u5B89\u5168\u4E0E\u751F\u547D\u5468\u671F" : "Account Security & Lifecycle")}</h1><p class="text-sm text-gray-500 dark:text-gray-400 mt-1">${ssrInterpolate(isZh.value ? "\u67E5\u770B\u5F53\u524D\u767B\u5F55\u8EAB\u4EFD\u3001\u7BA1\u7406\u8BBF\u95EE\u4EE4\u724C\uFF0C\u6216\u7533\u8BF7\u6C38\u4E45\u6CE8\u9500\u8D26\u53F7\u3002" : "View your account identity, manage access tokens, or request permanent account deletion.")}</p></div><div class="flex items-center gap-2">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/user/orders")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "outline",
              size: "sm",
              icon: "ph:receipt",
              class: "rounded-xl"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(isZh.value ? "\u6211\u7684\u8BA2\u5355" : "My Orders")}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(isZh.value ? "\u6211\u7684\u8BA2\u5355" : "My Orders"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UButton, {
                color: "neutral",
                variant: "outline",
                size: "sm",
                icon: "ph:receipt",
                class: "rounded-xl"
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(isZh.value ? "\u6211\u7684\u8BA2\u5355" : "My Orders"), 1)
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/user/tokens")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "outline",
              size: "sm",
              icon: "ph:key",
              class: "rounded-xl"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(isZh.value ? "API \u4EE4\u724C" : "API Tokens")}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(isZh.value ? "API \u4EE4\u724C" : "API Tokens"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UButton, {
                color: "neutral",
                variant: "outline",
                size: "sm",
                icon: "ph:key",
                class: "rounded-xl"
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(isZh.value ? "API \u4EE4\u724C" : "API Tokens"), 1)
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
      if ((_a = unref(session)) == null ? void 0 : _a.user) {
        _push(`<div class="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0A0A0A] p-6 flex items-center justify-between gap-4 flex-wrap"><div class="flex items-center gap-4 min-w-0"><div class="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold text-lg shrink-0">${ssrInterpolate(String(unref(session).user.nickname || unref(session).user.email || "U").slice(0, 1).toUpperCase())}</div><div class="min-w-0"><div class="flex items-center gap-2 flex-wrap"><span class="text-base font-bold text-gray-900 dark:text-white truncate">${ssrInterpolate(unref(session).user.nickname || unref(session).user.email)}</span>`);
        if (emailVerifyEnabled.value) {
          _push(ssrRenderComponent(_component_UBadge, {
            color: isEmailVerified.value ? "success" : "warning",
            variant: "subtle",
            size: "xs"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(isEmailVerified.value ? _ctx.$t("site.auth.email_verification.verified_badge") : _ctx.$t("site.auth.email_verification.unverified_badge"))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(isEmailVerified.value ? _ctx.$t("site.auth.email_verification.verified_badge") : _ctx.$t("site.auth.email_verification.unverified_badge")), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="text-xs font-mono text-gray-500 dark:text-gray-400 mt-0.5 truncate">${ssrInterpolate(unref(session).user.email)} \xB7 ID #${ssrInterpolate(unref(session).user.id)}</div></div></div>`);
        if (showResendEmailVerifyBtn.value) {
          _push(ssrRenderComponent(_component_UButton, {
            type: "button",
            size: "sm",
            color: "warning",
            variant: "soft",
            class: "rounded-xl shrink-0",
            loading: isSendingEmailVerify.value,
            disabled: isSendingEmailVerify.value || emailVerifyCooldown.value > 0,
            onClick: resendVerificationEmail
          }, {
            leading: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:paper-plane-tilt-bold",
                  class: "w-3.5 h-3.5"
                }, null, _parent2, _scopeId));
              } else {
                return [
                  createVNode(_component_UIcon, {
                    name: "ph:paper-plane-tilt-bold",
                    class: "w-3.5 h-3.5"
                  })
                ];
              }
            }),
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<span${_scopeId}>${ssrInterpolate(emailVerifyCooldown.value > 0 ? _ctx.$t("site.auth.email_verification.resend_cooldown", { seconds: emailVerifyCooldown.value }) : isSendingEmailVerify.value ? _ctx.$t("site.auth.email_verification.resending") : _ctx.$t("site.auth.email_verification.resend_btn"))}</span>`);
              } else {
                return [
                  createVNode("span", null, toDisplayString(emailVerifyCooldown.value > 0 ? _ctx.$t("site.auth.email_verification.resend_cooldown", { seconds: emailVerifyCooldown.value }) : isSendingEmailVerify.value ? _ctx.$t("site.auth.email_verification.resending") : _ctx.$t("site.auth.email_verification.resend_btn")), 1)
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
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_AccountDeletionPanel, null, null, _parent));
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("core/pages/user/account/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-BkWXo6AW.mjs.map
