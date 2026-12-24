import { _ as __nuxt_component_2 } from './Nav-BTorqT-0.mjs';
import { u as useI18n, d as useSettings, a as useToast, c as useAdminPermissions, at as publishedOptionalThemes, au as themeDisplayMetadata, n as _sfc_main$J, e as _sfc_main$E, a0 as navigateTo } from './server.mjs';
import { defineComponent, ref, computed, mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrRenderAttr } from 'vue/server-renderer';
import './nav-tabs-CPHZ_61Y.mjs';
import './_plugin-vue_export-helper-1tPrXgE0.mjs';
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
  __name: "themes",
  __ssrInlineRender: true,
  setup(__props) {
    const { t, te, tm } = useI18n();
    const { settings, getSetting, fetchSettings } = useSettings();
    const toast = useToast();
    const { hasPerm: hasAdminPerm } = useAdminPermissions();
    const isActivating = ref("");
    const goToSettingsTab = (tabId) => {
      navigateTo({ path: "/admin/settings", query: { tab: tabId } });
    };
    const DEFAULT_THEME_META = themeDisplayMetadata;
    const themeMetaMap = computed(() => {
      const keyFromI18n = (k) => `admin.themes.meta.${k}`;
      return publishedOptionalThemes.reduce(
        (acc, key) => {
          var _a, _b, _c, _d, _e, _f;
          const i18nKey = keyFromI18n(key);
          if (te(i18nKey)) {
            const meta = tm(i18nKey);
            if ((meta == null ? void 0 : meta.name) || (meta == null ? void 0 : meta.description) || (meta == null ? void 0 : meta.image)) {
              acc[key] = {
                name: meta.name || ((_a = DEFAULT_THEME_META[key]) == null ? void 0 : _a.name) || key,
                description: meta.description || ((_b = DEFAULT_THEME_META[key]) == null ? void 0 : _b.description) || "",
                image: meta.image || ((_c = DEFAULT_THEME_META[key]) == null ? void 0 : _c.image)
              };
              return acc;
            }
          }
          acc[key] = {
            name: ((_d = DEFAULT_THEME_META[key]) == null ? void 0 : _d.name) || key,
            description: ((_e = DEFAULT_THEME_META[key]) == null ? void 0 : _e.description) || "",
            image: (_f = DEFAULT_THEME_META[key]) == null ? void 0 : _f.image
          };
          return acc;
        },
        {}
      );
    });
    const themes = computed(
      () => publishedOptionalThemes.map((id) => {
        const meta = themeMetaMap.value[id] || DEFAULT_THEME_META[id] || { name: id, description: "" };
        return { id, name: meta.name, description: meta.description, image: meta.image };
      })
    );
    const themeNameMap = computed(
      () => publishedOptionalThemes.reduce(
        (acc, id) => {
          const meta = themeMetaMap.value[id] || DEFAULT_THEME_META[id];
          acc[id] = (meta == null ? void 0 : meta.name) || id;
          return acc;
        },
        {}
      )
    );
    const activateTheme = async (theme) => {
      var _a;
      isActivating.value = theme;
      try {
        await new Promise((resolve) => setTimeout(resolve, 800));
        const updatedSettings = {
          ...settings.value,
          active_theme: theme
        };
        await $fetch("/api/admin/settings", {
          method: "POST",
          body: updatedSettings
        });
        await fetchSettings(true);
        const themeName = themeNameMap.value[theme] || theme;
        toast.add({
          title: t("admin.themes.toast.activated"),
          description: t("admin.themes.toast.activated_desc", { name: themeName }),
          color: "success"
        });
        setTimeout(() => {
          const el = (void 0).getElementById("active-theme-section");
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
            el.classList.add(
              "ring-2",
              "ring-indigo-500",
              "ring-offset-2",
              "ring-offset-[#050505]"
            );
            setTimeout(() => {
              el.classList.remove(
                "ring-2",
                "ring-indigo-500",
                "ring-offset-2",
                "ring-offset-[#050505]"
              );
            }, 1500);
          }
        }, 100);
      } catch (e) {
        toast.add({
          title: t("admin.themes.toast.failed"),
          description: ((_a = e.data) == null ? void 0 : _a.message) || e.message || t("admin.themes.toast.failed_desc"),
          color: "error"
        });
      } finally {
        isActivating.value = "";
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminSettingsNav = __nuxt_component_2;
      const _component_UIcon = _sfc_main$J;
      const _component_UButton = _sfc_main$E;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto pb-10" }, _attrs))}><div class="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"><div><h1 class="admin-page-title">${ssrInterpolate(_ctx.$t("admin.themes.page.title"))}</h1><p class="admin-page-subtitle">${ssrInterpolate(_ctx.$t("admin.themes.page.subtitle"))}</p></div></div><div class="grid grid-cols-1 lg:grid-cols-12 gap-6">`);
      _push(ssrRenderComponent(_component_AdminSettingsNav, {
        active: "themes",
        onSelect: goToSettingsTab
      }, null, _parent));
      _push(`<div class="lg:col-span-9"><div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"><!--[-->`);
      ssrRenderList(themes.value, (theme) => {
        _push(`<div class="${ssrRenderClass([{ "!border-indigo-500/60 ring-1 ring-indigo-500/25": unref(getSetting)("active_theme") === theme.id }, "group admin-surface-interactive rounded-2xl overflow-hidden flex flex-col"])}"><div class="aspect-video bg-zinc-100 dark:bg-zinc-900 relative overflow-hidden">`);
        if (theme.image) {
          _push(`<img${ssrRenderAttr("src", theme.image)} class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">`);
        } else {
          _push(`<div class="w-full h-full flex items-center justify-center text-zinc-400 dark:text-zinc-600">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:image",
            class: "w-10 h-10"
          }, null, _parent));
          _push(`</div>`);
        }
        if (unref(getSetting)("active_theme") === theme.id) {
          _push(`<div class="absolute top-2.5 right-2.5 bg-zinc-950/90 text-white dark:bg-white/95 dark:text-zinc-950 text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:check-circle-fill",
            class: "w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600"
          }, null, _parent));
          _push(` ${ssrInterpolate(_ctx.$t("admin.themes.card.active"))}</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="p-4.5 flex flex-col flex-1"><h3 class="text-[15px] font-semibold text-zinc-950 dark:text-zinc-50">${ssrInterpolate(theme.name)}</h3><p class="text-xs text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2 flex-1">${ssrInterpolate(theme.description)}</p><div class="mt-4 pt-4 border-t border-zinc-100 dark:border-white/[0.06] flex items-center justify-between">`);
        if (unref(getSetting)("active_theme") !== theme.id) {
          _push(ssrRenderComponent(_component_UButton, {
            color: "neutral",
            variant: "outline",
            size: "sm",
            class: "transition-all duration-300",
            onClick: ($event) => activateTheme(theme.id),
            loading: isActivating.value === theme.id,
            disabled: !!isActivating.value && isActivating.value !== theme.id || !unref(hasAdminPerm)("settings:edit")
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(isActivating.value === theme.id ? _ctx.$t("admin.themes.card.activating") : _ctx.$t("admin.themes.card.activate"))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(isActivating.value === theme.id ? _ctx.$t("admin.themes.card.activating") : _ctx.$t("admin.themes.card.activate")), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        } else {
          _push(ssrRenderComponent(_component_UButton, {
            color: "primary",
            variant: "soft",
            class: "bg-indigo-500/10 text-indigo-400 transition-all duration-500",
            size: "sm",
            icon: "ph:check-circle-fill",
            disabled: ""
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(_ctx.$t("admin.themes.card.currently_active"))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(_ctx.$t("admin.themes.card.currently_active")), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        }
        _push(`</div></div></div>`);
      });
      _push(`<!--]--></div></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/settings/themes.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=themes-BqBm7KzF.mjs.map
