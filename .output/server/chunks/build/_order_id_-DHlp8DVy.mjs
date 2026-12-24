import { u as useI18n, a as useToast, bi as useEffectiveTheme, d as useSettings, av as useRoute, bj as resolveSiteBrandName, br as resolveSiteBrandLogo, bl as hasFixedThemeBrand, az as useHead, aq as useFetch, bs as useRequestHeaders, a0 as navigateTo, n as _sfc_main$J, aj as __nuxt_component_3$2, e as _sfc_main$E, _ as _sfc_main$z } from './server.mjs';
import { _ as __nuxt_component_1 } from './SiteLogo-D0E3lSYJ.mjs';
import { _ as __nuxt_component_1$1 } from './PaymentWorkspace-ULzyszQt.mjs';
import { defineComponent, computed, withAsyncContext, ref, watch, mergeProps, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderComponent, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
import { u as useLocaleRouter } from './useLocaleRouter-UBdtSMsn.mjs';
import { u as useFormatTime } from './useFormatTime-BCbC7BD0.mjs';
import { u as useLocaleCurrency } from './useLocaleCurrency-TRv5QG2A.mjs';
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
import './qrcodeSvg-BjzdfNLt.mjs';
import './_plugin-vue_export-helper-1tPrXgE0.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  ...{ layout: false },
  __name: "[order_id]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t, locale } = useI18n();
    useToast();
    const { localePath } = useLocaleRouter();
    const { formatDateTime } = useFormatTime();
    const effectiveTheme = useEffectiveTheme();
    const { settings } = useSettings();
    const { baseCurrency, currency: localeCurrency, convertAmount } = useLocaleCurrency();
    const route = useRoute();
    const orderId = Array.isArray(route.params.slug) ? route.params.slug[1] : route.params.order_id;
    const siteName = computed(() => resolveSiteBrandName(settings.value, locale.value, effectiveTheme.value, "Checkout"));
    const siteLogo = computed(() => resolveSiteBrandLogo(settings.value, locale.value, effectiveTheme.value));
    const checkoutFaviconHref = computed(() => {
      if (!hasFixedThemeBrand(effectiveTheme.value)) return "";
      const raw = siteLogo.value.trim();
      return !/[<>\s]/.test(raw) && (/^https?:\/\//i.test(raw) || raw.startsWith("/")) ? raw : "";
    });
    useHead(() => ({
      title: `${t("site.payment.checkoutPageTitle")} - ${siteName.value}`,
      ...checkoutFaviconHref.value ? { link: [{ key: "apay-site-favicon", rel: "icon", href: checkoutFaviconHref.value }] } : {},
      meta: [
        {
          name: "description",
          content: t("site.payment.checkoutPageDescription")
        }
      ]
    }));
    const {
      data: order,
      status,
      error: fetchError
    } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      "/api/orders/detail",
      {
        headers: useRequestHeaders(["cookie"]),
        lazy: true,
        query: { orderId }
      },
      "$Ew-Rd7HrTp"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    const pending = computed(() => status.value === "pending");
    const isCompletingFree = ref(false);
    const activeSelectedMethodName = ref("");
    const workspaceQuote = ref(null);
    const copiedOrderId = ref(false);
    const handleMethodChange = (method) => {
      activeSelectedMethodName.value = (method == null ? void 0 : method.name) || "";
    };
    const handleQuoteLoaded = (payload) => {
      workspaceQuote.value = payload;
    };
    const orderMetaData = computed(() => {
      var _a;
      const value = (_a = order.value) == null ? void 0 : _a.metaData;
      if (!value) return {};
      if (typeof value === "object" && !Array.isArray(value)) return value;
      try {
        const parsed = JSON.parse(String(value));
        return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
      } catch {
        return {};
      }
    });
    const externalCancelUrl = computed(() => {
      var _a, _b;
      const raw = (_b = (_a = orderMetaData.value) == null ? void 0 : _a.checkoutBridge) == null ? void 0 : _b.cancelUrl;
      return typeof raw === "string" && /^https?:\/\//i.test(raw.trim()) ? raw.trim() : "";
    });
    const resolvedProductType = computed(() => {
      var _a, _b, _c, _d, _e;
      const direct = String(((_a = order.value) == null ? void 0 : _a.productType) || "").trim().toLowerCase();
      if (direct) return direct;
      const bridgeType = String(((_d = (_c = (_b = orderMetaData.value) == null ? void 0 : _b.checkoutBridge) == null ? void 0 : _c.attach) == null ? void 0 : _d.businessType) || "").trim().toLowerCase();
      if (bridgeType) return bridgeType;
      const prefix = String(((_e = order.value) == null ? void 0 : _e.id) || orderId || "").slice(0, 2).toUpperCase();
      if (prefix === "SU") return "subscription";
      if (prefix === "TU") return "topup";
      if (prefix === "KE") return "key";
      if (prefix === "FI") return "file";
      if (prefix === "SE") return "service";
      return "";
    });
    const resolvedProductName = computed(() => {
      var _a, _b, _c, _d, _e;
      return ((_a = order.value) == null ? void 0 : _a.productName) || ((_d = (_c = (_b = orderMetaData.value) == null ? void 0 : _b.checkoutBridge) == null ? void 0 : _c.attach) == null ? void 0 : _d.productName) || t("site.payment.orderTitle", { orderId: ((_e = order.value) == null ? void 0 : _e.id) || orderId });
    });
    const resolvedProductImageUrl = computed(() => {
      var _a, _b, _c, _d;
      return ((_a = order.value) == null ? void 0 : _a.productImageUrl) || ((_d = (_c = (_b = orderMetaData.value) == null ? void 0 : _b.checkoutBridge) == null ? void 0 : _c.attach) == null ? void 0 : _d.productImageUrl) || "";
    });
    const orderQuantity = computed(() => {
      var _a, _b, _c, _d, _e, _f;
      const qty = Number(
        (_f = (_e = (_a = orderMetaData.value) == null ? void 0 : _a.order_quantity) != null ? _e : (_d = (_c = (_b = orderMetaData.value) == null ? void 0 : _b.checkoutBridge) == null ? void 0 : _c.attach) == null ? void 0 : _d.quantity) != null ? _f : 1
      );
      return Number.isFinite(qty) && qty > 0 ? Math.floor(qty) : 1;
    });
    const productVisual = computed(() => {
      const type = resolvedProductType.value;
      if (type === "subscription") {
        return {
          icon: "ph:crown-simple-duotone",
          iconClass: "text-purple-600 dark:text-purple-400",
          tileClass: "bg-purple-500/10 border-purple-500/20"
        };
      }
      if (type === "topup") {
        return {
          icon: "ph:wallet-duotone",
          iconClass: "text-emerald-600 dark:text-emerald-400",
          tileClass: "bg-emerald-500/10 border-emerald-500/20"
        };
      }
      if (type === "key") {
        return {
          icon: "ph:key-duotone",
          iconClass: "text-amber-600 dark:text-amber-400",
          tileClass: "bg-amber-500/10 border-amber-500/20"
        };
      }
      if (type === "file") {
        return {
          icon: "ph:file-arrow-down-duotone",
          iconClass: "text-blue-600 dark:text-blue-400",
          tileClass: "bg-blue-500/10 border-blue-500/20"
        };
      }
      if (type === "service") {
        return {
          icon: "ph:sparkle-duotone",
          iconClass: "text-pink-600 dark:text-pink-400",
          tileClass: "bg-pink-500/10 border-pink-500/20"
        };
      }
      return {
        icon: "ph:cube-duotone",
        iconClass: "text-purple-600 dark:text-purple-400",
        tileClass: "bg-purple-500/10 border-purple-500/20"
      };
    });
    const statusBadgeColor = computed(() => {
      var _a, _b;
      const s = String(((_a = order.value) == null ? void 0 : _a.payStatus) || ((_b = order.value) == null ? void 0 : _b.status) || "").toLowerCase();
      if (s === "paid" || s === "delivered" || s === "active") return "success";
      if (s === "pending") return "warning";
      if (s === "failed" || s === "expired") return "error";
      return "neutral";
    });
    const displayContactEmail = computed(() => {
      var _a;
      const email = String(((_a = order.value) == null ? void 0 : _a.contactEmail) || "").trim();
      if (!email || email.endsWith("@example.com")) return "";
      return email;
    });
    const displayPayMethod = computed(() => {
      var _a;
      if (activeSelectedMethodName.value) return activeSelectedMethodName.value;
      const raw = String(((_a = order.value) == null ? void 0 : _a.payMethod) || "").trim();
      if (!raw || raw.toLowerCase() === "none") return "";
      return raw;
    });
    const usesLegacyBaseAmount = computed(() => {
      var _a;
      if (orderMetaData.value.currencySnapshot) return false;
      return String(((_a = order.value) == null ? void 0 : _a.currency) || "").trim().toUpperCase() === baseCurrency.value;
    });
    const paymentAmount = computed(() => {
      var _a, _b;
      return usesLegacyBaseAmount.value ? convertAmount((_a = order.value) == null ? void 0 : _a.amount) : Number(((_b = order.value) == null ? void 0 : _b.amount) || 0);
    });
    const paymentCurrency = computed(() => {
      var _a;
      return usesLegacyBaseAmount.value ? localeCurrency.value : String(((_a = order.value) == null ? void 0 : _a.currency) || "USD").trim().toUpperCase();
    });
    const effectiveAmount = computed(() => {
      var _a, _b;
      return (_b = (_a = workspaceQuote.value) == null ? void 0 : _a.amount) != null ? _b : paymentAmount.value;
    });
    const effectiveCurrency = computed(() => {
      var _a;
      return ((_a = workspaceQuote.value) == null ? void 0 : _a.currency) || paymentCurrency.value;
    });
    const formatCurrencyValue = (amount, currency) => {
      try {
        return new Intl.NumberFormat(locale.value, {
          style: "currency",
          currency
        }).format(amount);
      } catch {
        return `${currency} ${amount.toFixed(2)}`;
      }
    };
    const formattedPaymentAmount = computed(() => formatCurrencyValue(effectiveAmount.value, effectiveCurrency.value));
    const discountSummary = computed(() => {
      var _a, _b, _c, _d;
      const details = ((_a = workspaceQuote.value) == null ? void 0 : _a.discountDetails) || ((_b = orderMetaData.value) == null ? void 0 : _b.discountDetails) || ((_d = (_c = orderMetaData.value) == null ? void 0 : _c.currencySnapshot) == null ? void 0 : _d.discountDetails) || null;
      if (!details || typeof details !== "object") {
        return { hasDiscount: false, formattedSubtotal: "", formattedDiscount: "" };
      }
      const targetCurrency = effectiveCurrency.value;
      const detailsCurrency = String(details.currency || "").trim().toUpperCase();
      const detailsBaseCurrency = String(details.baseCurrency || "").trim().toUpperCase();
      const rate = Number(details.exchangeRate || 0);
      const payable = Number(effectiveAmount.value || 0);
      let subtotal = 0;
      let discount = 0;
      let currency = targetCurrency;
      if ((!detailsCurrency || detailsCurrency === targetCurrency) && details.originalAmount !== void 0 && details.discountAmount !== void 0 && Number.isFinite(Number(details.originalAmount)) && Number.isFinite(Number(details.discountAmount))) {
        subtotal = Number(details.originalAmount);
        discount = Number(details.discountAmount);
      } else if (detailsBaseCurrency && detailsBaseCurrency === targetCurrency) {
        subtotal = Number(details.originalBaseAmount || 0);
        discount = Number(details.discountBaseAmount || 0);
      } else if (Number.isFinite(rate) && rate > 0) {
        subtotal = Number((Number(details.originalBaseAmount || 0) * rate).toFixed(2));
        discount = Math.max(0, Number((subtotal - payable).toFixed(2)));
      } else {
        const combinedRate = Number(details.combinedDiscountRate || 1);
        if (Number.isFinite(combinedRate) && combinedRate > 0 && combinedRate < 1 && payable > 0) {
          subtotal = Number((payable / combinedRate).toFixed(2));
          discount = Math.max(0, Number((subtotal - payable).toFixed(2)));
        } else {
          subtotal = Number(details.originalBaseAmount || 0);
          discount = Number(details.discountBaseAmount || 0);
          currency = detailsBaseCurrency || targetCurrency;
        }
      }
      if (!(discount > 0)) {
        return { hasDiscount: false, formattedSubtotal: "", formattedDiscount: "" };
      }
      return {
        hasDiscount: true,
        formattedSubtotal: formatCurrencyValue(subtotal, currency),
        formattedDiscount: formatCurrencyValue(discount, currency)
      };
    });
    const tryCompleteFreeOrder = async () => {
      var _a;
      const currentOrder = order.value;
      if (!currentOrder || isCompletingFree.value) return;
      const amount = Number((_a = currentOrder.amount) != null ? _a : 0);
      const payStatus = String(currentOrder.payStatus || currentOrder.status || "");
      if (amount > 0) return;
      if (payStatus === "paid" || payStatus === "delivered") {
        await navigateTo(localePath(`/callback/${currentOrder.id}`), { replace: true });
        return;
      }
      if (payStatus !== "pending" && payStatus !== "") return;
      isCompletingFree.value = true;
      try {
        const res = await $fetch("/api/orders/complete-free", {
          method: "POST",
          body: { orderId: currentOrder.id }
        });
        if ((res == null ? void 0 : res.code) === 0) {
          if (false) ;
          await navigateTo(localePath(`/callback/${currentOrder.id}`), { replace: true });
        }
      } catch (e) {
        console.warn("[payment] complete-free failed, falling back to normal flow:", e);
      } finally {
        isCompletingFree.value = false;
      }
    };
    const resolveProductTypeLabel = (productType) => {
      if (productType === "key") return t("site.payment.productTypeKey");
      if (productType === "file") return t("site.payment.productTypeFile");
      if (productType === "subscription") return t("site.payment.productTypeSubscription");
      if (productType === "topup") return t("site.payment.productTypeTopup");
      if (productType === "service") return t("site.payment.productTypeService");
      return productType || t("site.payment.productTypeProduct");
    };
    const resolvePayStatusLabel = (payStatus) => {
      if (payStatus === "paid") return t("site.payment.paid");
      if (payStatus === "pending") return t("site.payment.pendingPayment");
      if (payStatus === "failed") return t("site.payment.failed");
      if (payStatus === "cancelled") return t("site.payment.cancelled");
      if (payStatus === "expired") return t("site.payment.expired");
      if (payStatus === "delivered") return t("site.payment.delivered");
      if (payStatus === "active") return t("site.payment.active");
      return payStatus || t("site.payment.pendingPayment");
    };
    const errorState = computed(() => {
      const errObj = fetchError.value;
      const statusCode = Number((errObj == null ? void 0 : errObj.statusCode) || (errObj == null ? void 0 : errObj.status) || 0);
      if (statusCode === 401) {
        return {
          icon: "ph:lock-key-fill",
          iconWrapClass: "bg-amber-500/10 border-amber-500/20",
          iconClass: "text-amber-500 dark:text-amber-400",
          title: t("site.payment.paymentLinkUnavailableTitle"),
          description: t("site.payment.paymentLinkUnavailableDescription")
        };
      }
      if (statusCode === 404) {
        return {
          icon: "ph:link-break-fill",
          iconWrapClass: "bg-red-500/10 border-red-500/20",
          iconClass: "text-red-500 dark:text-red-400",
          title: t("site.payment.orderUnavailableTitle"),
          description: t("site.payment.orderUnavailableDescription")
        };
      }
      return {
        icon: "ph:warning-circle-fill",
        iconWrapClass: "bg-red-500/10 border-red-500/20",
        iconClass: "text-red-500 dark:text-red-400",
        title: t("site.payment.unableToOpenPaymentTitle"),
        description: t("site.payment.unableToOpenPaymentDescription")
      };
    });
    const resolvedOrderState = computed(() => {
      const currentOrder = order.value;
      if (!currentOrder) return null;
      if (currentOrder.payStatus === "paid" || currentOrder.status === "delivered") {
        return {
          icon: "ph:check-circle-fill",
          iconWrapClass: "bg-emerald-500/10 border-emerald-500/20",
          iconClass: "text-emerald-500 dark:text-emerald-400",
          title: t("site.payment.paymentAlreadyCompletedTitle"),
          description: t("site.payment.paymentAlreadyCompletedDescription"),
          primaryTo: `/callback/${currentOrder.id}`,
          primaryLabel: t("site.payment.viewDelivery"),
          secondaryTo: `/user/orders/${currentOrder.id}`,
          secondaryLabel: t("site.payment.viewOrderDetails")
        };
      }
      if (currentOrder.payStatus === "cancelled") {
        return {
          icon: "ph:x-circle-fill",
          iconWrapClass: "bg-gray-500/10 border-gray-500/20",
          iconClass: "text-gray-500 dark:text-gray-400",
          title: t("site.payment.paymentWasCancelledTitle"),
          description: t("site.payment.paymentWasCancelledDescription"),
          primaryTo: "/products",
          primaryLabel: t("site.payment.browseProducts"),
          secondaryTo: `/user/orders/${currentOrder.id}`,
          secondaryLabel: t("site.payment.viewOrderDetails")
        };
      }
      if (currentOrder.status === "expired" || currentOrder.payStatus === "expired") {
        return {
          icon: "ph:clock-countdown-fill",
          iconWrapClass: "bg-amber-500/10 border-amber-500/20",
          iconClass: "text-amber-500 dark:text-amber-400",
          title: t("site.payment.orderExpiredTitle"),
          description: t("site.payment.orderExpiredDescription"),
          primaryTo: "/products",
          primaryLabel: t("site.payment.createNewOrder"),
          secondaryTo: `/user/orders/${currentOrder.id}`,
          secondaryLabel: t("site.payment.viewOrderDetails")
        };
      }
      if (currentOrder.payStatus === "failed") {
        return {
          icon: "ph:warning-octagon-fill",
          iconWrapClass: "bg-red-500/10 border-red-500/20",
          iconClass: "text-red-500 dark:text-red-400",
          title: t("site.payment.paymentFailed"),
          description: t("site.payment.paymentFailedStateDescription"),
          primaryTo: `/user/orders/${currentOrder.id}`,
          primaryLabel: t("site.payment.viewOrderDetails"),
          secondaryTo: "/products",
          secondaryLabel: t("site.payment.browseProducts")
        };
      }
      if (currentOrder.payStatus && currentOrder.payStatus !== "pending") {
        return {
          icon: "ph:warning-circle-fill",
          iconWrapClass: "bg-amber-500/10 border-amber-500/20",
          iconClass: "text-amber-500 dark:text-amber-400",
          title: t("site.payment.paymentUnavailableTitle"),
          description: t("site.payment.paymentUnavailableDescription"),
          primaryTo: `/user/orders/${currentOrder.id}`,
          primaryLabel: t("site.payment.viewOrderDetails"),
          secondaryTo: "/products",
          secondaryLabel: t("site.payment.browseProducts")
        };
      }
      return null;
    });
    watch(
      () => {
        var _a;
        return (_a = order.value) == null ? void 0 : _a.payStatus;
      },
      async (payStatus) => {
        if (payStatus === "paid" || payStatus === "delivered") {
          await navigateTo(localePath(`/callback/${orderId}`), { replace: true });
        }
      },
      { immediate: true }
    );
    watch(
      () => [order.value, status.value],
      () => {
        if (status.value !== "success") return;
        tryCompleteFreeOrder();
      },
      { immediate: true }
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UIcon = _sfc_main$J;
      const _component_NuxtLink = __nuxt_component_3$2;
      const _component_SiteLogo = __nuxt_component_1;
      const _component_UButton = _sfc_main$E;
      const _component_UBadge = _sfc_main$z;
      const _component_PaymentWorkspace = __nuxt_component_1$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-[#f8f9fb] dark:bg-[#09090b] text-gray-900 dark:text-zinc-100 relative overflow-x-hidden transition-colors flex flex-col" }, _attrs))}><div class="pointer-events-none absolute inset-x-0 top-0 h-[420px] overflow-hidden"><div class="absolute -top-40 left-1/2 -translate-x-1/2 w-[760px] h-[360px] rounded-full bg-purple-500/[0.06] dark:bg-purple-600/[0.10] blur-[120px]"></div></div><header class="sticky top-0 z-30 border-b border-gray-200/80 dark:border-white/[0.07] bg-white/80 dark:bg-[#09090b]/80 backdrop-blur-xl"><div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"><div class="flex items-center gap-3 min-w-0">`);
      if (externalCancelUrl.value) {
        _push(`<a${ssrRenderAttr("href", externalCancelUrl.value)} class="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs sm:text-sm font-medium text-gray-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/[0.06] transition-colors shrink-0">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:arrow-left-bold",
          class: "w-4 h-4"
        }, null, _parent));
        _push(`<span>${ssrInterpolate(_ctx.$t("common.back"))}</span></a>`);
      } else {
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/user/orders"),
          class: "inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs sm:text-sm font-medium text-gray-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/[0.06] transition-colors shrink-0"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:arrow-left-bold",
                class: "w-4 h-4"
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("site.order.myOrders"))}</span>`);
            } else {
              return [
                createVNode(_component_UIcon, {
                  name: "ph:arrow-left-bold",
                  class: "w-4 h-4"
                }),
                createVNode("span", null, toDisplayString(_ctx.$t("site.order.myOrders")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
      }
      _push(`<span class="h-4 w-px bg-gray-200 dark:bg-white/10 shrink-0"></span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/"),
        class: "inline-flex items-center gap-2 min-w-0 group"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (siteLogo.value) {
              _push2(`<div class="w-6 h-6 flex items-center justify-center shrink-0"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_SiteLogo, {
                "logo-data": siteLogo.value,
                alt: siteName.value
              }, null, _parent2, _scopeId));
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<span class="font-bold text-sm sm:text-base tracking-tight text-gray-900 dark:text-white truncate group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors"${_scopeId}>${ssrInterpolate(siteName.value)}</span>`);
          } else {
            return [
              siteLogo.value ? (openBlock(), createBlock("div", {
                key: 0,
                class: "w-6 h-6 flex items-center justify-center shrink-0"
              }, [
                createVNode(_component_SiteLogo, {
                  "logo-data": siteLogo.value,
                  alt: siteName.value
                }, null, 8, ["logo-data", "alt"])
              ])) : createCommentVNode("", true),
              createVNode("span", { class: "font-bold text-sm sm:text-base tracking-tight text-gray-900 dark:text-white truncate group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors" }, toDisplayString(siteName.value), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="flex items-center gap-2 sm:gap-3 shrink-0"><div class="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/[0.06] dark:bg-emerald-500/[0.10] px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:lock-key-fill",
        class: "w-3.5 h-3.5 text-emerald-500"
      }, null, _parent));
      _push(`<span>SSL \xB7 ${ssrInterpolate(_ctx.$t("site.payment.checkoutPageTitle"))}</span></div><button type="button" class="inline-flex items-center gap-1.5 rounded-xl border border-gray-200/80 dark:border-white/10 bg-white dark:bg-white/[0.03] hover:bg-gray-50 dark:hover:bg-white/[0.07] px-3 py-1.5 text-xs font-medium text-gray-600 dark:text-zinc-300 transition-colors cursor-pointer">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:chats-teardrop-duotone",
        class: "w-4 h-4 text-purple-600 dark:text-purple-400"
      }, null, _parent));
      _push(`<span class="hidden sm:inline">${ssrInterpolate(unref(locale).startsWith("zh") ? "\u9047\u5230\u95EE\u9898" : "Help")}</span></button></div></div></header><main class="relative z-10 flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">`);
      if (pending.value) {
        _push(`<div class="grid gap-6 lg:gap-8 lg:grid-cols-[380px_minmax(0,1fr)] items-start"><div class="rounded-3xl border border-gray-200/80 dark:border-white/[0.08] bg-white dark:bg-[#121214] p-6 sm:p-7 space-y-5 animate-pulse"><div class="flex items-center gap-3.5"><div class="w-13 h-13 rounded-2xl bg-gray-200/80 dark:bg-white/[0.07]"></div><div class="flex-1 space-y-2"><div class="h-3.5 w-20 rounded bg-gray-200/80 dark:bg-white/[0.07]"></div><div class="h-5 w-44 rounded bg-gray-200/80 dark:bg-white/[0.07]"></div></div></div><div class="h-24 rounded-2xl bg-gray-100 dark:bg-white/[0.04]"></div><div class="space-y-3 pt-1"><div class="h-4 w-full rounded bg-gray-100 dark:bg-white/[0.04]"></div><div class="h-4 w-3/4 rounded bg-gray-100 dark:bg-white/[0.04]"></div></div></div><div class="rounded-3xl border border-gray-200/80 dark:border-white/[0.08] bg-white dark:bg-[#121214] p-6 sm:p-8 space-y-5 animate-pulse"><div class="h-6 w-40 rounded bg-gray-200/80 dark:bg-white/[0.07]"></div><div class="grid grid-cols-2 gap-3"><div class="h-14 rounded-2xl bg-gray-100 dark:bg-white/[0.04]"></div><div class="h-14 rounded-2xl bg-gray-100 dark:bg-white/[0.04]"></div></div><div class="h-48 rounded-2xl bg-gray-100 dark:bg-white/[0.04]"></div></div></div>`);
      } else if (unref(fetchError) || !unref(order)) {
        _push(`<div class="max-w-lg mx-auto mt-6 bg-white dark:bg-[#121214] border border-gray-200/80 dark:border-white/[0.08] rounded-3xl p-8 sm:p-10 text-center shadow-sm dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)]"><div class="${ssrRenderClass([errorState.value.iconWrapClass, "w-15 h-15 mx-auto mb-5 rounded-2xl border flex items-center justify-center"])}">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: errorState.value.icon,
          class: ["w-8 h-8", errorState.value.iconClass]
        }, null, _parent));
        _push(`</div><h1 class="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">${ssrInterpolate(errorState.value.title)}</h1><p class="text-sm text-gray-500 dark:text-zinc-400 leading-relaxed mb-7">${ssrInterpolate(errorState.value.description)}</p><div class="flex flex-wrap justify-center gap-3">`);
        _push(ssrRenderComponent(_component_UButton, {
          color: "primary",
          class: "bg-purple-600 hover:bg-purple-500 text-white px-5",
          to: unref(localePath)("/products")
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("site.payment.browseProducts"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("site.payment.browseProducts")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_UButton, {
          color: "neutral",
          variant: "outline",
          to: unref(localePath)("/user/orders")
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("site.order.myOrders"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("site.order.myOrders")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div>`);
      } else {
        _push(`<div class="grid gap-6 lg:gap-8 lg:grid-cols-[380px_minmax(0,1fr)] items-start"><aside class="lg:sticky lg:top-24 bg-white dark:bg-[#121214] border border-gray-200/80 dark:border-white/[0.08] rounded-3xl p-6 sm:p-7 shadow-sm dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)]"><div class="flex items-center justify-between gap-2 mb-5"><span class="inline-flex items-center gap-1.5 rounded-full bg-gray-100 dark:bg-white/[0.06] px-2.5 py-1 text-[11px] font-semibold text-gray-600 dark:text-zinc-300">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: productVisual.value.icon,
          class: ["w-3.5 h-3.5", productVisual.value.iconClass]
        }, null, _parent));
        _push(`<span>${ssrInterpolate(resolveProductTypeLabel(resolvedProductType.value))}</span></span>`);
        _push(ssrRenderComponent(_component_UBadge, {
          color: statusBadgeColor.value,
          variant: "subtle",
          size: "sm",
          class: "font-medium"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(resolvePayStatusLabel(unref(order).payStatus || unref(order).status))}`);
            } else {
              return [
                createTextVNode(toDisplayString(resolvePayStatusLabel(unref(order).payStatus || unref(order).status)), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div><div class="flex items-start gap-3.5 mb-6">`);
        if (resolvedProductImageUrl.value) {
          _push(`<div class="w-14 h-14 rounded-2xl overflow-hidden bg-gray-50 dark:bg-white/[0.04] border border-gray-200/80 dark:border-white/10 shrink-0"><img${ssrRenderAttr("src", resolvedProductImageUrl.value)}${ssrRenderAttr("alt", resolvedProductName.value)} class="w-full h-full object-cover"></div>`);
        } else {
          _push(`<div class="${ssrRenderClass([productVisual.value.tileClass, "w-13 h-13 rounded-2xl border flex items-center justify-center shrink-0"])}">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: productVisual.value.icon,
            class: ["w-6 h-6", productVisual.value.iconClass]
          }, null, _parent));
          _push(`</div>`);
        }
        _push(`<div class="min-w-0 flex-1 pt-0.5"><h1 class="text-lg sm:text-xl font-bold text-gray-900 dark:text-white leading-snug break-words">${ssrInterpolate(resolvedProductName.value)}</h1>`);
        if (orderQuantity.value > 1) {
          _push(`<p class="mt-1 text-xs font-medium text-gray-500 dark:text-zinc-400">${ssrInterpolate(_ctx.$t("site.payment.workspaceQuantity"))}: \xD7${ssrInterpolate(orderQuantity.value)}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div><div class="rounded-2xl border border-gray-200/70 dark:border-white/[0.07] bg-gray-50/80 dark:bg-white/[0.03] p-4 sm:p-5 mb-6"><div class="flex items-center justify-between gap-2 mb-1.5"><span class="text-xs font-medium text-gray-500 dark:text-zinc-400">${ssrInterpolate(_ctx.$t("site.payment.workspaceTotalPayable"))}</span><span class="rounded-md bg-gray-200/70 dark:bg-white/[0.08] px-2 py-0.5 text-[11px] font-mono font-semibold text-gray-600 dark:text-zinc-300">${ssrInterpolate(effectiveCurrency.value)}</span></div><p class="text-3xl sm:text-[36px] font-extrabold leading-none tracking-tight tabular-nums text-gray-900 dark:text-white">${ssrInterpolate(formattedPaymentAmount.value)}</p>`);
        if (discountSummary.value.hasDiscount) {
          _push(`<div class="mt-3.5 pt-3 border-t border-gray-200/70 dark:border-white/[0.07] space-y-1.5 text-xs"><div class="flex items-center justify-between text-gray-500 dark:text-zinc-400"><span>${ssrInterpolate(_ctx.$t("site.payment.workspaceSubtotal"))}</span><span class="line-through tabular-nums">${ssrInterpolate(discountSummary.value.formattedSubtotal)}</span></div><div class="flex items-center justify-between text-emerald-600 dark:text-emerald-400 font-medium"><span>${ssrInterpolate(_ctx.$t("site.payment.workspaceDiscount"))}</span><span class="tabular-nums">-${ssrInterpolate(discountSummary.value.formattedDiscount)}</span></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><dl class="space-y-3 text-xs sm:text-[13px]"><div class="flex items-center justify-between gap-3 py-1"><dt class="text-gray-500 dark:text-zinc-400 shrink-0">${ssrInterpolate(_ctx.$t("site.payment.orderIdLabel"))}</dt><dd class="min-w-0 flex items-center gap-1.5"><span class="font-mono text-xs text-gray-800 dark:text-zinc-200 truncate max-w-[180px] sm:max-w-[200px]"${ssrRenderAttr("title", unref(order).id)}>${ssrInterpolate(unref(order).id)}</span><button type="button" class="inline-flex items-center justify-center rounded-lg p-1 text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-gray-100 dark:hover:bg-white/[0.06] transition-colors shrink-0 cursor-pointer"${ssrRenderAttr("title", copiedOrderId.value ? _ctx.$t("site.payment.copied") : _ctx.$t("common.copy"))}>`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: copiedOrderId.value ? "ph:check-bold" : "ph:copy-simple",
          class: ["w-3.5 h-3.5", copiedOrderId.value ? "text-emerald-500" : ""]
        }, null, _parent));
        _push(`</button></dd></div>`);
        if (unref(order).createdAt) {
          _push(`<div class="flex items-center justify-between gap-3 border-t border-gray-100 dark:border-white/[0.05] pt-3"><dt class="text-gray-500 dark:text-zinc-400 shrink-0">${ssrInterpolate(_ctx.$t("common.createdAt"))}</dt><dd class="text-gray-800 dark:text-zinc-200 text-right tabular-nums">${ssrInterpolate(unref(formatDateTime)(unref(order).createdAt))}</dd></div>`);
        } else {
          _push(`<!---->`);
        }
        if (displayContactEmail.value) {
          _push(`<div class="flex items-center justify-between gap-3 border-t border-gray-100 dark:border-white/[0.05] pt-3"><dt class="text-gray-500 dark:text-zinc-400 shrink-0">${ssrInterpolate(_ctx.$t("site.payment.contactEmail"))}</dt><dd class="text-gray-800 dark:text-zinc-200 text-right truncate max-w-[210px]"${ssrRenderAttr("title", displayContactEmail.value)}>${ssrInterpolate(displayContactEmail.value)}</dd></div>`);
        } else {
          _push(`<!---->`);
        }
        if (displayPayMethod.value) {
          _push(`<div class="flex items-center justify-between gap-3 border-t border-gray-100 dark:border-white/[0.05] pt-3"><dt class="text-gray-500 dark:text-zinc-400 shrink-0">${ssrInterpolate(_ctx.$t("site.payment.payMethod"))}</dt><dd class="text-gray-800 dark:text-zinc-200 font-medium text-right">${ssrInterpolate(displayPayMethod.value)}</dd></div>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(order).tradeNo) {
          _push(`<div class="flex items-center justify-between gap-3 border-t border-gray-100 dark:border-white/[0.05] pt-3"><dt class="text-gray-500 dark:text-zinc-400 shrink-0">${ssrInterpolate(_ctx.$t("site.payment.tradeNo"))}</dt><dd class="text-gray-800 dark:text-zinc-200 font-mono text-xs text-right break-all">${ssrInterpolate(unref(order).tradeNo)}</dd></div>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(order).paidAt) {
          _push(`<div class="flex items-center justify-between gap-3 border-t border-gray-100 dark:border-white/[0.05] pt-3"><dt class="text-gray-500 dark:text-zinc-400 shrink-0">${ssrInterpolate(_ctx.$t("site.payment.paidAt"))}</dt><dd class="text-gray-800 dark:text-zinc-200 text-right tabular-nums">${ssrInterpolate(unref(formatDateTime)(unref(order).paidAt))}</dd></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</dl></aside><section class="bg-white dark:bg-[#121214] border border-gray-200/80 dark:border-white/[0.08] rounded-3xl shadow-sm dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] overflow-hidden">`);
        if (resolvedOrderState.value) {
          _push(`<div class="p-8 sm:p-12 text-center"><div class="${ssrRenderClass([resolvedOrderState.value.iconWrapClass, "w-16 h-16 mx-auto mb-5 rounded-2xl border flex items-center justify-center"])}">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: resolvedOrderState.value.icon,
            class: ["w-8 h-8", resolvedOrderState.value.iconClass]
          }, null, _parent));
          _push(`</div><h2 class="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2.5">${ssrInterpolate(resolvedOrderState.value.title)}</h2><p class="text-sm text-gray-500 dark:text-zinc-400 max-w-md mx-auto leading-relaxed mb-7">${ssrInterpolate(resolvedOrderState.value.description)}</p><div class="flex flex-wrap justify-center gap-3">`);
          _push(ssrRenderComponent(_component_UButton, {
            color: "primary",
            class: "bg-purple-600 hover:bg-purple-500 text-white px-5",
            to: unref(localePath)(resolvedOrderState.value.primaryTo)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(resolvedOrderState.value.primaryLabel)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(resolvedOrderState.value.primaryLabel), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(ssrRenderComponent(_component_UButton, {
            color: "neutral",
            variant: "outline",
            to: unref(localePath)(resolvedOrderState.value.secondaryTo)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(resolvedOrderState.value.secondaryLabel)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(resolvedOrderState.value.secondaryLabel), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div></div>`);
        } else {
          _push(ssrRenderComponent(_component_PaymentWorkspace, {
            "order-id": unref(order).id,
            amount: paymentAmount.value,
            currency: paymentCurrency.value,
            quantity: orderQuantity.value,
            embedded: "",
            "redirect-on-success": "",
            onMethodChange: handleMethodChange,
            onQuoteLoaded: handleQuoteLoaded
          }, null, _parent));
        }
        _push(`</section></div>`);
      }
      _push(`</main></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("core/pages/payment/[order_id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_order_id_-DHlp8DVy.mjs.map
