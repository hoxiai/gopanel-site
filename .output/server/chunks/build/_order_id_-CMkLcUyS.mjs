import { u as useI18n, bn as useSupportChat, az as useHead, av as useRoute, n as _sfc_main$J, e as _sfc_main$E } from './server.mjs';
import { defineComponent, ref, computed, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';
import { u as useLocaleRouter } from './useLocaleRouter-UBdtSMsn.mjs';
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
  __name: "[order_id]",
  __ssrInlineRender: true,
  setup(__props) {
    var _a;
    const { t } = useI18n();
    const { localePath } = useLocaleRouter();
    const { formatDateTime } = useFormatTime();
    const { open: openSupport } = useSupportChat();
    useHead(() => ({
      title: t("site.payment.pageTitle"),
      meta: [
        {
          name: "description",
          content: t("site.payment.pageDescription")
        }
      ]
    }));
    const route = useRoute();
    const orderId = (_a = route.params["slug"]) == null ? void 0 : _a[1];
    const payStatus = ref("pending");
    const order = ref(null);
    const deliveryInfo = ref("");
    const externalReturnUrl = ref("");
    const externalCancelUrl = ref("");
    ref("");
    const redirecting = ref(false);
    const copied = ref(false);
    const resolvedDeliveryInfo = computed(() => {
      var _a2;
      return ((_a2 = order.value) == null ? void 0 : _a2.deliveryInfo) || deliveryInfo.value || "";
    });
    const openOrderSupport = () => {
      var _a2;
      openSupport({
        category: "billing",
        title: orderId ? `Order Inquiry: ${orderId}` : "Order Support",
        context: {
          scene: "payment_callback",
          orderId,
          payStatus: payStatus.value,
          productName: (_a2 = order.value) == null ? void 0 : _a2.productName
        }
      });
    };
    const resolvedProductType = computed(() => {
      var _a2;
      return String(((_a2 = order.value) == null ? void 0 : _a2.productType) || "").trim().toLowerCase();
    });
    const resolvedOrderStatus = computed(() => {
      var _a2;
      return String(((_a2 = order.value) == null ? void 0 : _a2.status) || "").trim().toLowerCase();
    });
    const copyDeliveryInfo = async () => {
      if (!resolvedDeliveryInfo.value || true) return;
    };
    const productTypeLabel = (productType) => {
      if (productType === "key") return t("site.payment.productTypeKey");
      if (productType === "file") return t("site.payment.productTypeFile");
      if (productType === "subscription") return t("site.payment.productTypeSubscription");
      if (productType === "topup") return t("site.payment.productTypeTopup");
      if (productType === "service") return t("site.payment.productTypeService");
      return productType || t("site.payment.paid");
    };
    return (_ctx, _push, _parent, _attrs) => {
      var _a2, _b, _c, _d;
      const _component_UIcon = _sfc_main$J;
      const _component_UButton = _sfc_main$E;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-gray-50 dark:bg-[#09090b] flex items-center justify-center p-4 transition-colors" }, _attrs))}><div class="max-w-5xl w-full bg-white dark:bg-[#121214] border border-gray-200 dark:border-gray-800/50 rounded-2xl p-8 md:p-10 shadow-sm dark:shadow-2xl relative overflow-hidden"><div class="absolute -top-24 -right-24 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl"></div>`);
      if (payStatus.value === "pending") {
        _push(`<div class="relative z-10 text-center">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:spinner-gap",
          class: "w-16 h-16 text-primary-500 animate-spin mx-auto mb-6"
        }, null, _parent));
        _push(`<h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">${ssrInterpolate(_ctx.$t("site.payment.processingPayment"))}</h1><p class="text-gray-500 dark:text-gray-400 mb-6">${ssrInterpolate(_ctx.$t("site.payment.processingPaymentTips"))}</p><div class="text-sm font-mono text-gray-500 dark:text-gray-500 bg-gray-100 dark:bg-black/30 py-2 px-4 rounded-lg inline-block">${ssrInterpolate(_ctx.$t("site.payment.orderIdLabel"))}: ${ssrInterpolate(unref(orderId))}</div><p class="my-6">`);
        _push(ssrRenderComponent(_component_UButton, {
          color: "primary",
          variant: "soft",
          to: unref(localePath)(`/user/orders/${unref(orderId)}`)
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("site.payment.viewOrderDetails"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("site.payment.viewOrderDetails")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</p></div>`);
      } else if (payStatus.value === "paid") {
        _push(`<div class="relative z-10"><div class="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-500/20">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:check-circle-fill",
          class: "w-10 h-10 text-emerald-500"
        }, null, _parent));
        _push(`</div><h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">${ssrInterpolate(_ctx.$t("site.payment.paymentSuccessful"))}</h1><p class="text-gray-500 dark:text-gray-400 mb-6">${ssrInterpolate(_ctx.$t("site.payment.paymentSuccessfulTips"))}</p>`);
        if (redirecting.value && externalReturnUrl.value) {
          _push(`<p class="text-xs text-emerald-300/80 mb-6">${ssrInterpolate(_ctx.$t("site.payment.redirectingAfterPayment"))}</p>`);
        } else {
          _push(`<!---->`);
        }
        if (order.value) {
          _push(`<div class="mb-6 rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-black/30 p-5"><div class="flex flex-col gap-4 md:flex-row md:items-center"><div class="h-20 w-20 overflow-hidden rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-black/30">`);
          if (order.value.productImageUrl) {
            _push(`<img${ssrRenderAttr("src", order.value.productImageUrl)}${ssrRenderAttr("alt", order.value.productName || unref(orderId))} class="h-full w-full object-cover">`);
          } else {
            _push(`<div class="flex h-full w-full items-center justify-center text-gray-400 dark:text-gray-600">`);
            _push(ssrRenderComponent(_component_UIcon, {
              name: "ph:package",
              class: "h-8 w-8"
            }, null, _parent));
            _push(`</div>`);
          }
          _push(`</div><div class="min-w-0 flex-1 text-left"><div class="mb-2 flex flex-wrap items-center gap-2"><span class="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.08em] text-emerald-300">${ssrInterpolate(productTypeLabel(resolvedProductType.value))}</span><span class="text-lg font-semibold text-gray-900 dark:text-white">${ssrInterpolate(order.value.productName || unref(orderId))}</span></div><p class="text-sm text-gray-500 dark:text-gray-400">${ssrInterpolate(_ctx.$t("site.payment.successTips"))}</p></div>`);
          if (order.value.productSlug) {
            _push(ssrRenderComponent(_component_UButton, {
              to: unref(localePath)(`/products/${order.value.productSlug}`),
              target: "_blank",
              color: "neutral",
              variant: "outline"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(_component_UIcon, {
                    name: "ph:arrow-square-out",
                    class: "mr-1 h-4 w-4"
                  }, null, _parent2, _scopeId));
                  _push2(` ${ssrInterpolate(_ctx.$t("site.payment.viewProductPage"))}`);
                } else {
                  return [
                    createVNode(_component_UIcon, {
                      name: "ph:arrow-square-out",
                      class: "mr-1 h-4 w-4"
                    }),
                    createTextVNode(" " + toDisplayString(_ctx.$t("site.payment.viewProductPage")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent));
          } else {
            _push(`<!---->`);
          }
          _push(`</div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="grid gap-6 md:grid-cols-2"><div class="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0A0A0A] p-6 text-left shadow-sm dark:shadow-none"><div class="mb-6 flex items-center gap-2 text-gray-900 dark:text-white">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:credit-card",
          class: "h-5 w-5 text-purple-400"
        }, null, _parent));
        _push(`<h3 class="font-semibold">${ssrInterpolate(_ctx.$t("site.payment.PaymentDetails"))}</h3></div><div class="space-y-4 text-sm"><div class="flex items-center justify-between gap-4 border-b border-gray-100 dark:border-white/5 pb-3"><span class="text-gray-500 dark:text-gray-400">${ssrInterpolate(_ctx.$t("site.payment.orderIdLabel"))}</span><span class="font-mono text-gray-900 dark:text-white">${ssrInterpolate(unref(orderId))}</span></div><div class="flex items-center justify-between gap-4 border-b border-gray-100 dark:border-white/5 pb-3"><span class="text-gray-500 dark:text-gray-400">${ssrInterpolate(_ctx.$t("site.payment.payMethod"))}</span><span class="text-gray-900 dark:text-white">${ssrInterpolate(((_a2 = order.value) == null ? void 0 : _a2.payMethod) || _ctx.$t("site.payment.notAvailable"))}</span></div><div class="flex items-center justify-between gap-4 border-b border-gray-100 dark:border-white/5 pb-3"><span class="text-gray-500 dark:text-gray-400">${ssrInterpolate(_ctx.$t("site.payment.tradeNo"))}</span><span class="font-mono text-gray-900 dark:text-white">${ssrInterpolate(((_b = order.value) == null ? void 0 : _b.tradeNo) || _ctx.$t("site.payment.pending"))}</span></div><div class="flex items-center justify-between gap-4 border-b border-gray-100 dark:border-white/5 pb-3"><span class="text-gray-500 dark:text-gray-400">${ssrInterpolate(_ctx.$t("site.payment.contactEmail"))}</span><span class="text-gray-900 dark:text-white">${ssrInterpolate(((_c = order.value) == null ? void 0 : _c.contactEmail) || _ctx.$t("site.payment.notAvailable"))}</span></div><div class="flex items-center justify-between gap-4"><span class="text-gray-500 dark:text-gray-400">${ssrInterpolate(_ctx.$t("site.payment.paidAt"))}</span><span class="text-gray-900 dark:text-white">${ssrInterpolate(((_d = order.value) == null ? void 0 : _d.paidAt) ? unref(formatDateTime)(order.value.paidAt) : _ctx.$t("site.payment.notAvailable"))}</span></div></div></div><div class="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0A0A0A] p-6 text-left shadow-sm dark:shadow-none"><div class="mb-6 flex items-center gap-2 text-gray-900 dark:text-white">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:rocket-launch",
          class: "h-5 w-5 text-purple-400"
        }, null, _parent));
        _push(`<h3 class="font-semibold">${ssrInterpolate(_ctx.$t("site.payment.deliveryInformation"))}</h3></div>`);
        if (resolvedProductType.value === "key" && resolvedDeliveryInfo.value) {
          _push(`<div class="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4"><div class="mb-3 flex items-center justify-between gap-3"><p class="text-sm font-medium text-emerald-300">${ssrInterpolate(_ctx.$t("site.payment.licenseKey"))}</p>`);
          _push(ssrRenderComponent(_component_UButton, {
            color: "neutral",
            variant: "outline",
            size: "xs",
            onClick: copyDeliveryInfo
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(copied.value ? _ctx.$t("site.payment.copied") : _ctx.$t("site.payment.copyKey"))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(copied.value ? _ctx.$t("site.payment.copied") : _ctx.$t("site.payment.copyKey")), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div><div class="rounded-lg border border-emerald-500/20 dark:border-white/10 bg-white dark:bg-black/40 p-3 font-mono text-sm text-gray-900 dark:text-white break-all select-all">${ssrInterpolate(resolvedDeliveryInfo.value)}</div></div>`);
        } else if (resolvedProductType.value === "file" && resolvedDeliveryInfo.value) {
          _push(`<div class="rounded-xl border border-blue-500/20 bg-blue-500/10 p-4"><p class="mb-3 text-sm font-medium text-blue-300">${ssrInterpolate(_ctx.$t("site.payment.downloadLink"))}</p>`);
          _push(ssrRenderComponent(_component_UButton, {
            to: resolvedDeliveryInfo.value,
            target: "_blank",
            color: "primary",
            class: "mb-3 w-full justify-center bg-blue-600 text-white hover:bg-blue-500"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:download-simple",
                  class: "mr-2 h-5 w-5"
                }, null, _parent2, _scopeId));
                _push2(` ${ssrInterpolate(_ctx.$t("site.payment.downloadFile"))}`);
              } else {
                return [
                  createVNode(_component_UIcon, {
                    name: "ph:download-simple",
                    class: "mr-2 h-5 w-5"
                  }),
                  createTextVNode(" " + toDisplayString(_ctx.$t("site.payment.downloadFile")), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`<p class="break-all text-xs text-blue-700/80 dark:text-blue-100/70">${ssrInterpolate(resolvedDeliveryInfo.value)}</p></div>`);
        } else if (resolvedProductType.value === "subscription") {
          _push(`<div class="rounded-xl border border-purple-500/20 bg-purple-500/10 p-4"><p class="mb-2 text-sm font-medium text-purple-300">${ssrInterpolate(_ctx.$t("site.payment.subscriptionActivated"))}</p><p class="text-sm leading-6 text-purple-700/85 dark:text-purple-100/85 whitespace-pre-wrap">${ssrInterpolate(resolvedDeliveryInfo.value || _ctx.$t("site.payment.subscriptionActivatedHint"))}</p></div>`);
        } else if (resolvedProductType.value === "topup") {
          _push(`<div class="rounded-xl border border-green-500/20 bg-green-500/10 p-4"><p class="mb-2 text-sm font-medium text-green-300">${ssrInterpolate(_ctx.$t("site.payment.balanceUpdated"))}</p><p class="text-sm leading-6 text-green-700/85 dark:text-green-100/85 whitespace-pre-wrap">${ssrInterpolate(resolvedDeliveryInfo.value || _ctx.$t("site.payment.balanceUpdatedHint"))}</p></div>`);
        } else if (resolvedProductType.value === "service" || resolvedOrderStatus.value === "processing") {
          _push(`<div class="rounded-xl border border-amber-500/20 bg-amber-500/10 p-4"><p class="mb-2 text-sm font-medium text-amber-300">${ssrInterpolate(_ctx.$t("site.payment.serviceRequestReceived"))}</p><p class="text-sm leading-6 text-amber-700/85 dark:text-amber-100/85 whitespace-pre-wrap">${ssrInterpolate(resolvedDeliveryInfo.value || _ctx.$t("site.payment.serviceRequestReceivedHint"))}</p></div>`);
        } else {
          _push(`<div class="rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 p-4"><p class="text-sm leading-6 text-gray-700 dark:text-gray-300 whitespace-pre-wrap">${ssrInterpolate(resolvedDeliveryInfo.value || _ctx.$t("site.payment.deliveryReadyHint"))}</p></div>`);
        }
        _push(`</div></div><div class="mt-6 flex flex-wrap justify-center gap-3">`);
        _push(ssrRenderComponent(_component_UButton, {
          color: "primary",
          class: "bg-purple-600 hover:bg-purple-500 text-white",
          to: unref(localePath)(`/user/orders/${unref(orderId)}`)
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("site.payment.viewOrderDetails"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("site.payment.viewOrderDetails")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_UButton, {
          color: "neutral",
          variant: "outline",
          to: unref(localePath)("/")
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("site.payment.returnToShop"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("site.payment.returnToShop")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_UButton, {
          color: "neutral",
          variant: "soft",
          icon: "ph:chats-teardrop-bold",
          onClick: openOrderSupport
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Order Support `);
            } else {
              return [
                createTextVNode(" Order Support ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div>`);
      } else {
        _push(`<div class="relative z-10 text-center"><div class="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-red-500/20">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:x-circle-fill",
          class: "w-10 h-10 text-red-500"
        }, null, _parent));
        _push(`</div><h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">${ssrInterpolate(_ctx.$t("site.payment.paymentFailed"))}</h1><p class="text-gray-500 dark:text-gray-400 mb-6">${ssrInterpolate(_ctx.$t("site.payment.paymentFailedTips"))}</p>`);
        if (redirecting.value && externalCancelUrl.value) {
          _push(`<p class="text-xs text-amber-300/80 mb-6">${ssrInterpolate(_ctx.$t("site.payment.redirectingToSource"))}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="flex flex-wrap justify-center gap-3">`);
        _push(ssrRenderComponent(_component_UButton, {
          color: "neutral",
          variant: "outline",
          to: unref(localePath)("/")
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("site.payment.returnToShop"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("site.payment.returnToShop")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_UButton, {
          color: "primary",
          variant: "soft",
          icon: "ph:chats-teardrop-bold",
          onClick: openOrderSupport
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Contact Support `);
            } else {
              return [
                createTextVNode(" Contact Support ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div>`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("core/pages/callback/[order_id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_order_id_-CMkLcUyS.mjs.map
