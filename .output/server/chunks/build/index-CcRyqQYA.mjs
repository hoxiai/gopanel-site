import { u as useI18n, d as useSettings, bi as useEffectiveTheme, az as useHead, bj as resolveSiteBrandName, bo as useCustomerAuth, ap as usePagination, aq as useFetch, ai as useRouter, n as _sfc_main$J, _ as _sfc_main$z, e as _sfc_main$E, ar as _sfc_main$y } from './server.mjs';
import { defineComponent, withAsyncContext, computed, watch, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderAttr } from 'vue/server-renderer';
import { u as useLocaleRouter } from './useLocaleRouter-UBdtSMsn.mjs';
import { u as useRefundLabels } from './useRefundLabels-BRSJs0qT.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const refundLabels = useRefundLabels();
    const { locale } = useI18n();
    const { settings } = useSettings();
    const effectiveTheme = useEffectiveTheme();
    const { formatDate } = useFormatTime();
    const { formatCurrencyAmount } = useCurrencyFormat();
    const { localePath } = useLocaleRouter();
    useHead(() => {
      const siteName = resolveSiteBrandName(settings.value, locale.value, effectiveTheme.value);
      return {
        title: siteName ? `My Orders - ${siteName}` : "My Orders"
      };
    });
    const { user } = useCustomerAuth();
    const { page, pageSize, onPageChange, clampPage } = usePagination(15);
    const {
      data: ordersData,
      pending,
      refresh
    } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      "/api/orders",
      {
        query: {
          page,
          pageSize
        },
        watch: [page],
        onResponseError({ response }) {
          if (response.status === 401) {
            useRouter().push("/login");
          }
        }
      },
      "$x-p2w6sV05"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    const orders = computed(() => {
      var _a;
      return ((_a = ordersData.value) == null ? void 0 : _a.data) || [];
    });
    const totalItems = computed(() => {
      var _a;
      return ((_a = ordersData.value) == null ? void 0 : _a.total) || 0;
    });
    const totalPages = computed(() => Math.ceil(totalItems.value / pageSize.value));
    watch(ordersData, (val) => {
      var _a;
      const currentTotal = Number((_a = val == null ? void 0 : val.total) != null ? _a : 0);
      const currentCount = ((val == null ? void 0 : val.data) || []).length;
      clampPage(currentTotal, currentCount);
    });
    watch(page, () => {
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      const _component_UIcon = _sfc_main$J;
      const _component_UBadge = _sfc_main$z;
      const _component_UButton = _sfc_main$E;
      const _component_UPagination = _sfc_main$y;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-[#050505] pt-32 pb-20 px-6" }, _attrs))}><div class="max-w-5xl mx-auto"><div class="flex items-center justify-between mb-10"><div><h1 class="text-3xl font-bold text-white mb-2">${ssrInterpolate(_ctx.$t("site.order.myOrders"))}</h1><p class="text-gray-400">${ssrInterpolate(_ctx.$t("site.order.myOrdersTips"))}</p></div><div class="flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-4 py-2">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:user-circle",
        class: "w-5 h-5 text-purple-400"
      }, null, _parent));
      _push(`<span class="text-sm font-medium text-gray-200">${ssrInterpolate(((_a = unref(user)) == null ? void 0 : _a.nickname) || ((_b = unref(user)) == null ? void 0 : _b.email))}</span></div></div>`);
      if (unref(pending)) {
        _push(`<div class="space-y-4"><!--[-->`);
        ssrRenderList(3, (i) => {
          _push(`<div class="h-32 bg-[#0A0A0A] border border-white/5 rounded-2xl animate-pulse"></div>`);
        });
        _push(`<!--]--></div>`);
      } else if (orders.value && orders.value.length > 0) {
        _push(`<div class="space-y-6"><!--[-->`);
        ssrRenderList(orders.value, (order) => {
          var _a2;
          _push(`<div class="bg-[#0A0A0A] border border-white/10 rounded-2xl p-6 transition-colors hover:border-purple-500/30"><div class="flex flex-col md:flex-row gap-6"><div class="w-full md:w-32 h-24 bg-gray-900 rounded-xl overflow-hidden flex-shrink-0 relative">`);
          if (order.productImageUrl) {
            _push(`<img${ssrRenderAttr("src", order.productImageUrl)}${ssrRenderAttr("alt", order.productName)} class="w-full h-full object-cover">`);
          } else {
            _push(`<div class="w-full h-full flex items-center justify-center text-gray-700">`);
            _push(ssrRenderComponent(_component_UIcon, {
              name: "ph:image",
              class: "w-8 h-8"
            }, null, _parent));
            _push(`</div>`);
          }
          _push(`<div class="absolute top-2 left-2 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-bold text-white border border-white/10">${ssrInterpolate((_a2 = order.productType) == null ? void 0 : _a2.toUpperCase())}</div></div><div class="flex-grow flex flex-col justify-between"><div><div class="flex items-start justify-between mb-2"><h3 class="text-lg font-bold text-white">${ssrInterpolate(order.productName || "Unknown Product")}</h3><div class="text-right"><span class="text-lg font-bold text-white">${ssrInterpolate(unref(formatCurrencyAmount)(order.amount, order.currency))}</span></div></div><div class="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-4"><span class="flex items-center gap-1">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:hash",
            class: "w-4 h-4"
          }, null, _parent));
          _push(` ${ssrInterpolate(order.id.split("-")[0])}... </span><span class="flex items-center gap-1">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:calendar-blank",
            class: "w-4 h-4"
          }, null, _parent));
          _push(` ${ssrInterpolate(unref(formatDate)(order.createdAt))}</span><span class="flex items-center gap-1">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:credit-card",
            class: "w-4 h-4"
          }, null, _parent));
          _push(` ${ssrInterpolate(order.payMethod || "Unknown")}</span></div></div><div class="flex items-center justify-between pt-4 border-t border-white/5"><div class="flex items-center gap-2">`);
          if (order.payStatus === "paid" && ["delivered", "completed", "active"].includes(order.status)) {
            _push(ssrRenderComponent(_component_UBadge, {
              color: "success",
              variant: "subtle",
              class: "font-medium"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(_component_UIcon, {
                    name: "ph:check-circle-fill",
                    class: "w-4 h-4 mr-1"
                  }, null, _parent2, _scopeId));
                  _push2(` ${ssrInterpolate(order.status === "active" ? _ctx.$t("site.payment.active") : _ctx.$t("site.payment.completed"))}`);
                } else {
                  return [
                    createVNode(_component_UIcon, {
                      name: "ph:check-circle-fill",
                      class: "w-4 h-4 mr-1"
                    }),
                    createTextVNode(" " + toDisplayString(order.status === "active" ? _ctx.$t("site.payment.active") : _ctx.$t("site.payment.completed")), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
          } else if (order.payStatus === "paid") {
            _push(ssrRenderComponent(_component_UBadge, {
              color: "neutral",
              variant: "subtle"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(_ctx.$t("site.payment.paid"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(_ctx.$t("site.payment.paid")), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
          } else if (order.payStatus === "refunded") {
            _push(ssrRenderComponent(_component_UBadge, {
              color: "neutral",
              variant: "subtle"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(unref(refundLabels).succeeded)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(refundLabels).succeeded), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
          } else if (order.payStatus === "pending") {
            _push(ssrRenderComponent(_component_UBadge, {
              color: "warning",
              variant: "subtle",
              class: "font-medium"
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
              _: 2
            }, _parent));
          } else {
            _push(ssrRenderComponent(_component_UBadge, {
              color: "error",
              variant: "subtle",
              class: "font-medium"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(_component_UIcon, {
                    name: "ph:x-circle-fill",
                    class: "w-4 h-4 mr-1"
                  }, null, _parent2, _scopeId));
                  _push2(` ${ssrInterpolate(order.payStatus)}`);
                } else {
                  return [
                    createVNode(_component_UIcon, {
                      name: "ph:x-circle-fill",
                      class: "w-4 h-4 mr-1"
                    }),
                    createTextVNode(" " + toDisplayString(order.payStatus), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
          }
          _push(ssrRenderComponent(_component_UBadge, {
            color: "primary",
            variant: "soft",
            class: "font-medium capitalize"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:package",
                  class: "w-4 h-4 mr-1"
                }, null, _parent2, _scopeId));
                _push2(` ${ssrInterpolate(order.status)}`);
              } else {
                return [
                  createVNode(_component_UIcon, {
                    name: "ph:package",
                    class: "w-4 h-4 mr-1"
                  }),
                  createTextVNode(" " + toDisplayString(order.status), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</div><div class="flex gap-3">`);
          if (order.payStatus !== "deleted") {
            _push(ssrRenderComponent(_component_UButton, {
              color: "primary",
              variant: "solid",
              class: "bg-purple-600 hover:bg-purple-500 text-white font-medium",
              to: unref(localePath)(`/user/orders/${order.id}`)
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(unref(refundLabels).details)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(refundLabels).details), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
          } else {
            _push(`<!---->`);
          }
          if (order.payStatus === "pending") {
            _push(ssrRenderComponent(_component_UButton, {
              color: "primary",
              variant: "outline",
              class: "font-medium",
              to: unref(localePath)(`/payment/${order.id}`)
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
              _: 2
            }, _parent));
          } else {
            _push(`<!---->`);
          }
          _push(`</div></div></div></div></div>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<div class="bg-[#0A0A0A] border border-white/5 rounded-3xl py-24 text-center"><div class="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:shopping-cart-simple",
          class: "w-10 h-10 text-gray-500"
        }, null, _parent));
        _push(`</div><h3 class="text-xl font-bold text-white mb-2">${ssrInterpolate(_ctx.$t("site.order.noOrders"))}</h3><p class="text-gray-400 mb-8 max-w-md mx-auto">${ssrInterpolate(_ctx.$t("site.order.noOrdersTips"))}</p>`);
        _push(ssrRenderComponent(_component_UButton, {
          to: "/products",
          color: "primary",
          class: "bg-purple-600 hover:bg-purple-500 font-medium px-6 py-2 rounded-full"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("site.common.exploreProducts"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("site.common.exploreProducts")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      }
      if (totalPages.value > 1) {
        _push(`<div class="mt-10 flex justify-center">`);
        _push(ssrRenderComponent(_component_UPagination, {
          page: unref(page),
          "items-per-page": unref(pageSize),
          total: totalItems.value,
          "onUpdate:page": (val) => unref(onPageChange)(val, () => unref(refresh)())
        }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("core/pages/user/orders/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-CcRyqQYA.mjs.map
