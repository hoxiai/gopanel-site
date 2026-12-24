import { u as useI18n, av as useRoute, ai as useRouter, d as useSettings, bi as useEffectiveTheme, az as useHead, bj as resolveSiteBrandName, aq as useFetch, bs as useRequestHeaders, bn as useSupportChat, aj as __nuxt_component_3$2, n as _sfc_main$J, _ as _sfc_main$z, e as _sfc_main$E } from './server.mjs';
import { _ as __nuxt_component_4 } from './OrderRefundPanel-COuhVqHI.mjs';
import { defineComponent, withAsyncContext, computed, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';
import { u as useLocaleRouter } from './useLocaleRouter-UBdtSMsn.mjs';
import { u as useFormatTime } from './useFormatTime-BCbC7BD0.mjs';
import { u as useCurrencyFormat } from './useCurrencyFormat-Gk700AhJ.mjs';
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
import './useRefundLabels-BRSJs0qT.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[order_id]",
  __ssrInlineRender: true,
  async setup(__props) {
    var _a;
    let __temp, __restore;
    const { t, locale } = useI18n();
    const { formatDateTime } = useFormatTime();
    const { formatCurrencyAmount } = useCurrencyFormat();
    const { localePath } = useLocaleRouter();
    const route = useRoute();
    const router = useRouter();
    const orderId = (_a = route.params["slug"]) == null ? void 0 : _a[2];
    const { settings } = useSettings();
    const effectiveTheme = useEffectiveTheme();
    useHead(() => {
      const baseTitle = t("site.payment.orderDetailPageTitle", { orderId });
      const siteName = resolveSiteBrandName(settings.value, locale.value, effectiveTheme.value);
      return {
        title: siteName ? `${baseTitle} - ${siteName}` : baseTitle
      };
    });
    const { data: order, status } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      `/api/orders/detail`,
      {
        headers: useRequestHeaders(["cookie"]),
        lazy: true,
        query: {
          orderId
        },
        onResponseError({ response }) {
          if (response.status === 401) {
            router.push(localePath("/login"));
          }
        }
      },
      "$adhb_KOdy4"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    const pending = computed(() => status.value === "pending");
    const payStatusLabel = (payStatus) => {
      if (payStatus === "paid" || payStatus === "delivered") return t("site.payment.paid");
      if (payStatus === "pending") return t("site.payment.pendingPayment");
      if (payStatus === "failed") return t("site.payment.failed");
      if (payStatus === "cancelled") return t("site.payment.cancelled");
      if (payStatus === "expired") return t("site.payment.expired");
      return payStatus || t("site.payment.pendingPayment");
    };
    const orderStatusLabel = (status2) => {
      if (status2 === "paid") return t("site.payment.paid");
      if (status2 === "delivered") return t("site.payment.delivered");
      if (status2 === "active") return t("site.payment.active");
      if (status2 === "failed") return t("site.payment.failed");
      if (status2 === "cancelled") return t("site.payment.cancelled");
      if (status2 === "expired") return t("site.payment.expired");
      return status2 || t("site.payment.pendingPayment");
    };
    const productTypeLabel = (productType) => {
      if (productType === "key") return t("site.payment.productTypeKey");
      if (productType === "file") return t("site.payment.productTypeFile");
      if (productType === "subscription") return t("site.payment.productTypeSubscription");
      return productType || t("site.payment.productTypeProduct");
    };
    const { open: openSupport } = useSupportChat();
    const openOrderSupport = () => {
      var _a2, _b, _c, _d;
      openSupport({
        category: "billing",
        title: orderId ? `Order Support: ${orderId}` : "Order Support",
        context: {
          scene: "user_order_detail",
          orderId: ((_a2 = order.value) == null ? void 0 : _a2.id) || orderId,
          productName: (_b = order.value) == null ? void 0 : _b.productName,
          payStatus: (_c = order.value) == null ? void 0 : _c.payStatus,
          status: (_d = order.value) == null ? void 0 : _d.status
        }
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_3$2;
      const _component_UIcon = _sfc_main$J;
      const _component_UBadge = _sfc_main$z;
      const _component_UButton = _sfc_main$E;
      const _component_OrderRefundPanel = __nuxt_component_4;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-gray-50 dark:bg-[#050505] pt-32 pb-20 px-6 transition-colors" }, _attrs))}><div class="max-w-4xl mx-auto">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/user/orders"),
        class: "inline-flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors mb-8"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:arrow-left",
              class: "w-4 h-4"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(_ctx.$t("site.payment.backToOrders"))}`);
          } else {
            return [
              createVNode(_component_UIcon, {
                name: "ph:arrow-left",
                class: "w-4 h-4"
              }),
              createTextVNode(" " + toDisplayString(_ctx.$t("site.payment.backToOrders")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      if (pending.value) {
        _push(`<div class="animate-pulse space-y-6"><div class="h-32 bg-white dark:bg-[#0A0A0A] border border-gray-200 dark:border-white/10 rounded-2xl shadow-sm dark:shadow-none"></div><div class="h-64 bg-white dark:bg-[#0A0A0A] border border-gray-200 dark:border-white/10 rounded-2xl shadow-sm dark:shadow-none"></div></div>`);
      } else if (unref(order)) {
        _push(`<div class="space-y-6"><div class="bg-white dark:bg-[#0A0A0A] border border-gray-200 dark:border-white/10 rounded-2xl p-6 md:p-8 shadow-sm dark:shadow-none"><div class="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8"><div><h1 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">${ssrInterpolate(_ctx.$t("site.payment.orderTitle", { orderId: unref(order).id }))}</h1><p class="text-gray-500 dark:text-gray-400 flex items-center gap-2">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:calendar-blank",
          class: "w-4 h-4"
        }, null, _parent));
        _push(` ${ssrInterpolate(unref(formatDateTime)(unref(order).createdAt))}</p></div><div class="flex items-center gap-3"><span class="text-2xl font-bold text-emerald-400">${ssrInterpolate(unref(formatCurrencyAmount)(unref(order).amount, unref(order).currency))}</span><div class="flex gap-2">`);
        if (unref(order).payStatus === "paid" || unref(order).payStatus === "delivered") {
          _push(ssrRenderComponent(_component_UBadge, {
            color: "success",
            variant: "subtle",
            class: "font-medium px-3 py-1 text-sm"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:check-circle-fill",
                  class: "w-4 h-4 mr-1"
                }, null, _parent2, _scopeId));
                _push2(` ${ssrInterpolate(_ctx.$t("site.payment.paid"))}`);
              } else {
                return [
                  createVNode(_component_UIcon, {
                    name: "ph:check-circle-fill",
                    class: "w-4 h-4 mr-1"
                  }),
                  createTextVNode(" " + toDisplayString(_ctx.$t("site.payment.paid")), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else if (unref(order).payStatus === "pending") {
          _push(ssrRenderComponent(_component_UBadge, {
            color: "warning",
            variant: "subtle",
            class: "font-medium px-3 py-1 text-sm"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:clock-fill",
                  class: "w-4 h-4 mr-1"
                }, null, _parent2, _scopeId));
                _push2(` ${ssrInterpolate(_ctx.$t("site.payment.pendingPayment"))}`);
              } else {
                return [
                  createVNode(_component_UIcon, {
                    name: "ph:clock-fill",
                    class: "w-4 h-4 mr-1"
                  }),
                  createTextVNode(" " + toDisplayString(_ctx.$t("site.payment.pendingPayment")), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(ssrRenderComponent(_component_UBadge, {
            color: "error",
            variant: "subtle",
            class: "font-medium px-3 py-1 text-sm"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:x-circle-fill",
                  class: "w-4 h-4 mr-1"
                }, null, _parent2, _scopeId));
                _push2(` ${ssrInterpolate(payStatusLabel(unref(order).payStatus))}`);
              } else {
                return [
                  createVNode(_component_UIcon, {
                    name: "ph:x-circle-fill",
                    class: "w-4 h-4 mr-1"
                  }),
                  createTextVNode(" " + toDisplayString(payStatusLabel(unref(order).payStatus)), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        }
        _push(ssrRenderComponent(_component_UBadge, {
          color: "primary",
          variant: "soft",
          class: "font-medium px-3 py-1 text-sm"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:package",
                class: "w-4 h-4 mr-1"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(orderStatusLabel(unref(order).status))}`);
            } else {
              return [
                createVNode(_component_UIcon, {
                  name: "ph:package",
                  class: "w-4 h-4 mr-1"
                }),
                createTextVNode(" " + toDisplayString(orderStatusLabel(unref(order).status)), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div></div><div class="flex flex-col md:flex-row items-center gap-6 p-4 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200 dark:border-white/5"><div class="w-full md:w-24 h-24 bg-gray-100 dark:bg-gray-900 rounded-lg overflow-hidden shrink-0">`);
        if (unref(order).productImageUrl) {
          _push(`<img${ssrRenderAttr("src", unref(order).productImageUrl)}${ssrRenderAttr("alt", unref(order).productName)} class="w-full h-full object-cover">`);
        } else {
          _push(`<div class="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-700">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:package",
            class: "w-8 h-8"
          }, null, _parent));
          _push(`</div>`);
        }
        _push(`</div><div class="flex-grow"><div class="flex items-center gap-2 mb-1"><span class="px-2 py-0.5 bg-purple-500/20 text-purple-400 rounded text-xs font-bold">${ssrInterpolate(productTypeLabel(unref(order).productType))}</span><h3 class="text-xl font-bold text-gray-900 dark:text-white">${ssrInterpolate(unref(order).productName)}</h3></div><p class="text-gray-500 dark:text-gray-400 text-sm mb-3">${ssrInterpolate(_ctx.$t("site.payment.successTips"))}</p>`);
        if (unref(order).productSlug) {
          _push(ssrRenderComponent(_component_UButton, {
            to: unref(localePath)(`/products/${unref(order).productSlug}`),
            target: "_blank",
            variant: "ghost",
            color: "neutral",
            size: "sm",
            class: "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(_ctx.$t("site.payment.viewProductPage"))} `);
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:arrow-square-out",
                  class: "w-4 h-4 ml-1"
                }, null, _parent2, _scopeId));
              } else {
                return [
                  createTextVNode(toDisplayString(_ctx.$t("site.payment.viewProductPage")) + " ", 1),
                  createVNode(_component_UIcon, {
                    name: "ph:arrow-square-out",
                    class: "w-4 h-4 ml-1"
                  })
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div></div>`);
        _push(ssrRenderComponent(_component_OrderRefundPanel, {
          "order-id": unref(order).id,
          "pay-status": unref(order).payStatus
        }, null, _parent));
        _push(`<div class="grid grid-cols-1 md:grid-cols-2 gap-6"><div class="bg-white dark:bg-[#0A0A0A] border border-gray-200 dark:border-white/10 rounded-2xl p-6 shadow-sm dark:shadow-none"><div class="flex items-center gap-2 text-gray-900 dark:text-white font-bold mb-6">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:credit-card",
          class: "w-5 h-5 text-purple-400"
        }, null, _parent));
        _push(`<h3>${ssrInterpolate(_ctx.$t("site.payment.PaymentDetails"))}</h3></div><div class="space-y-4"><div class="flex justify-between items-center py-3 border-b border-gray-100 dark:border-white/5"><span class="text-gray-500 dark:text-gray-400">${ssrInterpolate(_ctx.$t("site.payment.payMethod"))}</span><span class="text-gray-900 dark:text-white font-medium capitalize">${ssrInterpolate(unref(order).payMethod || _ctx.$t("site.payment.notAvailable"))}</span></div><div class="flex justify-between items-center py-3 border-b border-gray-100 dark:border-white/5"><span class="text-gray-500 dark:text-gray-400">${ssrInterpolate(_ctx.$t("site.payment.tradeNo"))}</span><span class="text-gray-900 dark:text-white font-mono text-sm">${ssrInterpolate(unref(order).tradeNo || _ctx.$t("site.payment.pending"))}</span></div><div class="flex justify-between items-center py-3 border-b border-gray-100 dark:border-white/5"><span class="text-gray-500 dark:text-gray-400">${ssrInterpolate(_ctx.$t("site.payment.contactEmail"))}</span><span class="text-gray-900 dark:text-white">${ssrInterpolate(unref(order).contactEmail || _ctx.$t("site.payment.notAvailable"))}</span></div><div class="flex justify-between items-center py-3"><span class="text-gray-500 dark:text-gray-400">${ssrInterpolate(_ctx.$t("site.payment.paidAt"))}</span><span class="text-gray-900 dark:text-white">${ssrInterpolate(unref(order).paidAt ? unref(formatDateTime)(unref(order).paidAt) : _ctx.$t("site.payment.notAvailable"))}</span></div></div></div><div class="bg-white dark:bg-[#0A0A0A] border border-gray-200 dark:border-white/10 rounded-2xl p-6 shadow-sm dark:shadow-none"><div class="flex items-center gap-2 text-gray-900 dark:text-white font-bold mb-6">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:rocket-launch",
          class: "w-5 h-5 text-purple-400"
        }, null, _parent));
        _push(`<h3>${ssrInterpolate(_ctx.$t("site.payment.deliveryInformation"))}</h3></div>`);
        if (unref(order).payStatus === "paid" && ["processing", "delivered", "active", "completed"].includes(unref(order).status)) {
          _push(`<div class="space-y-4">`);
          if (unref(order).productType === "key" && unref(order).deliveryInfo) {
            _push(`<div class="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4"><p class="text-sm text-emerald-400 mb-2 font-medium">${ssrInterpolate(_ctx.$t("site.payment.licenseKey"))}</p><div class="bg-white dark:bg-black/50 p-3 rounded border border-emerald-500/20 dark:border-white/10 font-mono text-gray-900 dark:text-white text-sm break-all whitespace-pre-wrap select-all">${ssrInterpolate(unref(order).deliveryInfo)}</div></div>`);
          } else if (unref(order).productType === "file" && unref(order).deliveryInfo) {
            _push(`<div class="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4"><p class="text-sm text-blue-400 mb-3 font-medium">${ssrInterpolate(_ctx.$t("site.payment.downloadLink"))}</p>`);
            _push(ssrRenderComponent(_component_UButton, {
              to: unref(order).deliveryInfo,
              target: "_blank",
              color: "primary",
              class: "w-full justify-center bg-blue-600 hover:bg-blue-500 text-white font-medium"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(_component_UIcon, {
                    name: "ph:download-simple",
                    class: "w-5 h-5 mr-2"
                  }, null, _parent2, _scopeId));
                  _push2(` ${ssrInterpolate(_ctx.$t("site.payment.downloadFile"))}`);
                } else {
                  return [
                    createVNode(_component_UIcon, {
                      name: "ph:download-simple",
                      class: "w-5 h-5 mr-2"
                    }),
                    createTextVNode(" " + toDisplayString(_ctx.$t("site.payment.downloadFile")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent));
            _push(`</div>`);
          } else {
            _push(`<div class="bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-4 text-gray-700 dark:text-gray-300 text-sm whitespace-pre-wrap">${ssrInterpolate(unref(order).deliveryInfo || _ctx.$t("site.payment.deliveryPendingHint"))}</div>`);
          }
          _push(`</div>`);
        } else if (unref(order).payStatus === "pending") {
          _push(`<div class="h-full flex flex-col items-center justify-center text-center py-8">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:wallet",
            class: "w-12 h-12 text-amber-500/50 mb-3"
          }, null, _parent));
          _push(`<p class="text-gray-500 dark:text-gray-400 mb-4">${ssrInterpolate(_ctx.$t("site.payment.deliveryRequiresPayment"))}</p>`);
          _push(ssrRenderComponent(_component_UButton, {
            color: "primary",
            class: "bg-purple-600 hover:bg-purple-500 text-white font-medium px-8",
            to: unref(localePath)(`/payment/${unref(order).id}`)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(_ctx.$t("site.payment.payNow"))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(_ctx.$t("site.payment.payNow")), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div>`);
        } else {
          _push(`<div class="h-full flex flex-col items-center justify-center text-center py-8">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:x-circle",
            class: "w-12 h-12 text-red-500/50 mb-3"
          }, null, _parent));
          _push(`<p class="text-gray-500 dark:text-gray-400">${ssrInterpolate(_ctx.$t("site.payment.orderExpiredOrCancelled"))}</p></div>`);
        }
        _push(`<div class="mt-6 pt-4 border-t border-gray-100 dark:border-white/5 flex items-center justify-between gap-3"><span class="text-xs text-gray-500 dark:text-gray-400">Have questions about this order?</span>`);
        _push(ssrRenderComponent(_component_UButton, {
          color: "neutral",
          variant: "soft",
          size: "xs",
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
        _push(`</div></div></div></div>`);
      } else {
        _push(`<div class="bg-white dark:bg-[#0A0A0A] border border-gray-200 dark:border-white/5 rounded-3xl py-24 text-center shadow-sm dark:shadow-none">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:file-x-bold",
          class: "w-16 h-16 text-gray-400 dark:text-gray-600 mb-4 mx-auto"
        }, null, _parent));
        _push(`<h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">${ssrInterpolate(_ctx.$t("site.payment.orderNotFound"))}</h3><p class="text-gray-500 dark:text-gray-400 mb-8">${ssrInterpolate(_ctx.$t("site.payment.orderNotFoundTips"))}</p>`);
        _push(ssrRenderComponent(_component_UButton, {
          to: unref(localePath)("/user/orders"),
          color: "neutral",
          variant: "solid"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("site.payment.backToOrders"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("site.payment.backToOrders")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("core/pages/user/orders/[order_id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_order_id_-CUTOMV3n.mjs.map
