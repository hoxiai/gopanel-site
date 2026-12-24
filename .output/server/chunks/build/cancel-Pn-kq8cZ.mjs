import { u as useI18n, az as useHead, bo as useCustomerAuth, av as useRoute, n as _sfc_main$J, e as _sfc_main$E } from './server.mjs';
import { defineComponent, computed, ref, mergeProps, withCtx, createTextVNode, toDisplayString, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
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
  __name: "cancel",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useHead(() => ({
      title: t("site.payment.cancelledPageTitle"),
      meta: [
        {
          name: "description",
          content: t("site.payment.cancelledPageDescription")
        }
      ]
    }));
    const { loggedIn } = useCustomerAuth();
    const route = useRoute();
    computed(() => String(route.query.orderId || "").trim());
    const externalCancelUrl = ref("");
    ref("");
    const redirecting = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UIcon = _sfc_main$J;
      const _component_UButton = _sfc_main$E;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-[80vh] flex flex-col items-center justify-center p-4" }, _attrs))}><div class="max-w-md w-full bg-[#121214] border border-gray-800/50 rounded-2xl p-8 text-center shadow-2xl relative overflow-hidden"><div class="absolute -top-24 -left-24 w-48 h-48 bg-yellow-500/10 rounded-full blur-3xl"></div><div class="relative z-10"><div class="w-20 h-20 bg-yellow-500/10 rounded-full flex items-center justify-center mx-auto mb-6">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:x-circle-fill",
        class: "w-12 h-12 text-yellow-500"
      }, null, _parent));
      _push(`</div><h1 class="text-2xl font-bold text-white mb-2">${ssrInterpolate(_ctx.$t("site.payment.paymentCancelled"))}</h1><p class="text-gray-400 mb-8">${ssrInterpolate(_ctx.$t("site.payment.paymentCancelledTips"))}</p>`);
      if (redirecting.value && externalCancelUrl.value) {
        _push(`<p class="text-xs text-amber-300/80 mb-6">${ssrInterpolate(_ctx.$t("site.payment.redirectingToSource"))}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="space-y-4">`);
      _push(ssrRenderComponent(_component_UButton, {
        color: "primary",
        size: "lg",
        block: "",
        class: "bg-linear-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500",
        to: "/"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("site.payment.continueShopping"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("site.payment.continueShopping")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      if (unref(loggedIn)) {
        _push(ssrRenderComponent(_component_UButton, {
          color: "neutral",
          variant: "ghost",
          block: "",
          to: "/user/orders"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("site.payment.viewMyOrders"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("site.payment.viewMyOrders")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("core/pages/callback/cancel.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=cancel-Pn-kq8cZ.mjs.map
