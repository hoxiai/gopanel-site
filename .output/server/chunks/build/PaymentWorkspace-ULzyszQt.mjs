import { u as useI18n, a as useToast, ai as useRouter, bs as useRequestHeaders, n as _sfc_main$J, e as _sfc_main$E } from './server.mjs';
import { defineComponent, ref, computed, watch, mergeProps, unref, nextTick, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderAttr } from 'vue/server-renderer';
import { u as useLocaleRouter } from './useLocaleRouter-UBdtSMsn.mjs';
import { g as generateQrCodeSvg } from './qrcodeSvg-BjzdfNLt.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "PaymentWorkspace",
  __ssrInlineRender: true,
  props: {
    orderId: {},
    amount: {},
    currency: {},
    quantity: { default: 1 },
    closable: { type: Boolean, default: false },
    embedded: { type: Boolean, default: false },
    redirectOnSuccess: { type: Boolean, default: false },
    preferredMethodCode: {}
  },
  emits: ["close", "success", "methodChange", "quoteLoaded"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const { t, locale } = useI18n();
    const toast = useToast();
    useRouter();
    useLocaleRouter();
    const requestHeaders = useRequestHeaders(["cookie"]);
    const authoritativeAmount = ref(null);
    const authoritativeCurrency = ref("");
    const displayAmount = computed(() => {
      var _a;
      return (_a = authoritativeAmount.value) != null ? _a : props.amount;
    });
    const displayCurrency = computed(() => authoritativeCurrency.value || String(props.currency || "USD").trim().toUpperCase() || "USD");
    const formattedPayableAmount = computed(() => {
      const amount = Number(displayAmount.value || 0);
      try {
        return new Intl.NumberFormat(locale.value, {
          style: "currency",
          currency: displayCurrency.value
        }).format(amount);
      } catch {
        return `${displayCurrency.value} ${amount.toFixed(2)}`;
      }
    });
    const orderDiscountDetails = ref(null);
    const resolveDiscountDisplayAmounts = computed(() => {
      const details = orderDiscountDetails.value;
      if (!details || typeof details !== "object") {
        return { subtotal: 0, discount: 0, currency: displayCurrency.value };
      }
      const targetCurrency = displayCurrency.value;
      const detailsCurrency = String(details.currency || "").trim().toUpperCase();
      const baseCurrency = String(details.baseCurrency || "").trim().toUpperCase();
      const rate = Number(details.exchangeRate || 0);
      const payable = Number(displayAmount.value || 0);
      if ((!detailsCurrency || detailsCurrency === targetCurrency) && details.originalAmount !== void 0 && details.discountAmount !== void 0 && Number.isFinite(Number(details.originalAmount)) && Number.isFinite(Number(details.discountAmount))) {
        return {
          subtotal: Number(details.originalAmount),
          discount: Number(details.discountAmount),
          currency: targetCurrency
        };
      }
      const originalBase = Number(details.originalBaseAmount || 0);
      const discountBase = Number(details.discountBaseAmount || 0);
      if (baseCurrency && baseCurrency === targetCurrency) {
        return {
          subtotal: originalBase,
          discount: discountBase,
          currency: targetCurrency
        };
      }
      if (Number.isFinite(rate) && rate > 0) {
        const subtotal = Number((originalBase * rate).toFixed(2));
        const discount = Math.max(0, Number((subtotal - payable).toFixed(2)));
        return {
          subtotal,
          discount,
          currency: targetCurrency
        };
      }
      const combinedRate = Number(details.combinedDiscountRate || 1);
      if (Number.isFinite(combinedRate) && combinedRate > 0 && combinedRate < 1 && payable > 0) {
        const subtotal = Number((payable / combinedRate).toFixed(2));
        const discount = Math.max(0, Number((subtotal - payable).toFixed(2)));
        return {
          subtotal,
          discount,
          currency: targetCurrency
        };
      }
      const fallbackCurrency = baseCurrency || targetCurrency;
      return {
        subtotal: originalBase,
        discount: discountBase,
        currency: fallbackCurrency
      };
    });
    const hasOrderDiscount = computed(() => resolveDiscountDisplayAmounts.value.discount > 0);
    const formattedSubtotalAmount = computed(() => {
      const { subtotal: amount, currency } = resolveDiscountDisplayAmounts.value;
      try {
        return new Intl.NumberFormat(locale.value, {
          style: "currency",
          currency
        }).format(amount);
      } catch {
        return `${currency} ${amount.toFixed(2)}`;
      }
    });
    const formattedDiscountAmount = computed(() => {
      const { discount: amount, currency } = resolveDiscountDisplayAmounts.value;
      try {
        return new Intl.NumberFormat(locale.value, {
          style: "currency",
          currency
        }).format(amount);
      } catch {
        return `${currency} ${amount.toFixed(2)}`;
      }
    });
    const resolveMethodIcon = (code) => {
      const normalized = String(code || "").toLowerCase();
      if (normalized.includes("alipay") || normalized.includes("wechat") || normalized.includes("zpay") || normalized.includes("qixiang")) {
        return "ph:qr-code-duotone";
      }
      if (normalized.includes("crypto") || normalized.includes("nowpayments")) {
        return "ph:currency-btc-duotone";
      }
      if (normalized.includes("paypal")) {
        return "ph:wallet-duotone";
      }
      return "ph:credit-card-duotone";
    };
    const isFetchingPaymentInfo = ref(false);
    const availablePaymentMethods = ref([]);
    const selectedPaymentMethod = ref("");
    const paymentInfoContent = ref("");
    const qrCodePayload = ref("");
    const qrEmbedUrl = ref("");
    const qrCodeLink = ref("");
    const qrCodeHint = ref("");
    const activePanel = ref("details");
    const htmlContainer = ref(null);
    const injectedScripts = ref([]);
    const selectedMethod = computed(() => availablePaymentMethods.value.find((item) => item.code === selectedPaymentMethod.value) || null);
    const selectedMethodLabel = computed(() => {
      var _a;
      return ((_a = selectedMethod.value) == null ? void 0 : _a.name) || t("site.payment.workspaceSelectMethod");
    });
    const qrCodeImageUrl = computed(() => {
      if (!qrCodePayload.value) return "";
      try {
        const svg = generateQrCodeSvg(qrCodePayload.value, { size: 240, margin: 2 });
        if (!svg) return "";
        return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
      } catch {
        return "";
      }
    });
    const hasQrVisual = computed(() => Boolean(qrEmbedUrl.value || qrCodeImageUrl.value));
    const hasQrAndContent = computed(() => Boolean(hasQrVisual.value && paymentInfoContent.value));
    const clearInjectedScripts = () => {
      injectedScripts.value.forEach((script) => {
        if (script.parentNode) {
          script.parentNode.removeChild(script);
        }
      });
      injectedScripts.value = [];
    };
    const clearQrCodeState = () => {
      qrCodePayload.value = "";
      qrEmbedUrl.value = "";
      qrCodeLink.value = "";
      qrCodeHint.value = "";
    };
    const resetWorkspace = () => {
      clearInjectedScripts();
      clearQrCodeState();
      authoritativeAmount.value = null;
      authoritativeCurrency.value = "";
      orderDiscountDetails.value = null;
      availablePaymentMethods.value = [];
      selectedPaymentMethod.value = "";
      paymentInfoContent.value = "";
      isFetchingPaymentInfo.value = false;
      emit("methodChange", null);
    };
    const executeScripts = () => {
      htmlContainer.value;
      return;
    };
    const switchPaymentMethod = (code) => {
      selectedPaymentMethod.value = code;
      clearQrCodeState();
      activePanel.value = "details";
      const method = availablePaymentMethods.value.find((item) => item.code === code);
      if (!method) {
        emit("methodChange", null);
        return;
      }
      emit("methodChange", { code: method.code, name: method.name });
      paymentInfoContent.value = method.content;
      nextTick(() => {
        executeScripts();
      });
    };
    const fetchPaymentInfo = async (orderId) => {
      var _a, _b, _c, _d, _e, _f;
      isFetchingPaymentInfo.value = true;
      try {
        const res = await $fetch("/api/payments/info", {
          method: "POST",
          headers: requestHeaders,
          body: {
            orderId,
            locale: locale.value
          }
        });
        if ((res == null ? void 0 : res.code) !== 0) {
          throw new Error((res == null ? void 0 : res.message) || t("site.payment.workspaceLoadGatewayFailed"));
        }
        const methods = ((_a = res == null ? void 0 : res.data) == null ? void 0 : _a.methods) || [];
        const discountDetails = ((_b = res == null ? void 0 : res.data) == null ? void 0 : _b.discountDetails) || null;
        const resolvedAmount = Number((_d = (_c = res == null ? void 0 : res.data) == null ? void 0 : _c.amount) != null ? _d : props.amount);
        const resolvedCurrency = String(((_e = res == null ? void 0 : res.data) == null ? void 0 : _e.currency) || props.currency || "USD").trim().toUpperCase();
        orderDiscountDetails.value = discountDetails;
        authoritativeAmount.value = resolvedAmount;
        authoritativeCurrency.value = resolvedCurrency;
        availablePaymentMethods.value = methods;
        emit("quoteLoaded", {
          amount: resolvedAmount,
          currency: resolvedCurrency,
          discountDetails
        });
        if (methods.length > 0) {
          const preferred = methods.find((method) => method.code === props.preferredMethodCode);
          const firstMethod = preferred || methods[0];
          if (firstMethod) {
            switchPaymentMethod(firstMethod.code);
          }
        }
      } catch (error) {
        console.error("Failed to fetch payment info:", error);
        const errObj = error;
        toast.add({
          title: t("site.payment.workspaceNetworkError"),
          description: ((_f = errObj == null ? void 0 : errObj.data) == null ? void 0 : _f.message) || (errObj == null ? void 0 : errObj.message) || t("site.payment.workspaceLoadGatewayFailed"),
          color: "error"
        });
      } finally {
        isFetchingPaymentInfo.value = false;
      }
    };
    watch(
      () => props.orderId,
      async (orderId) => {
        resetWorkspace();
        if (!orderId) return;
        await fetchPaymentInfo(orderId);
      },
      { immediate: true }
    );
    watch(hasQrVisual, (value) => {
      if (value) {
        activePanel.value = "qr";
        return;
      }
      if (paymentInfoContent.value) {
        activePanel.value = "details";
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d;
      const _component_UIcon = _sfc_main$J;
      const _component_UButton = _sfc_main$E;
      if (__props.embedded) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "p-5 sm:p-7 lg:p-8" }, _attrs))} data-v-94dead90><div class="flex items-center justify-between gap-3 mb-5" data-v-94dead90><div class="flex items-center gap-2.5" data-v-94dead90><div class="w-9 h-9 rounded-xl bg-purple-500/10 dark:bg-purple-500/15 border border-purple-500/20 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0" data-v-94dead90>`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:credit-card-duotone",
          class: "w-5 h-5"
        }, null, _parent));
        _push(`</div><div data-v-94dead90><h2 class="text-base sm:text-lg font-bold text-gray-900 dark:text-white tracking-tight leading-snug" data-v-94dead90>${ssrInterpolate(availablePaymentMethods.value.length > 1 ? _ctx.$t("site.payment.workspaceSelectMethod") : _ctx.$t("site.payment.workspaceTitle"))}</h2></div></div></div>`);
        if (!isFetchingPaymentInfo.value && availablePaymentMethods.value.length > 1) {
          _push(`<div class="mb-6" data-v-94dead90><div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5" data-v-94dead90><!--[-->`);
          ssrRenderList(availablePaymentMethods.value, (method) => {
            _push(`<button type="button" class="${ssrRenderClass([
              "group/method relative flex items-center gap-3 rounded-2xl border px-3.5 py-3 text-left transition-all duration-200 cursor-pointer",
              selectedPaymentMethod.value === method.code ? "border-purple-600 dark:border-purple-500 bg-purple-500/[0.06] dark:bg-purple-500/[0.12] shadow-[0_2px_12px_rgba(147,51,234,0.10)]" : "border-gray-200/80 dark:border-white/[0.08] bg-gray-50/50 dark:bg-white/[0.02] hover:border-gray-300 dark:hover:border-white/20 hover:bg-white dark:hover:bg-white/[0.04]"
            ])}" data-v-94dead90><div class="w-9 h-9 rounded-xl bg-white dark:bg-white/[0.08] border border-gray-200/70 dark:border-white/10 flex items-center justify-center shrink-0 p-1.5 shadow-2xs" data-v-94dead90>`);
            if (method.iconUrl) {
              _push(`<img${ssrRenderAttr("src", method.iconUrl)}${ssrRenderAttr("alt", method.name)} class="w-full h-full object-contain" data-v-94dead90>`);
            } else {
              _push(ssrRenderComponent(_component_UIcon, {
                name: resolveMethodIcon(method.code),
                class: "w-5 h-5 text-gray-700 dark:text-zinc-200"
              }, null, _parent));
            }
            _push(`</div><div class="min-w-0 flex-1" data-v-94dead90><div class="flex items-center gap-1.5" data-v-94dead90><span class="${ssrRenderClass([selectedPaymentMethod.value === method.code ? "text-gray-900 dark:text-white" : "text-gray-700 dark:text-zinc-300 group-hover/method:text-gray-900 dark:group-hover/method:text-white", "truncate text-sm font-semibold transition-colors"])}" data-v-94dead90>${ssrInterpolate(method.name)}</span>`);
            if (method.recommendedByGeo) {
              _push(`<span class="shrink-0 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400" data-v-94dead90>${ssrInterpolate(unref(locale).startsWith("zh") ? "\u63A8\u8350" : "Best")}</span>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</div></div>`);
            if (selectedPaymentMethod.value === method.code) {
              _push(ssrRenderComponent(_component_UIcon, {
                name: "ph:check-circle-fill",
                class: "w-5 h-5 text-purple-600 dark:text-purple-400 shrink-0"
              }, null, _parent));
            } else {
              _push(`<span class="w-4 h-4 rounded-full border border-gray-300 dark:border-white/20 shrink-0 group-hover/method:border-gray-400 dark:group-hover/method:border-white/35 transition-colors" data-v-94dead90></span>`);
            }
            _push(`</button>`);
          });
          _push(`<!--]--></div></div>`);
        } else if (!isFetchingPaymentInfo.value && availablePaymentMethods.value.length === 1 && selectedMethod.value) {
          _push(`<div class="mb-5 flex items-center justify-between gap-3 rounded-2xl border border-purple-500/25 bg-purple-500/[0.04] dark:bg-purple-500/[0.08] px-4 py-3" data-v-94dead90><div class="flex items-center gap-3 min-w-0" data-v-94dead90><div class="w-8 h-8 rounded-xl bg-white dark:bg-white/[0.08] border border-gray-200/70 dark:border-white/10 flex items-center justify-center shrink-0 p-1.5" data-v-94dead90>`);
          if (selectedMethod.value.iconUrl) {
            _push(`<img${ssrRenderAttr("src", selectedMethod.value.iconUrl)}${ssrRenderAttr("alt", selectedMethod.value.name)} class="w-full h-full object-contain" data-v-94dead90>`);
          } else {
            _push(ssrRenderComponent(_component_UIcon, {
              name: resolveMethodIcon(selectedMethod.value.code),
              class: "w-4.5 h-4.5 text-purple-600 dark:text-purple-400"
            }, null, _parent));
          }
          _push(`</div><span class="text-sm font-semibold text-gray-900 dark:text-white truncate" data-v-94dead90>${ssrInterpolate(selectedMethod.value.name)}</span></div>`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:check-circle-fill",
            class: "w-5 h-5 text-purple-600 dark:text-purple-400 shrink-0"
          }, null, _parent));
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div id="payment-info-container" class="min-h-[200px] flex flex-col justify-center" data-v-94dead90>`);
        if (isFetchingPaymentInfo.value) {
          _push(`<div class="flex flex-col items-center justify-center py-14 gap-3 rounded-2xl border border-gray-200/70 dark:border-white/[0.06] bg-gray-50/50 dark:bg-white/[0.02]" data-v-94dead90>`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:spinner-gap-bold",
            class: "w-7 h-7 animate-spin text-purple-600 dark:text-purple-400"
          }, null, _parent));
          _push(`<p class="text-xs font-medium text-gray-500 dark:text-zinc-400" data-v-94dead90>${ssrInterpolate(_ctx.$t("site.payment.workspaceInitialisingGateway"))}</p></div>`);
        } else if (!paymentInfoContent.value && !hasQrVisual.value) {
          _push(`<div class="text-center py-12 px-6 rounded-2xl border border-dashed border-gray-200 dark:border-white/10 bg-gray-50/40 dark:bg-white/[0.01]" data-v-94dead90>`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:warning-circle-duotone",
            class: "w-9 h-9 text-gray-400 dark:text-zinc-500 mx-auto mb-2.5"
          }, null, _parent));
          _push(`<p class="text-gray-500 dark:text-zinc-400 text-sm font-medium" data-v-94dead90>${ssrInterpolate(_ctx.$t("site.payment.workspaceNoMethods"))}</p></div>`);
        } else if (hasQrAndContent.value) {
          _push(`<div class="space-y-3" data-v-94dead90><div class="md:hidden flex rounded-xl border border-gray-200/80 dark:border-white/10 bg-gray-100/80 dark:bg-white/[0.04] p-1" data-v-94dead90><button type="button" class="${ssrRenderClass([activePanel.value === "qr" ? "bg-white dark:bg-white/10 text-purple-600 dark:text-white shadow-xs font-semibold" : "text-gray-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white", "flex-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-all"])}" data-v-94dead90>${ssrInterpolate(_ctx.$t("site.payment.workspaceScanToPay"))}</button><button type="button" class="${ssrRenderClass([activePanel.value === "details" ? "bg-white dark:bg-white/10 text-purple-600 dark:text-white shadow-xs font-semibold" : "text-gray-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white", "flex-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-all"])}" data-v-94dead90>${ssrInterpolate(selectedMethodLabel.value)}</button></div><div class="${ssrRenderClass([qrEmbedUrl.value ? "md:grid-cols-[252px_minmax(0,1fr)]" : "md:grid-cols-[220px_minmax(0,1fr)]", "grid gap-4 items-stretch"])}" data-v-94dead90><section class="${ssrRenderClass([{ "max-md:hidden": activePanel.value !== "qr" }, "rounded-2xl border border-gray-200/80 dark:border-white/[0.08] bg-gray-50/70 dark:bg-white/[0.03] p-4 flex flex-col items-center justify-center text-center"])}" data-v-94dead90><p class="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-zinc-400" data-v-94dead90>${ssrInterpolate(_ctx.$t("site.payment.workspaceScanToPay"))}</p><div class="${ssrRenderClass([qrEmbedUrl.value ? "p-1.5" : "p-3", "rounded-2xl bg-white shadow-xs ring-1 ring-gray-200/80 overflow-hidden"])}" data-v-94dead90>`);
          if (qrEmbedUrl.value) {
            _push(`<iframe${ssrRenderAttr("src", qrEmbedUrl.value)}${ssrRenderAttr("title", _ctx.$t("site.payment.workspaceScanToPay"))} class="h-[210px] w-[210px] border-none overflow-hidden bg-white" scrolling="no" referrerpolicy="no-referrer" allow="payment" data-v-94dead90></iframe>`);
          } else if (qrCodeImageUrl.value) {
            _push(`<img${ssrRenderAttr("src", qrCodeImageUrl.value)}${ssrRenderAttr("alt", _ctx.$t("site.payment.workspaceScanToPay"))} class="h-36 w-36 object-contain" data-v-94dead90>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div><p class="mt-3 text-xs font-medium text-gray-700 dark:text-zinc-300 leading-relaxed" data-v-94dead90>${ssrInterpolate(qrCodeHint.value || _ctx.$t("site.payment.workspaceQrHint"))}</p>`);
          if (qrCodeLink.value) {
            _push(`<a${ssrRenderAttr("href", qrCodeLink.value)} target="_blank" rel="noopener noreferrer" class="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-purple-600 dark:text-purple-400 hover:text-purple-500 transition-colors" data-v-94dead90><span data-v-94dead90>${ssrInterpolate(_ctx.$t("site.payment.workspaceOpenPaymentLink"))}</span>`);
            _push(ssrRenderComponent(_component_UIcon, {
              name: "ph:arrow-up-right-bold",
              class: "w-3.5 h-3.5"
            }, null, _parent));
            _push(`</a>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</section><section class="${ssrRenderClass([{ "max-md:hidden": activePanel.value !== "details" }, "rounded-2xl border border-gray-200/80 dark:border-white/[0.08] bg-gray-50/50 dark:bg-white/[0.02] p-4 sm:p-5 flex flex-col justify-center"])}" data-v-94dead90><div class="payment-html-wrapper payment-html-panel payment-html-embedded w-full rounded-xl overflow-hidden" data-v-94dead90>${(_a = paymentInfoContent.value) != null ? _a : ""}</div></section></div></div>`);
        } else if (hasQrVisual.value) {
          _push(`<div class="rounded-2xl border border-gray-200/80 dark:border-white/[0.08] bg-gray-50/60 dark:bg-white/[0.02] p-6" data-v-94dead90><div class="flex flex-col items-center text-center" data-v-94dead90><p class="mb-2.5 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-zinc-400" data-v-94dead90>${ssrInterpolate(_ctx.$t("site.payment.workspaceScanToPay"))}</p><div class="${ssrRenderClass([qrEmbedUrl.value ? "p-1.5" : "p-3.5", "rounded-2xl bg-white shadow-xs ring-1 ring-gray-200/80 overflow-hidden"])}" data-v-94dead90>`);
          if (qrEmbedUrl.value) {
            _push(`<iframe${ssrRenderAttr("src", qrEmbedUrl.value)}${ssrRenderAttr("title", _ctx.$t("site.payment.workspaceScanToPay"))} class="h-[220px] w-[220px] border-none overflow-hidden bg-white" scrolling="no" referrerpolicy="no-referrer" allow="payment" data-v-94dead90></iframe>`);
          } else if (qrCodeImageUrl.value) {
            _push(`<img${ssrRenderAttr("src", qrCodeImageUrl.value)}${ssrRenderAttr("alt", _ctx.$t("site.payment.workspaceScanToPay"))} class="h-40 w-40 object-contain" data-v-94dead90>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div><p class="mt-3 text-xs sm:text-sm font-medium text-gray-700 dark:text-zinc-300 leading-relaxed" data-v-94dead90>${ssrInterpolate(qrCodeHint.value || _ctx.$t("site.payment.workspaceQrHint"))}</p>`);
          if (qrCodeLink.value) {
            _push(`<a${ssrRenderAttr("href", qrCodeLink.value)} target="_blank" rel="noopener noreferrer" class="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-purple-600 dark:text-purple-400 hover:text-purple-500 transition-colors" data-v-94dead90><span data-v-94dead90>${ssrInterpolate(_ctx.$t("site.payment.workspaceOpenPaymentLink"))}</span>`);
            _push(ssrRenderComponent(_component_UIcon, {
              name: "ph:arrow-up-right-bold",
              class: "w-3.5 h-3.5"
            }, null, _parent));
            _push(`</a>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div></div>`);
        } else if (paymentInfoContent.value) {
          _push(`<div class="rounded-2xl border border-gray-200/80 dark:border-white/[0.08] bg-gray-50/50 dark:bg-white/[0.02] p-5 sm:p-7" data-v-94dead90><div class="payment-html-wrapper payment-html-panel payment-html-embedded w-full overflow-hidden" data-v-94dead90>${(_b = paymentInfoContent.value) != null ? _b : ""}</div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="mt-5 pt-4 border-t border-gray-100 dark:border-white/[0.06] flex items-center justify-center gap-1.5 text-center" data-v-94dead90>`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:shield-check-duotone",
          class: "w-4 h-4 text-emerald-500 shrink-0"
        }, null, _parent));
        _push(`<p class="text-xs text-gray-500 dark:text-zinc-400" data-v-94dead90>${ssrInterpolate(_ctx.$t("site.payment.workspaceSecurityHint"))}</p></div></div>`);
      } else {
        _push(`<div${ssrRenderAttrs(mergeProps({
          class: ["relative overflow-hidden group", __props.closable ? "p-3.5 sm:p-5" : "p-4 sm:p-6 lg:p-7"]
        }, _attrs))} data-v-94dead90><div class="absolute -right-16 -top-16 w-48 h-48 bg-purple-600/5 rounded-full blur-[80px] pointer-events-none transition-colors duration-1000 group-hover:bg-purple-600/10" data-v-94dead90></div><div class="${ssrRenderClass([__props.closable ? "mb-3 sm:mb-4" : "mb-4 sm:mb-6", "relative z-10 flex items-center justify-between"])}" data-v-94dead90><div class="flex items-center gap-2.5 sm:gap-3" data-v-94dead90><div class="w-8 h-8 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400 shadow-xs border border-purple-500/20" data-v-94dead90>`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:credit-card-duotone",
          class: "w-4.5 h-4.5"
        }, null, _parent));
        _push(`</div><h3 class="text-base sm:text-lg font-bold text-gray-900 dark:text-white tracking-tight" data-v-94dead90>${ssrInterpolate(_ctx.$t("site.payment.workspaceTitle"))}</h3></div>`);
        if (__props.closable) {
          _push(ssrRenderComponent(_component_UButton, {
            color: "neutral",
            variant: "ghost",
            icon: "ph:x-bold",
            size: "xs",
            class: "rounded-lg text-gray-400 dark:text-white/30 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5 transition-colors p-1",
            onClick: ($event) => _ctx.$emit("close")
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="${ssrRenderClass([__props.closable ? "gap-3.5 sm:gap-4 md:grid-cols-[195px_minmax(0,1fr)]" : "gap-5 md:grid-cols-[220px_minmax(0,1fr)]", "grid relative z-10"])}" data-v-94dead90><aside class="md:sticky md:top-4 self-start" data-v-94dead90><div class="bg-gray-50/90 dark:bg-black/30 rounded-2xl p-3 sm:p-3.5 border border-gray-100 dark:border-white/5 shadow-xs relative z-10" data-v-94dead90><div class="flex justify-between items-end mb-2.5" data-v-94dead90><div data-v-94dead90><p class="text-[9px] font-semibold uppercase tracking-wider text-gray-400 dark:text-white/30 mb-0.5" data-v-94dead90>${ssrInterpolate(_ctx.$t("site.payment.workspaceTotalPayable"))}</p><p class="break-words text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white leading-tight tabular-nums" data-v-94dead90>${ssrInterpolate(formattedPayableAmount.value)}</p></div><div class="text-right shrink-0 ml-2" data-v-94dead90><p class="text-[9px] font-semibold uppercase tracking-wider text-gray-400 dark:text-white/30 mb-0.5" data-v-94dead90>${ssrInterpolate(_ctx.$t("site.payment.workspaceQuantity"))}</p><p class="text-xs sm:text-sm font-bold text-gray-600 dark:text-white/60" data-v-94dead90> x${ssrInterpolate(__props.quantity)}</p></div></div>`);
        if (orderDiscountDetails.value && hasOrderDiscount.value) {
          _push(`<div class="mb-2 pt-1.5 border-t border-gray-200/60 dark:border-white/5 text-[11px] space-y-0.5" data-v-94dead90><div class="flex justify-between text-gray-400 dark:text-white/40" data-v-94dead90><span data-v-94dead90>${ssrInterpolate(_ctx.$t("site.payment.workspaceSubtotal"))}</span><span class="line-through" data-v-94dead90>${ssrInterpolate(formattedSubtotalAmount.value)}</span></div><div class="flex justify-between text-emerald-600 dark:text-emerald-400 font-medium" data-v-94dead90><span data-v-94dead90>${ssrInterpolate(_ctx.$t("site.payment.workspaceDiscount"))}</span><span data-v-94dead90>-${ssrInterpolate(formattedDiscountAmount.value)}</span></div></div>`);
        } else {
          _push(`<!---->`);
        }
        if (availablePaymentMethods.value.length > 1) {
          _push(`<div class="h-px bg-gray-200/60 dark:bg-white/5 w-full" data-v-94dead90></div>`);
        } else {
          _push(`<!---->`);
        }
        if (availablePaymentMethods.value.length > 1) {
          _push(`<div class="mt-2.5" data-v-94dead90><label class="mb-1.5 ml-0.5 block text-[9px] font-semibold uppercase tracking-wider text-gray-400 dark:text-white/30" data-v-94dead90>${ssrInterpolate(_ctx.$t("site.payment.workspaceSelectMethod"))}</label><div class="grid grid-cols-2 gap-1.5 md:grid-cols-1" data-v-94dead90><!--[-->`);
          ssrRenderList(availablePaymentMethods.value, (method) => {
            _push(`<button type="button" class="${ssrRenderClass([
              "flex min-h-[34px] items-center justify-start gap-1.5 rounded-xl border px-2.5 py-1.5 text-left text-[11px] font-medium leading-none transition-all duration-200 cursor-pointer",
              selectedPaymentMethod.value === method.code ? "border-purple-600 dark:border-purple-500 bg-purple-500/10 text-purple-600 dark:text-purple-300 shadow-[0_2px_8px_rgba(147,51,234,0.12)] font-semibold" : "border-gray-200/80 dark:border-white/5 bg-white dark:bg-black/20 text-gray-500 dark:text-white/50 hover:border-purple-500/50 hover:text-gray-900 dark:hover:text-white hover:bg-white dark:hover:bg-white/5"
            ])}" data-v-94dead90>`);
            if (method.iconUrl) {
              _push(`<img${ssrRenderAttr("src", method.iconUrl)}${ssrRenderAttr("alt", method.name)} class="h-3.5 w-3.5 shrink-0 rounded-xs bg-white/90 p-0.5 object-contain" data-v-94dead90>`);
            } else {
              _push(ssrRenderComponent(_component_UIcon, {
                name: resolveMethodIcon(method.code),
                class: "h-3.5 w-3.5 shrink-0"
              }, null, _parent));
            }
            _push(`<span class="min-w-0 flex-1 truncate" data-v-94dead90>${ssrInterpolate(method.name)}</span>`);
            if (method.recommendedByGeo) {
              _push(`<span class="shrink-0 rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[9px] font-bold text-emerald-600 dark:text-emerald-400" data-v-94dead90>${ssrInterpolate(unref(locale).startsWith("zh") ? "\u63A8\u8350" : "Best")}</span>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</button>`);
          });
          _push(`<!--]--></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
        if (availablePaymentMethods.value.length <= 1 && selectedPaymentMethod.value) {
          _push(`<div class="mt-1.5 inline-flex max-w-full items-center gap-1 rounded-md bg-gray-100 dark:bg-white/5 px-2.5 py-0.5 text-[10px] font-medium text-gray-500 dark:text-white/40" data-v-94dead90>`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: resolveMethodIcon(selectedPaymentMethod.value),
            class: "h-3 w-3 shrink-0"
          }, null, _parent));
          _push(`<span class="min-w-0 truncate" data-v-94dead90>${ssrInterpolate(selectedMethodLabel.value)}</span></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</aside><div id="payment-info-container" class="min-h-[140px] flex flex-col justify-center" data-v-94dead90>`);
        if (isFetchingPaymentInfo.value) {
          _push(`<div class="flex flex-col items-center justify-center py-6 gap-2.5" data-v-94dead90>`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:spinner-gap-bold",
            class: "w-6 h-6 animate-spin text-purple-600 dark:text-purple-400"
          }, null, _parent));
          _push(`<p class="text-[9px] font-semibold uppercase tracking-widest text-gray-400 dark:text-white/30" data-v-94dead90>${ssrInterpolate(_ctx.$t("site.payment.workspaceInitialisingGateway"))}</p></div>`);
        } else if (!paymentInfoContent.value && !hasQrVisual.value) {
          _push(`<div class="text-center py-8 px-4 rounded-2xl border border-dashed border-gray-200 dark:border-white/10" data-v-94dead90>`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:warning-circle-duotone",
            class: "w-7 h-7 text-gray-300 dark:text-white/20 mx-auto mb-1.5"
          }, null, _parent));
          _push(`<p class="text-gray-400 dark:text-white/40 text-xs font-medium" data-v-94dead90>${ssrInterpolate(_ctx.$t("site.payment.workspaceNoMethods"))}</p></div>`);
        } else if (hasQrAndContent.value) {
          _push(`<div class="space-y-2.5" data-v-94dead90><div class="md:hidden flex rounded-xl border border-gray-100 dark:border-white/8 bg-gray-50 dark:bg-black/20 p-1" data-v-94dead90><button type="button" class="${ssrRenderClass([activePanel.value === "qr" ? "bg-white dark:bg-white/10 text-purple-600 dark:text-white shadow-xs font-semibold" : "text-gray-400 dark:text-white/40 hover:text-gray-900 dark:hover:text-white", "flex-1 rounded-lg px-2.5 py-1.5 text-xs font-medium tracking-wide transition-all"])}" data-v-94dead90>${ssrInterpolate(_ctx.$t("site.payment.workspaceScanToPay"))}</button><button type="button" class="${ssrRenderClass([activePanel.value === "details" ? "bg-white dark:bg-white/10 text-purple-600 dark:text-white shadow-xs font-semibold" : "text-gray-400 dark:text-white/40 hover:text-gray-900 dark:hover:text-white", "flex-1 rounded-lg px-2.5 py-1.5 text-xs font-medium tracking-wide transition-all"])}" data-v-94dead90>${ssrInterpolate(selectedMethodLabel.value)}</button></div><div class="${ssrRenderClass([qrEmbedUrl.value ? "md:grid-cols-[240px_minmax(0,1fr)]" : "md:grid-cols-[175px_minmax(0,1fr)]", "flex flex-col gap-2.5 md:grid"])}" data-v-94dead90><section class="${ssrRenderClass([{ "max-md:hidden": activePanel.value !== "qr" }, "rounded-2xl border border-gray-100 dark:border-white/10 bg-gray-50/70 dark:bg-black/30 p-2.5 shadow-xs"])}" data-v-94dead90><div class="flex flex-col items-center text-center" data-v-94dead90><p class="mb-1.5 text-[9px] font-semibold uppercase tracking-wider text-gray-400 dark:text-white/30" data-v-94dead90>${ssrInterpolate(_ctx.$t("site.payment.workspaceScanToPay"))}</p><div class="${ssrRenderClass([qrEmbedUrl.value ? "p-1.5" : "p-2", "rounded-xl bg-white shadow-xs ring-1 ring-gray-100 overflow-hidden"])}" data-v-94dead90>`);
          if (qrEmbedUrl.value) {
            _push(`<iframe${ssrRenderAttr("src", qrEmbedUrl.value)}${ssrRenderAttr("title", _ctx.$t("site.payment.workspaceScanToPay"))} class="h-[210px] w-[210px] border-none overflow-hidden bg-white" scrolling="no" referrerpolicy="no-referrer" allow="payment" data-v-94dead90></iframe>`);
          } else if (qrCodeImageUrl.value) {
            _push(`<img${ssrRenderAttr("src", qrCodeImageUrl.value)}${ssrRenderAttr("alt", _ctx.$t("site.payment.workspaceScanToPay"))} class="h-32 w-32 object-contain" data-v-94dead90>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div><p class="mt-1.5 text-[11px] font-medium text-gray-700 dark:text-white/80 leading-snug" data-v-94dead90>${ssrInterpolate(qrCodeHint.value || _ctx.$t("site.payment.workspaceQrHint"))}</p>`);
          if (qrCodeLink.value) {
            _push(`<a${ssrRenderAttr("href", qrCodeLink.value)} target="_blank" rel="noopener noreferrer" class="mt-1 text-[11px] font-semibold text-purple-600 dark:text-purple-400 transition-colors hover:text-purple-500" data-v-94dead90>${ssrInterpolate(_ctx.$t("site.payment.workspaceOpenPaymentLink"))}</a>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div></section><section class="${ssrRenderClass([{ "max-md:hidden": activePanel.value !== "details" }, "rounded-2xl border border-gray-100 dark:border-white/10 bg-gray-50/50 dark:bg-black/20 p-2.5 shadow-xs"])}" data-v-94dead90><div class="mb-1.5 flex items-center justify-between gap-2 px-1" data-v-94dead90><div class="min-w-0" data-v-94dead90><p class="text-[9px] font-semibold uppercase tracking-wider text-gray-400 dark:text-white/30" data-v-94dead90>${ssrInterpolate(selectedMethodLabel.value)}</p></div></div><div class="payment-html-wrapper payment-html-panel w-full rounded-xl overflow-hidden" data-v-94dead90>${(_c = paymentInfoContent.value) != null ? _c : ""}</div></section></div></div>`);
        } else if (hasQrVisual.value) {
          _push(`<div class="rounded-2xl border border-gray-100 dark:border-white/10 bg-gray-50/70 dark:bg-black/30 p-3.5 shadow-xs" data-v-94dead90><div class="flex flex-col items-center text-center" data-v-94dead90><p class="mb-1.5 text-[9px] font-semibold uppercase tracking-wider text-gray-400 dark:text-white/30" data-v-94dead90>${ssrInterpolate(_ctx.$t("site.payment.workspaceScanToPay"))}</p><div class="${ssrRenderClass([qrEmbedUrl.value ? "p-1.5" : "p-2.5", "rounded-xl bg-white shadow-xs ring-1 ring-gray-100 overflow-hidden"])}" data-v-94dead90>`);
          if (qrEmbedUrl.value) {
            _push(`<iframe${ssrRenderAttr("src", qrEmbedUrl.value)}${ssrRenderAttr("title", _ctx.$t("site.payment.workspaceScanToPay"))} class="h-[210px] w-[210px] border-none overflow-hidden bg-white" scrolling="no" referrerpolicy="no-referrer" allow="payment" data-v-94dead90></iframe>`);
          } else if (qrCodeImageUrl.value) {
            _push(`<img${ssrRenderAttr("src", qrCodeImageUrl.value)}${ssrRenderAttr("alt", _ctx.$t("site.payment.workspaceScanToPay"))} class="h-36 w-36 object-contain" data-v-94dead90>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div><p class="mt-2 text-xs font-medium text-gray-700 dark:text-white/80 leading-snug" data-v-94dead90>${ssrInterpolate(qrCodeHint.value || _ctx.$t("site.payment.workspaceQrHint"))}</p>`);
          if (qrCodeLink.value) {
            _push(`<a${ssrRenderAttr("href", qrCodeLink.value)} target="_blank" rel="noopener noreferrer" class="mt-1.5 text-xs font-semibold text-purple-600 dark:text-purple-400 transition-colors hover:text-purple-500" data-v-94dead90>${ssrInterpolate(_ctx.$t("site.payment.workspaceOpenPaymentLink"))}</a>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div></div>`);
        } else if (paymentInfoContent.value) {
          _push(`<div class="rounded-2xl border border-gray-100 dark:border-white/[0.08] bg-gray-50/50 dark:bg-white/[0.02] p-3" data-v-94dead90><div class="payment-html-wrapper payment-html-panel w-full rounded-xl overflow-hidden" data-v-94dead90>${(_d = paymentInfoContent.value) != null ? _d : ""}</div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div><div class="relative z-10 mt-3 sm:mt-4 text-center" data-v-94dead90><p class="px-2 text-[9px] sm:text-[10px] leading-4 text-gray-400 dark:text-white/30" data-v-94dead90>${ssrInterpolate(_ctx.$t("site.payment.workspaceSecurityHint"))}</p></div></div>`);
      }
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/PaymentWorkspace.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_1 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main, [["__scopeId", "data-v-94dead90"]]), { __name: "PaymentWorkspace" });

export { __nuxt_component_1 as _ };
//# sourceMappingURL=PaymentWorkspace-ULzyszQt.mjs.map
