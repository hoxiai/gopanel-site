import { u as useI18n, aO as useAdminSession, a as useToast, a1 as _sfc_main$G, g as _sfc_main$E, e as _sfc_main$Y } from './server.mjs';
import { defineComponent, ref, computed, reactive, mergeProps, withCtx, createVNode, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
import '../nitro/nitro.mjs';
import 'drizzle-orm';
import 'node:crypto';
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
import 'node:zlib';
import 'node:dns/promises';
import 'node:net';
import 'vue-router';
import '@iconify/vue';
import '@iconify/utils/lib/css/icon';
import 'perfect-debounce';
import 'tailwind-variants';
import '@vue/shared';
import 'embla-carousel-vue';
import 'aria-hidden';
import '@floating-ui/vue';
import '@tanstack/vue-table';
import '@tanstack/vue-virtual';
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
  __name: "profile",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const { admin } = useAdminSession();
    useToast();
    const isSaving = ref(false);
    const currentUsername = computed(() => {
      var _a;
      return String(((_a = admin.value) == null ? void 0 : _a.username) || "admin");
    });
    const form = reactive({
      oldPassword: "",
      newPassword: "",
      confirmPassword: ""
    });
    const isFormValid = computed(() => {
      return form.oldPassword && form.newPassword && form.confirmPassword && form.newPassword === form.confirmPassword && form.newPassword.length >= 6;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UFormField = _sfc_main$G;
      const _component_UInput = _sfc_main$E;
      const _component_UButton = _sfc_main$Y;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "h-full flex flex-col max-w-2xl mx-auto w-full pb-10" }, _attrs))}><div class="flex justify-between items-end mb-6 shrink-0"><div><h1 class="admin-page-title">${ssrInterpolate(_ctx.$t("admin.profile.title"))}</h1><p class="admin-page-subtitle">${ssrInterpolate(_ctx.$t("admin.profile.subtitle"))}</p></div></div><div class="admin-surface rounded-2xl p-6 sm:p-7"><form class="space-y-5">`);
      _push(ssrRenderComponent(_component_UFormField, {
        label: _ctx.$t("admin.profile.username")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UInput, {
              "model-value": currentUsername.value,
              disabled: "",
              class: "opacity-70 w-full",
              icon: "ph:user"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UInput, {
                "model-value": currentUsername.value,
                disabled: "",
                class: "opacity-70 w-full",
                icon: "ph:user"
              }, null, 8, ["model-value"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UFormField, {
        label: _ctx.$t("admin.profile.currentPassword")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UInput, {
              modelValue: form.oldPassword,
              "onUpdate:modelValue": ($event) => form.oldPassword = $event,
              type: "password",
              required: "",
              class: "w-full",
              icon: "ph:lock-key"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UInput, {
                modelValue: form.oldPassword,
                "onUpdate:modelValue": ($event) => form.oldPassword = $event,
                type: "password",
                required: "",
                class: "w-full",
                icon: "ph:lock-key"
              }, null, 8, ["modelValue", "onUpdate:modelValue"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UFormField, {
        label: _ctx.$t("admin.profile.newPassword")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UInput, {
              modelValue: form.newPassword,
              "onUpdate:modelValue": ($event) => form.newPassword = $event,
              type: "password",
              required: "",
              class: "w-full",
              icon: "ph:lock-key-open"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UInput, {
                modelValue: form.newPassword,
                "onUpdate:modelValue": ($event) => form.newPassword = $event,
                type: "password",
                required: "",
                class: "w-full",
                icon: "ph:lock-key-open"
              }, null, 8, ["modelValue", "onUpdate:modelValue"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UFormField, {
        label: _ctx.$t("admin.profile.confirmPassword")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UInput, {
              modelValue: form.confirmPassword,
              "onUpdate:modelValue": ($event) => form.confirmPassword = $event,
              type: "password",
              required: "",
              class: "w-full",
              icon: "ph:lock-key-open"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UInput, {
                modelValue: form.confirmPassword,
                "onUpdate:modelValue": ($event) => form.confirmPassword = $event,
                type: "password",
                required: "",
                class: "w-full",
                icon: "ph:lock-key-open"
              }, null, 8, ["modelValue", "onUpdate:modelValue"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="pt-4 border-t border-zinc-100 dark:border-white/[0.06] flex justify-end">`);
      _push(ssrRenderComponent(_component_UButton, {
        type: "submit",
        color: "primary",
        size: "sm",
        class: "admin-btn-primary rounded-lg px-6 font-medium",
        loading: isSaving.value,
        disabled: !isFormValid.value
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("admin.profile.save"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("admin.profile.save")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></form></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/profile.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=profile-CQ91aUFW.mjs.map
