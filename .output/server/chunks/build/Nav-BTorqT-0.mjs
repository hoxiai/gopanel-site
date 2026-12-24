import { c as useAdminPermissions, aj as __nuxt_component_3$2, n as _sfc_main$J } from './server.mjs';
import { defineComponent, computed, createVNode, resolveDynamicComponent, unref, withCtx, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderList, ssrRenderVNode, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { S as SETTINGS_NAV_TABS } from './nav-tabs-CPHZ_61Y.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Nav",
  __ssrInlineRender: true,
  props: {
    active: {}
  },
  emits: ["select"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const NuxtLink = __nuxt_component_3$2;
    const { hasPerm } = useAdminPermissions();
    const visibleTabs = computed(
      () => SETTINGS_NAV_TABS.filter((tab) => {
        var _a;
        const perm = (_a = tab.permission) != null ? _a : "settings";
        return Array.isArray(perm) ? perm.some((code) => hasPerm(code)) : hasPerm(perm);
      })
    );
    const onSelect = (tab) => {
      if (!tab.route) emit("select", tab.id);
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UIcon = _sfc_main$J;
      _push(`<!--[--><div class="settings-nav-scroll block lg:hidden overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0" data-v-2fc348c0><nav class="flex gap-1.5" data-v-2fc348c0><!--[-->`);
      ssrRenderList(visibleTabs.value, (tab) => {
        ssrRenderVNode(_push, createVNode(resolveDynamicComponent(tab.route ? unref(NuxtLink) : "button"), {
          key: tab.id,
          to: tab.route,
          type: tab.route ? void 0 : "button",
          class: ["shrink-0 px-3 py-2 rounded-lg text-xs font-medium transition-colors flex items-center gap-2 cursor-pointer", __props.active === tab.id ? "bg-zinc-900/[0.06] text-zinc-950 font-semibold dark:bg-white/[0.08] dark:text-white" : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-900/[0.035] dark:hover:bg-white/[0.04]"],
          onClick: ($event) => onSelect(tab)
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_UIcon, {
                name: tab.icon,
                class: ["w-4 h-4 shrink-0", __props.active === tab.id ? "text-indigo-600 dark:text-indigo-400" : "text-zinc-400 dark:text-zinc-500"]
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(_ctx.$t(tab.labelKey))}`);
            } else {
              return [
                createVNode(_component_UIcon, {
                  name: tab.icon,
                  class: ["w-4 h-4 shrink-0", __props.active === tab.id ? "text-indigo-600 dark:text-indigo-400" : "text-zinc-400 dark:text-zinc-500"]
                }, null, 8, ["name", "class"]),
                createTextVNode(" " + toDisplayString(_ctx.$t(tab.labelKey)), 1)
              ];
            }
          }),
          _: 2
        }), _parent);
      });
      _push(`<!--]--></nav></div><div class="lg:col-span-3 hidden lg:block" data-v-2fc348c0><nav class="sticky top-20 space-y-0.5 rounded-2xl admin-surface p-2" data-v-2fc348c0><!--[-->`);
      ssrRenderList(visibleTabs.value, (tab) => {
        ssrRenderVNode(_push, createVNode(resolveDynamicComponent(tab.route ? unref(NuxtLink) : "button"), {
          key: tab.id,
          to: tab.route,
          type: tab.route ? void 0 : "button",
          class: ["group relative w-full text-left flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] transition-colors cursor-pointer", __props.active === tab.id ? "bg-zinc-900/[0.06] font-medium text-zinc-950 dark:bg-white/[0.08] dark:text-white" : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-900/[0.035] dark:hover:bg-white/[0.04]"],
          onClick: ($event) => onSelect(tab)
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              if (__props.active === tab.id) {
                _push2(`<span class="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] rounded-full bg-indigo-600 dark:bg-indigo-400" data-v-2fc348c0${_scopeId}></span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(ssrRenderComponent(_component_UIcon, {
                name: tab.icon,
                class: ["w-4 h-4 shrink-0 transition-colors", __props.active === tab.id ? "text-indigo-600 dark:text-indigo-400" : "text-zinc-400 group-hover:text-zinc-700 dark:text-zinc-500 dark:group-hover:text-zinc-200"]
              }, null, _parent2, _scopeId));
              _push2(`<span class="truncate" data-v-2fc348c0${_scopeId}>${ssrInterpolate(_ctx.$t(tab.labelKey))}</span>`);
            } else {
              return [
                __props.active === tab.id ? (openBlock(), createBlock("span", {
                  key: 0,
                  class: "absolute left-0 top-1.5 bottom-1.5 w-[2.5px] rounded-full bg-indigo-600 dark:bg-indigo-400"
                })) : createCommentVNode("", true),
                createVNode(_component_UIcon, {
                  name: tab.icon,
                  class: ["w-4 h-4 shrink-0 transition-colors", __props.active === tab.id ? "text-indigo-600 dark:text-indigo-400" : "text-zinc-400 group-hover:text-zinc-700 dark:text-zinc-500 dark:group-hover:text-zinc-200"]
                }, null, 8, ["name", "class"]),
                createVNode("span", { class: "truncate" }, toDisplayString(_ctx.$t(tab.labelKey)), 1)
              ];
            }
          }),
          _: 2
        }), _parent);
      });
      _push(`<!--]--></nav></div><!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/settings/Nav.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_2 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main, [["__scopeId", "data-v-2fc348c0"]]), { __name: "AdminSettingsNav" });

export { __nuxt_component_2 as _ };
//# sourceMappingURL=Nav-BTorqT-0.mjs.map
