import { a as useToast, b as useConfirm, aq as useFetch, e as _sfc_main$E, an as _sfc_main$u, _ as _sfc_main$z, g as _sfc_main$C, h as _sfc_main$w } from './server.mjs';
import { defineComponent, ref, computed, withAsyncContext, watch, mergeProps, unref, withCtx, createTextVNode, toDisplayString, isRef, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
import { iu as refundStatusColor, iv as isRefundEffectsComplete, ix as classifyRefundActionFeedback } from '../nitro/nitro.mjs';
import { u as useRefundLabels } from './useRefundLabels-BRSJs0qT.mjs';
import { u as useFormatTime } from './useFormatTime-BCbC7BD0.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "OrderRefundPanel",
  __ssrInlineRender: true,
  props: {
    orderId: {},
    payStatus: {},
    orderAmount: {},
    orderCurrency: {},
    admin: { type: Boolean },
    canEdit: { type: Boolean, default: true }
  },
  emits: ["updated"],
  async setup(__props, { emit: __emit }) {
    let __temp, __restore;
    const props = __props;
    const emit = __emit;
    const labels = useRefundLabels();
    const { formatDateTime } = useFormatTime();
    const toast = useToast();
    const { confirm } = useConfirm();
    const reason = ref("");
    const customAmount = ref("");
    const busy = ref(false);
    const url = computed(() => `/api/${props.admin ? "admin" : "users"}/orders/${encodeURIComponent(props.orderId)}/refund`);
    const { data, error, status, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      url,
      "$4oRhP53neQ"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    const refund = computed(() => {
      var _a, _b;
      return (_b = (_a = data.value) == null ? void 0 : _a.data) != null ? _b : null;
    });
    const maxRefundAmount = computed(() => {
      var _a, _b, _c, _d, _e, _f;
      const value = (_f = (_e = (_c = (_b = (_a = data.value) == null ? void 0 : _a.order) == null ? void 0 : _b.amount) != null ? _c : props.orderAmount) != null ? _e : (_d = refund.value) == null ? void 0 : _d.amount) != null ? _f : null;
      return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : null;
    });
    const refundCurrency = computed(() => {
      var _a, _b, _c;
      return String(((_b = (_a = data.value) == null ? void 0 : _a.order) == null ? void 0 : _b.currency) || props.orderCurrency || ((_c = refund.value) == null ? void 0 : _c.currency) || "").toUpperCase();
    });
    const isZeroDecimal = computed(() => ["JPY", "KRW"].includes(refundCurrency.value));
    const amountStep = computed(() => isZeroDecimal.value ? "1" : "0.01");
    const amountPlaceholderText = computed(() => {
      var _a;
      if (((_a = refund.value) == null ? void 0 : _a.status) === "failed") {
        return `${labels.value.retryAmountPlaceholder} (${refund.value.amount} ${refundCurrency.value})`;
      }
      return maxRefundAmount.value !== null ? `${labels.value.amountPlaceholder} (${maxRefundAmount.value} ${refundCurrency.value})` : labels.value.amountPlaceholder;
    });
    const parsedCustomAmount = computed(() => {
      var _a;
      const raw = String((_a = customAmount.value) != null ? _a : "").trim();
      if (!raw) return void 0;
      const num = Number(raw);
      return Number.isFinite(num) ? num : Number.NaN;
    });
    const customAmountInvalid = computed(() => {
      if (parsedCustomAmount.value === void 0) return false;
      const num = parsedCustomAmount.value;
      if (!Number.isFinite(num) || !(num > 0)) return true;
      const scale = isZeroDecimal.value ? 1 : 100;
      if (Math.abs(Math.round(num * scale) / scale - num) > 1e-6) return true;
      if (maxRefundAmount.value !== null && num > maxRefundAmount.value + 4e-3) return true;
      return false;
    });
    watch(() => props.orderId, () => {
      reason.value = "";
      customAmount.value = "";
    });
    async function act(action) {
      var _a, _b, _c, _d, _e, _f;
      if (busy.value) return;
      const target = url.value;
      const sendAmount = props.admin && ["refund", "approve", "retry"].includes(action) ? parsedCustomAmount.value : void 0;
      if (sendAmount !== void 0 && customAmountInvalid.value) return;
      if (["refund", "approve"].includes(action)) {
        const amountLine = maxRefundAmount.value !== null ? `${labels.value.refundingAmount}: ${sendAmount != null ? sendAmount : maxRefundAmount.value} ${refundCurrency.value} (${labels.value.orderTotal}: ${maxRefundAmount.value} ${refundCurrency.value})
` : "";
        if (!await confirm({ title: labels.value.confirm, description: `${amountLine}${labels.value.confirmHint}`, confirmColor: "error" })) return;
      }
      if (action === "retry") {
        const retryAmount = (_b = sendAmount != null ? sendAmount : (_a = refund.value) == null ? void 0 : _a.amount) != null ? _b : maxRefundAmount.value;
        const amountLine = retryAmount !== null && maxRefundAmount.value !== null ? `${labels.value.refundingAmount}: ${retryAmount} ${refundCurrency.value} (${labels.value.orderTotal}: ${maxRefundAmount.value} ${refundCurrency.value})
` : "";
        if (!await confirm({ title: labels.value.retryConfirm, description: `${amountLine}${labels.value.retryConfirmHint}`, confirmColor: "error" })) return;
      }
      busy.value = true;
      try {
        const body = props.admin ? { action, reason: reason.value.trim() || void 0, ...sendAmount !== void 0 ? { amount: sendAmount } : {} } : { reason: reason.value.trim() };
        let response;
        try {
          response = await $fetch(target, { method: "POST", body });
        } catch (error2) {
          const e = error2;
          if (((_d = (_c = e.data) == null ? void 0 : _c.data) == null ? void 0 : _d.code) !== "SUBSCRIPTION_REFUND_IMPACT") throw error2;
          if (!await confirm({ title: labels.value.confirm, description: `${labels.value.impact}
${JSON.stringify(e.data.data.impact)}`, confirmColor: "error" })) return;
          response = await $fetch(target, { method: "POST", body: { ...body, confirmSubscriptionImpact: true } });
        }
        customAmount.value = "";
        await refresh();
        emit("updated");
        const latest = (_e = response == null ? void 0 : response.data) != null ? _e : refund.value;
        const feedback = classifyRefundActionFeedback(action, latest);
        toast.add({
          title: labels.value[feedback.key],
          ...feedback.description ? { description: feedback.description } : {},
          color: feedback.tone
        });
      } catch (error2) {
        const e = error2;
        toast.add({ title: labels.value.error, description: (_f = e.data) == null ? void 0 : _f.message, color: "error" });
        await refresh();
      } finally {
        busy.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e, _f, _g;
      const _component_UButton = _sfc_main$E;
      const _component_UAlert = _sfc_main$u;
      const _component_UBadge = _sfc_main$z;
      const _component_UInput = _sfc_main$C;
      const _component_UTextarea = _sfc_main$w;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "rounded-xl border border-gray-200 dark:border-white/10 p-5 space-y-4" }, _attrs))}><div class="flex justify-between gap-3 items-center"><h3 class="font-semibold">${ssrInterpolate(unref(labels).title)}</h3>`);
      _push(ssrRenderComponent(_component_UButton, {
        size: "xs",
        color: "neutral",
        variant: "ghost",
        loading: unref(status) === "pending",
        onClick: ($event) => unref(refresh)()
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(labels).refresh)}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(labels).refresh), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><p class="text-sm text-gray-500">${ssrInterpolate(unref(labels).hint)}</p>`);
      if (unref(error)) {
        _push(ssrRenderComponent(_component_UAlert, {
          color: "error",
          title: unref(labels).error
        }, null, _parent));
      } else if (unref(refund)) {
        _push(`<!--[-->`);
        _push(ssrRenderComponent(_component_UBadge, {
          color: unref(refundStatusColor)(unref(refund))
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(labels)[unref(refund).status])}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(labels)[unref(refund).status]), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<p class="text-sm font-mono">${ssrInterpolate(unref(refund).id)} \xB7 ${ssrInterpolate(unref(refund).amount)} ${ssrInterpolate(unref(refund).currency)} `);
        if (unref(maxRefundAmount) !== null && unref(refund).amount < unref(maxRefundAmount) - 4e-3) {
          _push(`<span class="text-xs text-gray-500"> (${ssrInterpolate(unref(labels).orderTotal)}: ${ssrInterpolate(unref(maxRefundAmount))} ${ssrInterpolate(unref(refund).currency)}) </span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</p><p class="text-sm whitespace-pre-wrap">${ssrInterpolate(unref(refund).reason)}</p><p class="text-xs text-gray-500">${ssrInterpolate(unref(formatDateTime)(unref(refund).updatedAt))}</p>`);
        if (unref(refund).reviewNote) {
          _push(`<p class="text-sm">${ssrInterpolate(unref(labels).note)}: ${ssrInterpolate(unref(refund).reviewNote)}</p>`);
        } else {
          _push(`<!---->`);
        }
        if (__props.admin) {
          _push(`<!--[-->`);
          if (unref(refund).providerRefundId) {
            _push(`<p class="text-xs font-mono">${ssrInterpolate(unref(refund).providerRefundId)}</p>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(refund).lastError || unref(refund).effectsError) {
            _push(ssrRenderComponent(_component_UAlert, {
              color: unref(refund).status === "failed" || unref(refund).status === "unknown" ? "error" : "warning",
              title: unref(refund).status === "failed" ? unref(labels).failed : unref(refund).status === "unknown" ? unref(labels).unknown : unref(labels).followup,
              description: [unref(refund).lastError, unref(refund).effectsError].filter(Boolean).join(" \xB7 ")
            }, null, _parent));
          } else {
            _push(`<!---->`);
          }
          if (unref(refund).status === "succeeded") {
            _push(`<p class="text-sm">${ssrInterpolate(unref(isRefundEffectsComplete)(unref(refund)) ? unref(labels).complete : unref(labels).followup)}</p>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<!--]-->`);
        } else {
          _push(`<!---->`);
        }
        _push(`<!--]-->`);
      } else {
        _push(`<p class="text-sm text-gray-500">${ssrInterpolate(unref(labels).empty)}</p>`);
      }
      if (__props.canEdit && __props.admin && (!unref(refund) && __props.payStatus === "paid" || ((_a = unref(refund)) == null ? void 0 : _a.status) === "requested" || ((_b = unref(refund)) == null ? void 0 : _b.status) === "failed")) {
        _push(`<div class="space-y-1"><label class="block text-xs font-medium text-gray-600 dark:text-gray-300">${ssrInterpolate(unref(labels).amountLabel)} `);
        if (unref(maxRefundAmount) !== null) {
          _push(`<span class="font-mono text-gray-500"> (${ssrInterpolate(unref(labels).orderTotal)}: ${ssrInterpolate(unref(maxRefundAmount))} ${ssrInterpolate(unref(refundCurrency))}) </span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</label>`);
        _push(ssrRenderComponent(_component_UInput, {
          modelValue: unref(customAmount),
          "onUpdate:modelValue": ($event) => isRef(customAmount) ? customAmount.value = $event : null,
          type: "number",
          inputmode: "decimal",
          step: unref(amountStep),
          min: unref(amountStep),
          max: (_c = unref(maxRefundAmount)) != null ? _c : void 0,
          placeholder: unref(amountPlaceholderText),
          class: "w-full max-w-xs font-mono"
        }, null, _parent));
        if (unref(customAmountInvalid)) {
          _push(`<p class="text-xs text-red-500">${ssrInterpolate(unref(labels).amountInvalid)}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.canEdit && (!unref(refund) && __props.payStatus === "paid" || __props.admin && ((_d = unref(refund)) == null ? void 0 : _d.status) === "requested")) {
        _push(ssrRenderComponent(_component_UTextarea, {
          modelValue: unref(reason),
          "onUpdate:modelValue": ($event) => isRef(reason) ? reason.value = $event : null,
          placeholder: unref(labels).reason,
          maxlength: 500,
          class: "w-full"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      if (__props.canEdit && !unref(error) && unref(status) !== "pending") {
        _push(`<div class="flex flex-wrap gap-2">`);
        if (!__props.admin && !unref(refund) && __props.payStatus === "paid") {
          _push(ssrRenderComponent(_component_UButton, {
            loading: unref(busy),
            disabled: !unref(reason).trim(),
            onClick: ($event) => act("request")
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(labels).request)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(labels).request), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        if (__props.admin && (!unref(refund) && __props.payStatus === "paid" || ((_e = unref(refund)) == null ? void 0 : _e.status) === "requested")) {
          _push(ssrRenderComponent(_component_UButton, {
            color: "error",
            loading: unref(busy),
            disabled: !unref(refund) && !unref(reason).trim() || unref(customAmountInvalid),
            onClick: ($event) => act(unref(refund) ? "approve" : "refund")
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(labels).approve)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(labels).approve), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        if (__props.admin && ((_f = unref(refund)) == null ? void 0 : _f.status) === "requested") {
          _push(ssrRenderComponent(_component_UButton, {
            color: "neutral",
            loading: unref(busy),
            disabled: !unref(reason).trim(),
            onClick: ($event) => act("reject")
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(labels).reject)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(labels).reject), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        if (__props.admin && ((_g = unref(refund)) == null ? void 0 : _g.status) === "failed") {
          _push(ssrRenderComponent(_component_UButton, {
            color: "error",
            loading: unref(busy),
            disabled: unref(customAmountInvalid),
            onClick: ($event) => act("retry")
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(labels).retry)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(labels).retry), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        if (__props.admin && unref(refund) && ["processing", "unknown", "succeeded"].includes(unref(refund).status)) {
          _push(ssrRenderComponent(_component_UButton, {
            color: "neutral",
            loading: unref(busy),
            onClick: ($event) => act("reconcile")
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(labels).reconcile)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(labels).reconcile), 1)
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
      _push(`</section>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/OrderRefundPanel.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_4 = Object.assign(_sfc_main, { __name: "OrderRefundPanel" });

export { __nuxt_component_4 as _ };
//# sourceMappingURL=OrderRefundPanel-COuhVqHI.mjs.map
