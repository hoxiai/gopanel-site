import { i as _sfc_main$x, a as useToast, ai as useRouter, d as useSettings, bo as useCustomerAuth, u as useI18n, bs as useRequestHeaders } from './server.mjs';
import { _ as __nuxt_component_1 } from './PaymentWorkspace-ULzyszQt.mjs';
import { defineComponent, computed, unref, isRef, withCtx, openBlock, createBlock, createCommentVNode, ref, useSSRContext } from 'vue';
import { ssrRenderSlot, ssrRenderComponent } from 'vue/server-renderer';
import { u as useLocaleRouter } from './useLocaleRouter-UBdtSMsn.mjs';
import { useRoute, useRouter as useRouter$1 } from 'vue-router';

const useAuthRedirect = () => {
  const route = useRoute();
  const router = useRouter$1();
  const { localePath } = useLocaleRouter();
  const navigateToLogin = () => {
    if (route.path.includes("/auth/login")) {
      return;
    }
    router.push({
      path: localePath("/auth/login"),
      query: { redirect: route.fullPath }
    });
  };
  return {
    navigateToLogin
  };
};
const useCheckout = () => {
  const toast = useToast();
  const router = useRouter();
  const { navigateToLogin } = useAuthRedirect();
  const { getSetting } = useSettings();
  const { loggedIn } = useCustomerAuth();
  const { localePath } = useLocaleRouter();
  const { locale, t } = useI18n();
  const isCreatingOrder = ref(false);
  const isOrderModalOpen = ref(false);
  const orderId = ref(null);
  const orderAmount = ref(0);
  const orderCurrency = ref("USD");
  const handleFreeOrderSuccess = (targetOrderId) => {
    orderId.value = targetOrderId;
    isCreatingOrder.value = false;
    isOrderModalOpen.value = false;
    toast.add({
      title: t("site.payment.checkoutToastSuccessTitle"),
      description: t("site.payment.checkoutToastSuccessDescription", { orderId: targetOrderId }),
      color: "success",
      icon: "ph:check-circle-bold"
    });
    router.push(localePath(`/callback/${targetOrderId}`));
  };
  const completeFreeOrder = async (targetOrderId) => {
    var _a;
    try {
      isCreatingOrder.value = true;
      const res = await $fetch("/api/orders/complete-free", {
        method: "POST",
        body: { orderId: targetOrderId }
      });
      if ((res == null ? void 0 : res.code) === 0) {
        handleFreeOrderSuccess(targetOrderId);
        return true;
      }
      throw new Error((res == null ? void 0 : res.message) || t("site.payment.checkoutToastFailedCompleteFree"));
    } catch (e) {
      toast.add({
        title: t("site.payment.checkoutToastFailedTitle"),
        description: e.message || ((_a = e.data) == null ? void 0 : _a.message) || t("site.payment.checkoutToastFailedCompleteFree"),
        color: "error"
      });
      return false;
    } finally {
      if (isCreatingOrder.value) isCreatingOrder.value = false;
    }
  };
  const openCheckoutModal = async (productId, quantity, metaData) => {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    const allowGuestCheckout = getSetting("allow_guest_checkout", "true") === "true";
    if (!allowGuestCheckout && !loggedIn.value) {
      toast.add({
        title: t("site.payment.checkoutAuthRequiredTitle"),
        description: t("site.payment.checkoutAuthRequiredDescription"),
        color: "warning",
        icon: "ph:lock-key-bold"
      });
      navigateToLogin();
      return;
    }
    if (isCreatingOrder.value) return;
    isCreatingOrder.value = true;
    try {
      const res = await $fetch("/api/orders/checkout", {
        method: "POST",
        body: {
          metaData,
          locale: locale.value,
          items: [
            {
              productId,
              productNum: quantity
            }
          ]
        }
      });
      if (res && res.code === 0) {
        const newOrderId = ((_a = res.data) == null ? void 0 : _a.id) || "";
        const amount = Number((_c = (_b = res.data) == null ? void 0 : _b.amount) != null ? _c : 0);
        orderAmount.value = amount;
        orderCurrency.value = String(((_d = res.data) == null ? void 0 : _d.currency) || "USD").toUpperCase();
        const isFreeOrder = Boolean((_e = res.data) == null ? void 0 : _e.isFreeOrder) || amount <= 0;
        if (isFreeOrder && newOrderId) {
          handleFreeOrderSuccess(newOrderId);
          return;
        }
        orderId.value = newOrderId;
        isOrderModalOpen.value = true;
      } else {
        const errMsg = (res == null ? void 0 : res.message) || t("site.payment.checkoutToastFailedCreateOrder");
        const isAuthError = (res == null ? void 0 : res.code) === 401 || (res == null ? void 0 : res.authRequired) || /登录|游客|guest|log in/i.test(errMsg);
        if (isAuthError) {
          toast.add({
            title: t("site.payment.checkoutAuthRequiredTitle"),
            description: errMsg,
            color: "warning",
            icon: "ph:lock-key-bold"
          });
          navigateToLogin();
          return;
        }
        throw new Error(errMsg);
      }
    } catch (e) {
      const errMsg = e.message || ((_f = e.data) == null ? void 0 : _f.message) || t("site.payment.checkoutToastFailedInitTransaction");
      const isAuthError = (e == null ? void 0 : e.statusCode) === 401 || ((_g = e == null ? void 0 : e.data) == null ? void 0 : _g.code) === 401 || ((_h = e == null ? void 0 : e.data) == null ? void 0 : _h.authRequired) || /登录|游客|guest|log in/i.test(errMsg);
      if (isAuthError) {
        toast.add({
          title: t("site.payment.checkoutAuthRequiredTitle"),
          description: errMsg,
          color: "warning",
          icon: "ph:lock-key-bold"
        });
        navigateToLogin();
      } else {
        toast.add({
          title: t("site.payment.checkoutToastFailedTitle"),
          description: errMsg,
          color: "error"
        });
      }
    } finally {
      if (isCreatingOrder.value) {
        isCreatingOrder.value = false;
      }
    }
  };
  const continuePayment = async (targetOrderId) => {
    var _a;
    const allowGuestCheckout = getSetting("allow_guest_checkout", "true") === "true";
    if (!allowGuestCheckout && !loggedIn.value) {
      toast.add({
        title: t("site.payment.checkoutAuthRequiredTitle"),
        description: t("site.payment.checkoutAuthRequiredDescription"),
        color: "warning",
        icon: "ph:lock-key-bold"
      });
      navigateToLogin();
      return;
    }
    if (targetOrderId) {
      orderId.value = targetOrderId;
    }
    if (!orderId.value) {
      toast.add({
        title: t("site.payment.checkoutOrderIdRequiredTitle"),
        description: t("site.payment.checkoutOrderIdRequiredDescription"),
        color: "error"
      });
      return;
    }
    try {
      isCreatingOrder.value = true;
      const detail = await $fetch("/api/orders/detail", {
        query: { orderId: orderId.value },
        headers: false ? useRequestHeaders(["cookie"]) : void 0
      });
      const amount = Number((_a = detail == null ? void 0 : detail.amount) != null ? _a : 0);
      orderAmount.value = amount;
      orderCurrency.value = String((detail == null ? void 0 : detail.currency) || "USD").toUpperCase();
      const payStatus = String((detail == null ? void 0 : detail.payStatus) || (detail == null ? void 0 : detail.status) || "");
      if (amount <= 0 && (payStatus === "pending" || payStatus === "")) {
        await completeFreeOrder(orderId.value);
        return;
      }
      if (amount <= 0 && (payStatus === "paid" || payStatus === "delivered")) {
        handleFreeOrderSuccess(orderId.value);
        return;
      }
    } catch (e) {
      console.warn("[useCheckout] continuePayment pre-check failed, fallback to modal:", e);
    } finally {
      if (isCreatingOrder.value) isCreatingOrder.value = false;
    }
    isOrderModalOpen.value = true;
  };
  const closeCheckoutModal = () => {
    isOrderModalOpen.value = false;
    isCreatingOrder.value = false;
  };
  return {
    isCreatingOrder,
    isOrderModalOpen,
    orderId,
    orderAmount,
    orderCurrency,
    openCheckoutModal,
    closeCheckoutModal,
    continuePayment,
    completeFreeOrder,
    handleFreeOrderSuccess
  };
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "PaymentModal",
  __ssrInlineRender: true,
  props: {
    productId: {},
    quantity: {},
    amount: {},
    orderId: {},
    metaData: {},
    preferredMethodCode: {}
  },
  setup(__props, { expose: __expose }) {
    const props = __props;
    const {
      isCreatingOrder,
      isOrderModalOpen,
      openCheckoutModal,
      closeCheckoutModal,
      continuePayment,
      orderId: checkoutOrderId,
      orderAmount,
      orderCurrency
    } = useCheckout();
    const activeOrderId = computed(() => checkoutOrderId.value || props.orderId || "");
    const activeAmount = computed(() => checkoutOrderId.value ? orderAmount.value : props.amount);
    const activeCurrency = computed(() => checkoutOrderId.value ? orderCurrency.value : "");
    const handleOpen = () => {
      if (props.productId && props.quantity) {
        openCheckoutModal(props.productId, props.quantity, props.metaData);
      } else if (props.orderId) {
        continuePayment(props.orderId);
      }
    };
    const handlePaymentSuccess = () => {
      closeCheckoutModal();
    };
    __expose({
      open: handleOpen,
      close: closeCheckoutModal
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UModal = _sfc_main$x;
      const _component_PaymentWorkspace = __nuxt_component_1;
      _push(`<!--[-->`);
      ssrRenderSlot(_ctx.$slots, "trigger", {
        loading: unref(isCreatingOrder),
        open: handleOpen
      }, null, _push, _parent);
      _push(ssrRenderComponent(_component_UModal, {
        open: unref(isOrderModalOpen),
        "onUpdate:open": ($event) => isRef(isOrderModalOpen) ? isOrderModalOpen.value = $event : null,
        scrollable: "",
        ui: {
          content: "w-[calc(100vw-1rem)] max-w-2xl sm:max-w-3xl sm:w-[calc(100vw-2rem)] bg-white dark:bg-[#1a1a1e] border border-gray-200 dark:border-white/10 rounded-2xl sm:rounded-3xl shadow-2xl dark:shadow-[0_24px_60px_rgba(0,0,0,0.8)] overflow-hidden"
        }
      }, {
        content: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (activeOrderId.value) {
              _push2(ssrRenderComponent(_component_PaymentWorkspace, {
                "order-id": activeOrderId.value,
                amount: activeAmount.value,
                currency: activeCurrency.value,
                quantity: __props.quantity,
                "preferred-method-code": __props.preferredMethodCode,
                closable: "",
                onClose: unref(closeCheckoutModal),
                onSuccess: handlePaymentSuccess
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              activeOrderId.value ? (openBlock(), createBlock(_component_PaymentWorkspace, {
                key: 0,
                "order-id": activeOrderId.value,
                amount: activeAmount.value,
                currency: activeCurrency.value,
                quantity: __props.quantity,
                "preferred-method-code": __props.preferredMethodCode,
                closable: "",
                onClose: unref(closeCheckoutModal),
                onSuccess: handlePaymentSuccess
              }, null, 8, ["order-id", "amount", "currency", "quantity", "preferred-method-code", "onClose"])) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/PaymentModal.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_5 = Object.assign(_sfc_main, { __name: "PaymentModal" });

export { __nuxt_component_5 as _ };
//# sourceMappingURL=PaymentModal-D-LVCt9_.mjs.map
