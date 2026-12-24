import { az as useHead, bJ as useCookie, c as useAdminPermissions, am as useAsyncData, av as useRoute, d as useSettings, ae as useAdminExtensions, ao as themeExtensionPermissionCode, aw as stripLocalePrefix, aD as _sfc_main$j, bx as __nuxt_component_7$1, e as _sfc_main$E, n as _sfc_main$J, aj as __nuxt_component_3$2, u as useI18n, a as useToast, a0 as navigateTo, b9 as useState, i as _sfc_main$x, bK as _sfc_main$r, bL as useDebounceFn, bA as useEventListener$1, v as useLocale, j as useAppConfig, k as useComponentUI, l as useForwardPropsEmits, r as reactivePick, z as createReusableTemplate, t as tv, bM as refThrottled, aP as _sfc_main$F, aQ as pickLinkProps, C as get, aS as omit, aR as _sfc_main$G, D as _sfc_main$H, E as _sfc_main$I, g as _sfc_main$C, bN as useActiveElement, P as Primitive } from './server.mjs';
import { _ as __nuxt_component_1$1 } from './SiteLogo-D0E3lSYJ.mjs';
import { defineComponent, ref, withAsyncContext, mergeProps, isRef, unref, computed, withCtx, createVNode, toDisplayString, createTextVNode, openBlock, createBlock, Fragment, renderList, createCommentVNode, withDirectives, vShow, useModel, watch, createSlots, toValue, useSlots, toRef, useTemplateRef, renderSlot, withKeys, mergeModels, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderClass, ssrRenderSlot, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrRenderStyle } from 'vue/server-renderer';
import { u as useLocalizedSettings } from './useLocalizedSettings-coAQHJG8.mjs';
import { _ as _sfc_main$7 } from './Tooltip-aCA0gyzu.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import { _ as _sfc_main$8, u as useKbd } from './Kbd-DZ043y-1.mjs';
import { g as getEstimateSize, L as ListboxItem_default, a as ListboxItemIndicator_default, b as ListboxRoot_default, c as ListboxFilter_default, f as ListboxContent_default, d as ListboxVirtualizer_default, e as ListboxGroup_default, h as injectListboxGroupContext } from './virtualizer-CQoDdhe9.mjs';
import { ii as defu } from '../nitro/nitro.mjs';
import { useFuse } from '@vueuse/integrations/useFuse';
import { useRouter } from 'vue-router';
import { _ as __nuxt_component_8 } from './FullScreenModal-vU8LQOF8.mjs';
import { u as useAdminTicketUnread } from './useAdminTicketUnread-CpN-lV8Z.mjs';
import { S as SETTINGS_NAV_TABS } from './nav-tabs-CPHZ_61Y.mjs';
import { b as buildApayMobileQrPayload, g as generateQrCodeSvg } from './qrcodeSvg-BjzdfNLt.mjs';
import { u as useAdminLocale } from './useAdminLocale-CTNlpErc.mjs';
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
import './arrays-DNHUHQBd.mjs';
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

var ListboxGroupLabel_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ListboxGroupLabel",
  props: {
    for: {
      type: String,
      required: false
    },
    asChild: {
      type: Boolean,
      required: false
    },
    as: {
      type: null,
      required: false,
      default: "div"
    }
  },
  setup(__props) {
    const props = __props;
    const groupContext = injectListboxGroupContext({ id: "" });
    return (_ctx, _cache) => {
      return openBlock(), createBlock(unref(Primitive), mergeProps(props, { id: unref(groupContext).id }), {
        default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
        _: 3
      }, 16, ["id"]);
    };
  }
});
var ListboxGroupLabel_default = ListboxGroupLabel_vue_vue_type_script_setup_true_lang_default;
const useAdminNav = () => {
  const { t } = useI18n();
  const { admin, hasPerm } = useAdminPermissions();
  const hasPermissionFor = (perm) => {
    if (!perm) return true;
    return hasPerm(perm);
  };
  const makeItem = (item) => {
    const existing = item.conditional;
    const children = item.children ? item.children.map(makeItem) : void 0;
    if (item.permission) {
      return {
        ...item,
        children,
        conditional: () => hasPermissionFor(item.permission) && (!existing || existing())
      };
    }
    return {
      ...item,
      children
    };
  };
  const storeSectionBase = {
    titleKey: "admin.nav.store",
    items: [
      { to: "/admin/dashboard", icon: "ph:squares-four", labelKey: "admin.nav.dashboard", exact: true, permission: "dashboard" },
      { to: "/admin/stats", icon: "ph:chart-bar", labelKey: "admin.nav.stats", permission: "stats" },
      { to: "/admin/orders", icon: "ph:shopping-cart", labelKey: "admin.nav.orders", permission: "orders" },
      {
        to: "/admin/products",
        icon: "ph:package",
        labelKey: "admin.nav.products",
        conditional: () => hasPermissionFor("products") || hasPermissionFor("cards") || hasPermissionFor("subscriptions")
      },
      { to: "/admin/customers", icon: "ph:users", labelKey: "admin.nav.customers", permission: "customers" },
      { to: "/admin/tickets", icon: "ph:ticket", labelKey: "admin.nav.tickets", permission: "tickets" },
      { to: "/admin/posts", icon: "ph:newspaper-duotone", labelKey: "admin.nav.blogs", permission: "posts" },
      { to: "/admin/comments", icon: "ph:chat-circle-dots", labelKey: "admin.nav.comments", permission: "posts" },
      { to: "/admin/newsletter", icon: "ph:envelope-simple-open", labelKey: "admin.nav.newsletter", labelFallback: "\u90AE\u4EF6\u8BA2\u9605", permission: "settings" }
    ]
  };
  const storeSection = {
    ...storeSectionBase,
    items: storeSectionBase.items.map(makeItem)
  };
  const configSectionBase = {
    titleKey: "admin.nav.configs",
    items: [
      { to: "/admin/promo", icon: "ph:megaphone-simple", labelKey: "admin.nav.promo", permission: "promo" },
      { to: "/admin/links", icon: "ph:link-simple", labelKey: "admin.nav.links", labelFallback: "\u77ED\u94FE\u8DF3\u8F6C", permission: "links" },
      { to: "/admin/payments", icon: "ph:credit-card", labelKey: "admin.nav.payments", permission: "payments" },
      { to: "/admin/logs", icon: "ph:log", labelKey: "admin.nav.logs", permission: "logs" },
      {
        to: "/admin/settings",
        icon: "ph:gear",
        labelKey: "admin.nav.settings",
        conditional: () => hasPermissionFor("settings") || hasPermissionFor("admins") || hasPermissionFor("releases") || hasPermissionFor("system")
      }
    ]
  };
  const configSection = {
    ...configSectionBase,
    items: configSectionBase.items.map(makeItem)
  };
  const resolveLabel = (item) => {
    if (item.labelKey) {
      try {
        const val = t(item.labelKey);
        if (val && val !== item.labelKey) return val;
        return item.labelFallback || item.labelKey;
      } catch (e) {
        return item.labelFallback || item.labelKey;
      }
    }
    return item.labelFallback || "";
  };
  const resolveSectionTitle = (section) => {
    if (section.titleKey) {
      try {
        return t(section.titleKey);
      } catch (e) {
        return section.titleFallback || section.titleKey;
      }
    }
    return section.titleFallback || "";
  };
  return {
    storeSection,
    configSection,
    resolveLabel,
    resolveSectionTitle,
    adminNavAdmin: admin,
    hasPermissionFor
  };
};
const useAdminNavCollapse = () => {
  const collapsedSections = useCookie("admin_nav_sections_collapsed", {
    default: () => ({}),
    maxAge: 31536e3
  });
  const collapsedGroups = useCookie("admin_nav_groups_collapsed", {
    default: () => ({}),
    maxAge: 31536e3
  });
  const isSectionExpanded = (sectionKey) => {
    var _a;
    return !((_a = collapsedSections.value) == null ? void 0 : _a[sectionKey]);
  };
  const setSectionExpanded = (sectionKey, expanded) => {
    const next = { ...collapsedSections.value || {} };
    if (expanded) {
      delete next[sectionKey];
    } else {
      next[sectionKey] = true;
    }
    collapsedSections.value = next;
  };
  const toggleSection = (sectionKey) => {
    setSectionExpanded(sectionKey, !isSectionExpanded(sectionKey));
  };
  const isGroupExpanded = (groupKey) => {
    var _a;
    return !((_a = collapsedGroups.value) == null ? void 0 : _a[groupKey]);
  };
  const setGroupExpanded = (groupKey, expanded) => {
    const next = { ...collapsedGroups.value || {} };
    if (expanded) {
      delete next[groupKey];
    } else {
      next[groupKey] = true;
    }
    collapsedGroups.value = next;
  };
  const toggleGroup = (groupKey) => {
    setGroupExpanded(groupKey, !isGroupExpanded(groupKey));
  };
  return {
    isSectionExpanded,
    setSectionExpanded,
    toggleSection,
    isGroupExpanded,
    setGroupExpanded,
    toggleGroup
  };
};
const useAdminNavStyle = () => {
  const adminSectionTitleClass = "mb-2 px-2.5 text-[11px] font-medium tracking-wide text-zinc-400 dark:text-zinc-500";
  const adminMobileNavItemClass = "block rounded-lg px-2.5 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-900/[0.04] hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.04] dark:hover:text-white";
  const adminDesktopNavItemClass = "block rounded-lg px-2.5 py-[7px] text-[13px] font-medium transition-colors text-zinc-600 hover:bg-zinc-900/[0.035] hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.04] dark:hover:text-white";
  const adminNavActiveClass = "bg-zinc-900/[0.06] text-zinc-950 font-medium dark:bg-white/[0.08] dark:text-white";
  return {
    adminSectionTitleClass,
    adminMobileNavItemClass,
    adminDesktopNavItemClass,
    adminNavActiveClass
  };
};
const useColorMode = () => {
  return useState("color-mode").value;
};
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "AdminMobileMenu",
  __ssrInlineRender: true,
  props: {
    open: { type: Boolean }
  },
  emits: ["update:open"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const route = useRoute();
    const { getSetting } = useSettings();
    const { getLocalizedSetting } = useLocalizedSettings();
    const { extensionSections } = useAdminExtensions();
    const { storeSection, configSection, resolveLabel, resolveSectionTitle, hasPermissionFor } = useAdminNav();
    const { adminMobileNavItemClass, adminNavActiveClass } = useAdminNavStyle();
    const { isSectionExpanded, toggleSection, isGroupExpanded, toggleGroup } = useAdminNavCollapse();
    const colorMode = useColorMode();
    const brandName = computed(() => String(getLocalizedSetting("site_name") || "APay"));
    const sections = computed(() => {
      const list = [];
      const storeItems = storeSection.items.filter((item) => !item.conditional || item.conditional()).map((item) => {
        if (item.children && item.children.length) {
          const validChildren = item.children.filter((child) => !child.conditional || child.conditional()).map((child) => ({
            type: "link",
            to: child.to,
            icon: child.icon,
            label: resolveLabel(child),
            exact: child.exact
          }));
          if (validChildren.length > 1) {
            return {
              type: "group",
              key: `store-${item.to}`,
              title: resolveLabel(item),
              icon: item.icon,
              order: 0,
              children: validChildren
            };
          }
        }
        return {
          type: "link",
          to: item.to,
          icon: item.icon,
          label: resolveLabel(item),
          exact: item.exact
        };
      });
      if (storeItems.length) {
        list.push({
          key: "store",
          title: resolveSectionTitle(storeSection),
          items: storeItems
        });
      }
      extensionSections.value.forEach((section) => {
        const allowedPages = section.pages.filter(
          (page) => hasPermissionFor(page.permissionCode || themeExtensionPermissionCode(page.extensionKey, page.key))
        );
        if (!allowedPages.length) return;
        const groupsMap = /* @__PURE__ */ new Map();
        const directItems = [];
        allowedPages.forEach((page) => {
          var _a, _b;
          const entry = {
            type: "link",
            to: page.route,
            icon: page.icon,
            label: page.title,
            exact: true,
            order: (_a = page.order) != null ? _a : 99
          };
          if ("group" in page && page.group) {
            const groupKey = `group-${page.group}`;
            const existing = groupsMap.get(groupKey) || {
              title: page.group,
              icon: page.groupIcon || "ph:folder-bold",
              order: (_b = page.groupOrder) != null ? _b : 99,
              children: []
            };
            existing.children.push(entry);
            groupsMap.set(groupKey, existing);
          } else {
            directItems.push(entry);
          }
        });
        const items = [...directItems];
        for (const [key, group] of groupsMap.entries()) {
          items.push({
            type: "group",
            key,
            title: group.title,
            icon: group.icon,
            order: group.order,
            children: group.children
          });
        }
        items.sort((a, b) => {
          var _a, _b;
          return ((_a = a.order) != null ? _a : 0) - ((_b = b.order) != null ? _b : 0);
        });
        list.push({
          key: `extensions-${section.key}`,
          title: section.title,
          items
        });
      });
      const configItems = configSection.items.filter((item) => !item.conditional || item.conditional()).map((item) => ({
        type: "link",
        to: item.to,
        icon: item.icon,
        label: resolveLabel(item),
        exact: item.exact
      }));
      if (configItems.length) {
        list.push({
          key: "config",
          title: resolveSectionTitle(configSection),
          items: configItems
        });
      }
      return list;
    });
    const normalizedCurrentPath = computed(() => stripLocalePrefix(route.path));
    const isActive = (entry) => {
      const currentPath = normalizedCurrentPath.value;
      if (entry.exact) return currentPath === entry.to;
      return currentPath === entry.to || currentPath.startsWith(`${entry.to}/`);
    };
    const isGroupActive = (group) => {
      return group.children.some((child) => isActive(child));
    };
    const isSectionActive = (section) => {
      return section.items.some((item) => item.type === "link" ? isActive(item) : isGroupActive(item));
    };
    const innerOpen = computed({
      get: () => props.open,
      set: (val) => emit("update:open", val)
    });
    const isDark = computed(() => colorMode.value === "dark");
    const toggleColorMode = () => {
      colorMode.preference = colorMode.value === "dark" ? "light" : "dark";
    };
    const closeMenu = () => {
      innerOpen.value = false;
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_USlideover = _sfc_main$j;
      const _component_SiteLogo = __nuxt_component_1$1;
      const _component_ClientOnly = __nuxt_component_7$1;
      const _component_UButton = _sfc_main$E;
      const _component_UIcon = _sfc_main$J;
      const _component_NuxtLink = __nuxt_component_3$2;
      _push(ssrRenderComponent(_component_USlideover, mergeProps({
        open: unref(innerOpen),
        "onUpdate:open": ($event) => isRef(innerOpen) ? innerOpen.value = $event : null,
        side: "left"
      }, _attrs), {
        content: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex h-full flex-col bg-white p-5 text-zinc-900 dark:bg-[#0c0c0e] dark:text-zinc-100"${_scopeId}><div class="mb-5 flex items-center justify-between border-b border-zinc-200/80 pb-4 dark:border-white/[0.06]"${_scopeId}><div class="flex items-center gap-2.5 min-w-0"${_scopeId}>`);
            if (unref(getSetting)("site_logo")) {
              _push2(`<div class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-zinc-200/80 bg-zinc-50 p-1 dark:border-white/[0.08] dark:bg-white/[0.04]"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_SiteLogo, {
                "logo-data": unref(getSetting)("site_logo"),
                alt: unref(brandName),
                "container-class": "w-full h-full"
              }, null, _parent2, _scopeId));
              _push2(`</div>`);
            } else {
              _push2(`<div class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-zinc-900 text-xs font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950"${_scopeId}>${ssrInterpolate((unref(brandName).trim().charAt(0) || "A").toUpperCase())}</div>`);
            }
            _push2(`<span class="truncate text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"${_scopeId}>${ssrInterpolate(unref(brandName))}</span></div><div class="flex items-center gap-1"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_ClientOnly, null, {}, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "ghost",
              size: "sm",
              icon: "ph:x-bold",
              onClick: closeMenu
            }, null, _parent2, _scopeId));
            _push2(`</div></div><nav class="flex flex-1 flex-col gap-3 overflow-y-auto -mx-2 px-2"${_scopeId}><!--[-->`);
            ssrRenderList(unref(sections), (section) => {
              _push2(`<div${_scopeId}><h3 class="${ssrRenderClass(unref(isSectionExpanded)(section.key) ? "mb-1" : "mb-0")}"${_scopeId}><button type="button" class="${ssrRenderClass([!unref(isSectionExpanded)(section.key) && isSectionActive(section) ? "bg-indigo-50/90 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300" : "text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300", "group flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-[11px] font-medium tracking-wide transition-colors cursor-pointer select-none"])}"${ssrRenderAttr("aria-expanded", unref(isSectionExpanded)(section.key))}${_scopeId}><span class="flex items-center gap-1.5 min-w-0 truncate"${_scopeId}><span class="truncate"${_scopeId}>${ssrInterpolate(section.title)}</span>`);
              if (!unref(isSectionExpanded)(section.key) && isSectionActive(section)) {
                _push2(`<span class="h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-indigo-400"${_scopeId}></span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</span>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:caret-down-bold",
                class: ["h-3.5 w-3.5 shrink-0 transition-transform duration-200 opacity-50 group-hover:opacity-100", unref(isSectionExpanded)(section.key) ? "rotate-0" : "-rotate-90"]
              }, null, _parent2, _scopeId));
              _push2(`</button></h3><div class="space-y-0.5 pb-2" style="${ssrRenderStyle(unref(isSectionExpanded)(section.key) ? null : { display: "none" })}"${_scopeId}><!--[-->`);
              ssrRenderList(section.items, (item) => {
                _push2(`<!--[-->`);
                if (item.type === "link") {
                  _push2(ssrRenderComponent(_component_NuxtLink, {
                    to: item.to,
                    class: [unref(adminMobileNavItemClass), isActive(item) ? unref(adminNavActiveClass) : ""],
                    onClick: closeMenu
                  }, {
                    default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                      if (_push3) {
                        _push3(`<div class="flex items-center gap-2.5"${_scopeId2}>`);
                        _push3(ssrRenderComponent(_component_UIcon, {
                          name: item.icon,
                          class: ["w-4 h-4 shrink-0", isActive(item) ? "text-indigo-600 dark:text-indigo-400" : "text-zinc-400 dark:text-zinc-500"]
                        }, null, _parent3, _scopeId2));
                        _push3(`<span class="truncate"${_scopeId2}>${ssrInterpolate(item.label)}</span></div>`);
                      } else {
                        return [
                          createVNode("div", { class: "flex items-center gap-2.5" }, [
                            createVNode(_component_UIcon, {
                              name: item.icon,
                              class: ["w-4 h-4 shrink-0", isActive(item) ? "text-indigo-600 dark:text-indigo-400" : "text-zinc-400 dark:text-zinc-500"]
                            }, null, 8, ["name", "class"]),
                            createVNode("span", { class: "truncate" }, toDisplayString(item.label), 1)
                          ])
                        ];
                      }
                    }),
                    _: 2
                  }, _parent2, _scopeId));
                } else {
                  _push2(`<div class="space-y-0.5"${_scopeId}><button type="button" class="${ssrRenderClass([isGroupActive(item) ? "text-zinc-950 dark:text-white" : "text-zinc-600 hover:bg-zinc-900/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.04]", "flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors cursor-pointer"])}"${_scopeId}><div class="flex items-center gap-2.5 min-w-0 truncate"${_scopeId}>`);
                  _push2(ssrRenderComponent(_component_UIcon, {
                    name: item.icon,
                    class: ["w-4 h-4 shrink-0", isGroupActive(item) ? "text-indigo-600 dark:text-indigo-400" : "text-zinc-400 dark:text-zinc-500"]
                  }, null, _parent2, _scopeId));
                  _push2(`<span class="truncate"${_scopeId}>${ssrInterpolate(item.title)}</span></div>`);
                  _push2(ssrRenderComponent(_component_UIcon, {
                    name: "ph:caret-down-bold",
                    class: ["w-3.5 h-3.5 shrink-0 transition-transform duration-200 opacity-50", unref(isGroupExpanded)(item.key) ? "rotate-0" : "-rotate-90"]
                  }, null, _parent2, _scopeId));
                  _push2(`</button><div class="ml-4 pl-2.5 space-y-0.5 border-l border-zinc-200/80 dark:border-white/[0.08]" style="${ssrRenderStyle(unref(isGroupExpanded)(item.key) ? null : { display: "none" })}"${_scopeId}><!--[-->`);
                  ssrRenderList(item.children, (child) => {
                    _push2(ssrRenderComponent(_component_NuxtLink, {
                      key: child.to,
                      to: child.to,
                      class: [unref(adminMobileNavItemClass), isActive(child) ? unref(adminNavActiveClass) : ""],
                      onClick: closeMenu
                    }, {
                      default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                        if (_push3) {
                          _push3(`<div class="flex items-center gap-2 text-xs"${_scopeId2}>`);
                          _push3(ssrRenderComponent(_component_UIcon, {
                            name: child.icon,
                            class: ["w-3.5 h-3.5 shrink-0", isActive(child) ? "text-indigo-600 dark:text-indigo-400" : "text-zinc-400"]
                          }, null, _parent3, _scopeId2));
                          _push3(`<span class="truncate"${_scopeId2}>${ssrInterpolate(child.label)}</span></div>`);
                        } else {
                          return [
                            createVNode("div", { class: "flex items-center gap-2 text-xs" }, [
                              createVNode(_component_UIcon, {
                                name: child.icon,
                                class: ["w-3.5 h-3.5 shrink-0", isActive(child) ? "text-indigo-600 dark:text-indigo-400" : "text-zinc-400"]
                              }, null, 8, ["name", "class"]),
                              createVNode("span", { class: "truncate" }, toDisplayString(child.label), 1)
                            ])
                          ];
                        }
                      }),
                      _: 2
                    }, _parent2, _scopeId));
                  });
                  _push2(`<!--]--></div></div>`);
                }
                _push2(`<!--]-->`);
              });
              _push2(`<!--]--></div></div>`);
            });
            _push2(`<!--]--></nav><div class="mt-4 flex items-center justify-between gap-2 border-t border-zinc-200/80 pt-3 dark:border-white/[0.06]"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "outline",
              size: "sm",
              "trailing-icon": "ph:arrow-up-right",
              to: "/",
              target: "_blank",
              class: "flex-1 justify-center rounded-lg text-xs",
              onClick: closeMenu
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(_ctx.$t("admin.header.viewStore"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(_ctx.$t("admin.header.viewStore")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "flex h-full flex-col bg-white p-5 text-zinc-900 dark:bg-[#0c0c0e] dark:text-zinc-100" }, [
                createVNode("div", { class: "mb-5 flex items-center justify-between border-b border-zinc-200/80 pb-4 dark:border-white/[0.06]" }, [
                  createVNode("div", { class: "flex items-center gap-2.5 min-w-0" }, [
                    unref(getSetting)("site_logo") ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-zinc-200/80 bg-zinc-50 p-1 dark:border-white/[0.08] dark:bg-white/[0.04]"
                    }, [
                      createVNode(_component_SiteLogo, {
                        "logo-data": unref(getSetting)("site_logo"),
                        alt: unref(brandName),
                        "container-class": "w-full h-full"
                      }, null, 8, ["logo-data", "alt"])
                    ])) : (openBlock(), createBlock("div", {
                      key: 1,
                      class: "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-zinc-900 text-xs font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950"
                    }, toDisplayString((unref(brandName).trim().charAt(0) || "A").toUpperCase()), 1)),
                    createVNode("span", { class: "truncate text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50" }, toDisplayString(unref(brandName)), 1)
                  ]),
                  createVNode("div", { class: "flex items-center gap-1" }, [
                    createVNode(_component_ClientOnly, null, {
                      default: withCtx(() => [
                        createVNode(_component_UButton, {
                          color: "neutral",
                          variant: "ghost",
                          size: "sm",
                          icon: unref(isDark) ? "ph:sun-dim" : "ph:moon",
                          "aria-label": unref(isDark) ? "Switch to light mode" : "Switch to dark mode",
                          onClick: toggleColorMode
                        }, null, 8, ["icon", "aria-label"])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_UButton, {
                      color: "neutral",
                      variant: "ghost",
                      size: "sm",
                      icon: "ph:x-bold",
                      onClick: closeMenu
                    })
                  ])
                ]),
                createVNode("nav", { class: "flex flex-1 flex-col gap-3 overflow-y-auto -mx-2 px-2" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(unref(sections), (section) => {
                    return openBlock(), createBlock("div", {
                      key: section.key
                    }, [
                      createVNode("h3", {
                        class: unref(isSectionExpanded)(section.key) ? "mb-1" : "mb-0"
                      }, [
                        createVNode("button", {
                          type: "button",
                          class: ["group flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-[11px] font-medium tracking-wide transition-colors cursor-pointer select-none", !unref(isSectionExpanded)(section.key) && isSectionActive(section) ? "bg-indigo-50/90 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300" : "text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300"],
                          "aria-expanded": unref(isSectionExpanded)(section.key),
                          onClick: ($event) => unref(toggleSection)(section.key)
                        }, [
                          createVNode("span", { class: "flex items-center gap-1.5 min-w-0 truncate" }, [
                            createVNode("span", { class: "truncate" }, toDisplayString(section.title), 1),
                            !unref(isSectionExpanded)(section.key) && isSectionActive(section) ? (openBlock(), createBlock("span", {
                              key: 0,
                              class: "h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-indigo-400"
                            })) : createCommentVNode("", true)
                          ]),
                          createVNode(_component_UIcon, {
                            name: "ph:caret-down-bold",
                            class: ["h-3.5 w-3.5 shrink-0 transition-transform duration-200 opacity-50 group-hover:opacity-100", unref(isSectionExpanded)(section.key) ? "rotate-0" : "-rotate-90"]
                          }, null, 8, ["class"])
                        ], 10, ["aria-expanded", "onClick"])
                      ], 2),
                      withDirectives(createVNode("div", { class: "space-y-0.5 pb-2" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(section.items, (item) => {
                          return openBlock(), createBlock(Fragment, {
                            key: item.type === "link" ? item.to : item.key
                          }, [
                            item.type === "link" ? (openBlock(), createBlock(_component_NuxtLink, {
                              key: 0,
                              to: item.to,
                              class: [unref(adminMobileNavItemClass), isActive(item) ? unref(adminNavActiveClass) : ""],
                              onClick: closeMenu
                            }, {
                              default: withCtx(() => [
                                createVNode("div", { class: "flex items-center gap-2.5" }, [
                                  createVNode(_component_UIcon, {
                                    name: item.icon,
                                    class: ["w-4 h-4 shrink-0", isActive(item) ? "text-indigo-600 dark:text-indigo-400" : "text-zinc-400 dark:text-zinc-500"]
                                  }, null, 8, ["name", "class"]),
                                  createVNode("span", { class: "truncate" }, toDisplayString(item.label), 1)
                                ])
                              ]),
                              _: 2
                            }, 1032, ["to", "class"])) : (openBlock(), createBlock("div", {
                              key: 1,
                              class: "space-y-0.5"
                            }, [
                              createVNode("button", {
                                type: "button",
                                class: ["flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors cursor-pointer", isGroupActive(item) ? "text-zinc-950 dark:text-white" : "text-zinc-600 hover:bg-zinc-900/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.04]"],
                                onClick: ($event) => unref(toggleGroup)(item.key)
                              }, [
                                createVNode("div", { class: "flex items-center gap-2.5 min-w-0 truncate" }, [
                                  createVNode(_component_UIcon, {
                                    name: item.icon,
                                    class: ["w-4 h-4 shrink-0", isGroupActive(item) ? "text-indigo-600 dark:text-indigo-400" : "text-zinc-400 dark:text-zinc-500"]
                                  }, null, 8, ["name", "class"]),
                                  createVNode("span", { class: "truncate" }, toDisplayString(item.title), 1)
                                ]),
                                createVNode(_component_UIcon, {
                                  name: "ph:caret-down-bold",
                                  class: ["w-3.5 h-3.5 shrink-0 transition-transform duration-200 opacity-50", unref(isGroupExpanded)(item.key) ? "rotate-0" : "-rotate-90"]
                                }, null, 8, ["class"])
                              ], 10, ["onClick"]),
                              withDirectives(createVNode("div", { class: "ml-4 pl-2.5 space-y-0.5 border-l border-zinc-200/80 dark:border-white/[0.08]" }, [
                                (openBlock(true), createBlock(Fragment, null, renderList(item.children, (child) => {
                                  return openBlock(), createBlock(_component_NuxtLink, {
                                    key: child.to,
                                    to: child.to,
                                    class: [unref(adminMobileNavItemClass), isActive(child) ? unref(adminNavActiveClass) : ""],
                                    onClick: closeMenu
                                  }, {
                                    default: withCtx(() => [
                                      createVNode("div", { class: "flex items-center gap-2 text-xs" }, [
                                        createVNode(_component_UIcon, {
                                          name: child.icon,
                                          class: ["w-3.5 h-3.5 shrink-0", isActive(child) ? "text-indigo-600 dark:text-indigo-400" : "text-zinc-400"]
                                        }, null, 8, ["name", "class"]),
                                        createVNode("span", { class: "truncate" }, toDisplayString(child.label), 1)
                                      ])
                                    ]),
                                    _: 2
                                  }, 1032, ["to", "class"]);
                                }), 128))
                              ], 512), [
                                [vShow, unref(isGroupExpanded)(item.key)]
                              ])
                            ]))
                          ], 64);
                        }), 128))
                      ], 512), [
                        [vShow, unref(isSectionExpanded)(section.key)]
                      ])
                    ]);
                  }), 128))
                ]),
                createVNode("div", { class: "mt-4 flex items-center justify-between gap-2 border-t border-zinc-200/80 pt-3 dark:border-white/[0.06]" }, [
                  createVNode(_component_UButton, {
                    color: "neutral",
                    variant: "outline",
                    size: "sm",
                    "trailing-icon": "ph:arrow-up-right",
                    to: "/",
                    target: "_blank",
                    class: "flex-1 justify-center rounded-lg text-xs",
                    onClick: closeMenu
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(_ctx.$t("admin.header.viewStore")), 1)
                    ]),
                    _: 1
                  })
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AdminMobileMenu.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
const __nuxt_component_0 = Object.assign(_sfc_main$6, { __name: "AdminMobileMenu" });
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "AdminSidebar",
  __ssrInlineRender: true,
  props: {
    "collapsed": { type: Boolean, ...{ default: false } },
    "collapsedModifiers": {}
  },
  emits: ["update:collapsed"],
  setup(__props) {
    const collapsed = useModel(__props, "collapsed");
    const route = useRoute();
    const { getSetting } = useSettings();
    const { getLocalizedSetting } = useLocalizedSettings();
    const { extensionSections } = useAdminExtensions();
    const { storeSection, configSection, resolveLabel, resolveSectionTitle, hasPermissionFor } = useAdminNav();
    const {
      isSectionExpanded,
      setSectionExpanded,
      isGroupExpanded,
      setGroupExpanded
    } = useAdminNavCollapse();
    const brandName = computed(() => String(getLocalizedSetting("site_name") || "APay"));
    const brandInitial = computed(() => (brandName.value.trim().charAt(0) || "A").toUpperCase());
    const sections = computed(() => {
      const list = [];
      const storeItems = storeSection.items.filter((item) => !item.conditional || item.conditional()).map((item) => {
        if (item.children && item.children.length) {
          const validChildren = item.children.filter((child) => !child.conditional || child.conditional()).map((child) => ({
            type: "link",
            to: child.to,
            icon: child.icon,
            label: resolveLabel(child),
            exact: child.exact
          }));
          if (validChildren.length > 1) {
            return {
              type: "group",
              key: `store-${item.to}`,
              title: resolveLabel(item),
              icon: item.icon,
              order: 0,
              children: validChildren
            };
          }
        }
        return {
          type: "link",
          to: item.to,
          icon: item.icon,
          label: resolveLabel(item),
          exact: item.exact
        };
      });
      if (storeItems.length > 0) {
        list.push({
          key: "store",
          title: resolveSectionTitle(storeSection),
          items: storeItems
        });
      }
      extensionSections.value.forEach((section) => {
        const allowedExtensionPages = section.pages.filter(
          (page) => hasPermissionFor(page.permissionCode || themeExtensionPermissionCode(page.extensionKey, page.key))
        );
        if (!allowedExtensionPages.length) return;
        const groupsMap = /* @__PURE__ */ new Map();
        const directItems = [];
        allowedExtensionPages.forEach((page) => {
          var _a, _b;
          const entry = {
            type: "link",
            to: page.route,
            icon: page.icon,
            label: page.title,
            exact: true,
            order: (_a = page.order) != null ? _a : 99
          };
          if ("group" in page && page.group) {
            const groupKey = `group-${page.group}`;
            const existing = groupsMap.get(groupKey) || {
              title: page.group,
              icon: page.groupIcon || "ph:folder-bold",
              order: (_b = page.groupOrder) != null ? _b : 99,
              children: []
            };
            existing.children.push(entry);
            groupsMap.set(groupKey, existing);
          } else {
            directItems.push(entry);
          }
        });
        const sectionItems = [...directItems];
        for (const [key, group] of groupsMap.entries()) {
          sectionItems.push({
            type: "group",
            key,
            title: group.title,
            icon: group.icon,
            order: group.order,
            children: group.children
          });
        }
        sectionItems.sort((a, b) => {
          var _a, _b;
          return ((_a = a.order) != null ? _a : 0) - ((_b = b.order) != null ? _b : 0);
        });
        list.push({
          key: `extensions-${section.key}`,
          title: section.title,
          items: sectionItems
        });
      });
      const configItems = configSection.items.filter((item) => !item.conditional || item.conditional()).map((item) => ({
        type: "link",
        to: item.to,
        icon: item.icon,
        label: resolveLabel(item),
        exact: item.exact
      }));
      if (configItems.length > 0) {
        list.push({
          key: "config",
          title: resolveSectionTitle(configSection),
          items: configItems
        });
      }
      return list;
    });
    const normalizedCurrentPath = computed(() => stripLocalePrefix(route.path));
    const isActive = (entry) => {
      const currentPath = normalizedCurrentPath.value;
      if (entry.exact) return currentPath === entry.to;
      return currentPath === entry.to || currentPath.startsWith(`${entry.to}/`);
    };
    const isGroupActive = (group) => {
      return group.children.some((child) => isActive(child));
    };
    const isSectionActive = (section) => {
      return section.items.some((item) => item.type === "link" ? isActive(item) : isGroupActive(item));
    };
    watch(normalizedCurrentPath, (currentPath, prevPath) => {
      if (prevPath === void 0 || currentPath === prevPath) return;
      for (const section of sections.value) {
        for (const item of section.items) {
          if (item.type === "group" && item.children.some((c) => c.to === currentPath || currentPath.startsWith(`${c.to}/`))) {
            setGroupExpanded(item.key, true);
          }
        }
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_3$2;
      const _component_SiteLogo = __nuxt_component_1$1;
      const _component_UIcon = _sfc_main$J;
      const _component_UTooltip = _sfc_main$7;
      _push(`<aside${ssrRenderAttrs(mergeProps({
        class: ["fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-zinc-200/65 bg-white transition-[width] duration-200 dark:border-white/[0.06] dark:bg-[#0c0c0e] md:flex", collapsed.value ? "w-16" : "w-[236px]"]
      }, _attrs))} data-v-a34c7c0b><div class="${ssrRenderClass([collapsed.value ? "justify-center px-2" : "justify-between px-4", "flex h-14 shrink-0 items-center border-b border-zinc-200/75 dark:border-white/[0.06]"])}" data-v-a34c7c0b>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/dashboard",
        class: "group flex items-center gap-2.5 min-w-0",
        title: brandName.value
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (unref(getSetting)("site_logo")) {
              _push2(`<div class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-zinc-200/80 bg-zinc-50 p-1 dark:border-white/[0.08] dark:bg-white/[0.04]" data-v-a34c7c0b${_scopeId}>`);
              _push2(ssrRenderComponent(_component_SiteLogo, {
                "logo-data": unref(getSetting)("site_logo"),
                alt: brandName.value,
                "container-class": "w-full h-full"
              }, null, _parent2, _scopeId));
              _push2(`</div>`);
            } else {
              _push2(`<div class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-zinc-900 text-xs font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950" data-v-a34c7c0b${_scopeId}>${ssrInterpolate(brandInitial.value)}</div>`);
            }
            if (!collapsed.value) {
              _push2(`<div class="flex items-center gap-2 min-w-0" data-v-a34c7c0b${_scopeId}><span class="truncate text-[14px] font-semibold tracking-tight text-zinc-950 dark:text-zinc-50" data-v-a34c7c0b${_scopeId}>${ssrInterpolate(brandName.value)}</span><span class="shrink-0 rounded-md border border-zinc-200/80 bg-zinc-100/80 px-1.5 py-0.5 font-mono text-[10px] font-medium text-zinc-500 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-zinc-400" data-v-a34c7c0b${_scopeId}> Admin </span></div>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              unref(getSetting)("site_logo") ? (openBlock(), createBlock("div", {
                key: 0,
                class: "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-zinc-200/80 bg-zinc-50 p-1 dark:border-white/[0.08] dark:bg-white/[0.04]"
              }, [
                createVNode(_component_SiteLogo, {
                  "logo-data": unref(getSetting)("site_logo"),
                  alt: brandName.value,
                  "container-class": "w-full h-full"
                }, null, 8, ["logo-data", "alt"])
              ])) : (openBlock(), createBlock("div", {
                key: 1,
                class: "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-zinc-900 text-xs font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950"
              }, toDisplayString(brandInitial.value), 1)),
              !collapsed.value ? (openBlock(), createBlock("div", {
                key: 2,
                class: "flex items-center gap-2 min-w-0"
              }, [
                createVNode("span", { class: "truncate text-[14px] font-semibold tracking-tight text-zinc-950 dark:text-zinc-50" }, toDisplayString(brandName.value), 1),
                createVNode("span", { class: "shrink-0 rounded-md border border-zinc-200/80 bg-zinc-100/80 px-1.5 py-0.5 font-mono text-[10px] font-medium text-zinc-500 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-zinc-400" }, " Admin ")
              ])) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="admin-sidebar-scrollbar flex-1 overflow-y-auto overflow-x-hidden px-2.5 py-4" data-v-a34c7c0b><div class="${ssrRenderClass(collapsed.value ? "space-y-4" : "space-y-4")}" data-v-a34c7c0b><!--[-->`);
      ssrRenderList(sections.value, (section, sectionIdx) => {
        _push(`<div data-v-a34c7c0b>`);
        if (!collapsed.value) {
          _push(`<h3 class="${ssrRenderClass(unref(isSectionExpanded)(section.key) ? "mb-1" : "mb-0")}" data-v-a34c7c0b><button type="button" class="${ssrRenderClass([!unref(isSectionExpanded)(section.key) && isSectionActive(section) ? "bg-indigo-50/90 text-indigo-700 hover:bg-indigo-100/80 dark:bg-indigo-500/10 dark:text-indigo-300 dark:hover:bg-indigo-500/15" : "text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300", "group flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1 text-[11px] font-medium tracking-wide transition-colors cursor-pointer select-none"])}"${ssrRenderAttr("aria-expanded", unref(isSectionExpanded)(section.key))} data-v-a34c7c0b><span class="flex items-center gap-1.5 min-w-0 truncate" data-v-a34c7c0b><span class="truncate" data-v-a34c7c0b>${ssrInterpolate(section.title)}</span>`);
          if (!unref(isSectionExpanded)(section.key) && isSectionActive(section)) {
            _push(`<span class="h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-indigo-400" data-v-a34c7c0b></span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</span>`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:caret-down-bold",
            class: ["h-3 w-3 shrink-0 transition-transform duration-200 opacity-50 group-hover:opacity-100", unref(isSectionExpanded)(section.key) ? "rotate-0" : "-rotate-90"]
          }, null, _parent));
          _push(`</button></h3>`);
        } else if (sectionIdx > 0) {
          _push(`<div class="mx-2 mb-3 border-t border-zinc-200/80 dark:border-white/[0.06]" data-v-a34c7c0b></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<nav class="space-y-0.5" style="${ssrRenderStyle(collapsed.value || unref(isSectionExpanded)(section.key) ? null : { display: "none" })}" data-v-a34c7c0b><!--[-->`);
        ssrRenderList(section.items, (item) => {
          _push(`<!--[-->`);
          if (item.type === "link") {
            _push(ssrRenderComponent(_component_UTooltip, {
              text: item.label,
              disabled: !collapsed.value,
              content: { side: "right" }
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(_component_NuxtLink, {
                    to: item.to,
                    class: ["group relative flex items-center gap-2.5 rounded-lg py-[7px] text-[13px] transition-colors", [
                      collapsed.value ? "justify-center px-0" : "px-2.5",
                      isActive(item) ? "bg-zinc-900/[0.06] font-medium text-zinc-950 dark:bg-white/[0.08] dark:text-white" : "text-zinc-600 hover:bg-zinc-900/[0.035] hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.04] dark:hover:text-zinc-100"
                    ]]
                  }, {
                    default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                      if (_push3) {
                        if (isActive(item) && !collapsed.value) {
                          _push3(`<span class="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] rounded-full bg-indigo-600 dark:bg-indigo-400" data-v-a34c7c0b${_scopeId2}></span>`);
                        } else {
                          _push3(`<!---->`);
                        }
                        _push3(ssrRenderComponent(_component_UIcon, {
                          name: item.icon,
                          class: ["h-4 w-4 shrink-0 transition-colors", isActive(item) ? "text-indigo-600 dark:text-indigo-400" : "text-zinc-400 group-hover:text-zinc-700 dark:text-zinc-500 dark:group-hover:text-zinc-200"]
                        }, null, _parent3, _scopeId2));
                        if (!collapsed.value) {
                          _push3(`<span class="truncate" data-v-a34c7c0b${_scopeId2}>${ssrInterpolate(item.label)}</span>`);
                        } else {
                          _push3(`<!---->`);
                        }
                      } else {
                        return [
                          isActive(item) && !collapsed.value ? (openBlock(), createBlock("span", {
                            key: 0,
                            class: "absolute left-0 top-1.5 bottom-1.5 w-[2.5px] rounded-full bg-indigo-600 dark:bg-indigo-400"
                          })) : createCommentVNode("", true),
                          createVNode(_component_UIcon, {
                            name: item.icon,
                            class: ["h-4 w-4 shrink-0 transition-colors", isActive(item) ? "text-indigo-600 dark:text-indigo-400" : "text-zinc-400 group-hover:text-zinc-700 dark:text-zinc-500 dark:group-hover:text-zinc-200"]
                          }, null, 8, ["name", "class"]),
                          !collapsed.value ? (openBlock(), createBlock("span", {
                            key: 1,
                            class: "truncate"
                          }, toDisplayString(item.label), 1)) : createCommentVNode("", true)
                        ];
                      }
                    }),
                    _: 2
                  }, _parent2, _scopeId));
                } else {
                  return [
                    createVNode(_component_NuxtLink, {
                      to: item.to,
                      class: ["group relative flex items-center gap-2.5 rounded-lg py-[7px] text-[13px] transition-colors", [
                        collapsed.value ? "justify-center px-0" : "px-2.5",
                        isActive(item) ? "bg-zinc-900/[0.06] font-medium text-zinc-950 dark:bg-white/[0.08] dark:text-white" : "text-zinc-600 hover:bg-zinc-900/[0.035] hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.04] dark:hover:text-zinc-100"
                      ]]
                    }, {
                      default: withCtx(() => [
                        isActive(item) && !collapsed.value ? (openBlock(), createBlock("span", {
                          key: 0,
                          class: "absolute left-0 top-1.5 bottom-1.5 w-[2.5px] rounded-full bg-indigo-600 dark:bg-indigo-400"
                        })) : createCommentVNode("", true),
                        createVNode(_component_UIcon, {
                          name: item.icon,
                          class: ["h-4 w-4 shrink-0 transition-colors", isActive(item) ? "text-indigo-600 dark:text-indigo-400" : "text-zinc-400 group-hover:text-zinc-700 dark:text-zinc-500 dark:group-hover:text-zinc-200"]
                        }, null, 8, ["name", "class"]),
                        !collapsed.value ? (openBlock(), createBlock("span", {
                          key: 1,
                          class: "truncate"
                        }, toDisplayString(item.label), 1)) : createCommentVNode("", true)
                      ]),
                      _: 2
                    }, 1032, ["to", "class"])
                  ];
                }
              }),
              _: 2
            }, _parent));
          } else {
            _push(`<div class="space-y-0.5" data-v-a34c7c0b>`);
            if (!collapsed.value) {
              _push(`<!--[--><button type="button" class="${ssrRenderClass([isGroupActive(item) ? "text-zinc-950 dark:text-white" : "text-zinc-600 hover:bg-zinc-900/[0.035] hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.04] dark:hover:text-zinc-100", "group flex w-full items-center justify-between gap-2.5 rounded-lg px-2.5 py-[7px] text-[13px] font-medium transition-colors cursor-pointer"])}" data-v-a34c7c0b><div class="flex items-center gap-2.5 min-w-0 truncate" data-v-a34c7c0b>`);
              _push(ssrRenderComponent(_component_UIcon, {
                name: item.icon,
                class: ["h-4 w-4 shrink-0", isGroupActive(item) ? "text-indigo-600 dark:text-indigo-400" : "text-zinc-400 dark:text-zinc-500"]
              }, null, _parent));
              _push(`<span class="truncate" data-v-a34c7c0b>${ssrInterpolate(item.title)}</span></div>`);
              _push(ssrRenderComponent(_component_UIcon, {
                name: "ph:caret-down-bold",
                class: ["h-3 w-3 shrink-0 transition-transform duration-200 opacity-50 group-hover:opacity-100", unref(isGroupExpanded)(item.key) ? "rotate-0" : "-rotate-90"]
              }, null, _parent));
              _push(`</button><div class="ml-4 space-y-0.5 border-l border-zinc-200/80 pl-2.5 dark:border-white/[0.08]" style="${ssrRenderStyle(unref(isGroupExpanded)(item.key) ? null : { display: "none" })}" data-v-a34c7c0b><!--[-->`);
              ssrRenderList(item.children, (child) => {
                _push(ssrRenderComponent(_component_NuxtLink, {
                  key: child.to,
                  to: child.to,
                  class: ["group flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs transition-colors", isActive(child) ? "bg-zinc-900/[0.06] font-medium text-zinc-950 dark:bg-white/[0.08] dark:text-white" : "text-zinc-500 hover:bg-zinc-900/[0.035] hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.04] dark:hover:text-zinc-100"]
                }, {
                  default: withCtx((_, _push2, _parent2, _scopeId) => {
                    if (_push2) {
                      _push2(ssrRenderComponent(_component_UIcon, {
                        name: child.icon,
                        class: ["h-3.5 w-3.5 shrink-0", isActive(child) ? "text-indigo-600 dark:text-indigo-400" : "opacity-65"]
                      }, null, _parent2, _scopeId));
                      _push2(`<span class="truncate" data-v-a34c7c0b${_scopeId}>${ssrInterpolate(child.label)}</span>`);
                    } else {
                      return [
                        createVNode(_component_UIcon, {
                          name: child.icon,
                          class: ["h-3.5 w-3.5 shrink-0", isActive(child) ? "text-indigo-600 dark:text-indigo-400" : "opacity-65"]
                        }, null, 8, ["name", "class"]),
                        createVNode("span", { class: "truncate" }, toDisplayString(child.label), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent));
              });
              _push(`<!--]--></div><!--]-->`);
            } else {
              _push(ssrRenderComponent(_component_UTooltip, {
                text: `${item.title} (${item.children.map((c) => c.label).join(" \xB7 ")})`,
                content: { side: "right" }
              }, {
                default: withCtx((_, _push2, _parent2, _scopeId) => {
                  if (_push2) {
                    _push2(`<button type="button" class="${ssrRenderClass([isGroupActive(item) ? "bg-zinc-900/[0.06] text-indigo-600 dark:bg-white/[0.08] dark:text-indigo-400" : "text-zinc-500 hover:bg-zinc-900/[0.035] hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.04] dark:hover:text-white", "group flex w-full items-center justify-center rounded-lg py-[7px] text-[13px] transition-colors cursor-pointer"])}" data-v-a34c7c0b${_scopeId}>`);
                    _push2(ssrRenderComponent(_component_UIcon, {
                      name: item.icon,
                      class: "h-4 w-4 shrink-0"
                    }, null, _parent2, _scopeId));
                    _push2(`</button>`);
                  } else {
                    return [
                      createVNode("button", {
                        type: "button",
                        class: ["group flex w-full items-center justify-center rounded-lg py-[7px] text-[13px] transition-colors cursor-pointer", isGroupActive(item) ? "bg-zinc-900/[0.06] text-indigo-600 dark:bg-white/[0.08] dark:text-indigo-400" : "text-zinc-500 hover:bg-zinc-900/[0.035] hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.04] dark:hover:text-white"],
                        onClick: ($event) => {
                          collapsed.value = false;
                          unref(setSectionExpanded)(section.key, true);
                          unref(setGroupExpanded)(item.key, true);
                        }
                      }, [
                        createVNode(_component_UIcon, {
                          name: item.icon,
                          class: "h-4 w-4 shrink-0"
                        }, null, 8, ["name"])
                      ], 10, ["onClick"])
                    ];
                  }
                }),
                _: 2
              }, _parent));
            }
            _push(`</div>`);
          }
          _push(`<!--]-->`);
        });
        _push(`<!--]--></nav></div>`);
      });
      _push(`<!--]--></div></div><div class="${ssrRenderClass([collapsed.value ? "justify-center" : "justify-between", "flex shrink-0 items-center border-t border-zinc-200/75 p-2.5 dark:border-white/[0.06]"])}" data-v-a34c7c0b>`);
      if (!collapsed.value) {
        _push(`<button type="button" class="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.05] dark:hover:text-zinc-100 cursor-pointer"${ssrRenderAttr("aria-label", _ctx.$t("admin.nav.collapse", "\u6536\u8D77\u4FA7\u8FB9\u680F"))} data-v-a34c7c0b><span class="flex items-center gap-2" data-v-a34c7c0b>`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:sidebar-simple",
          class: "h-4 w-4 shrink-0"
        }, null, _parent));
        _push(`<span data-v-a34c7c0b>${ssrInterpolate(_ctx.$t("admin.nav.collapse", "\u6536\u8D77\u4FA7\u8FB9\u680F"))}</span></span>`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:caret-left-bold",
          class: "h-3 w-3 opacity-50"
        }, null, _parent));
        _push(`</button>`);
      } else {
        _push(ssrRenderComponent(_component_UTooltip, {
          text: _ctx.$t("admin.nav.expand", "\u5C55\u5F00\u4FA7\u8FB9\u680F"),
          content: { side: "right" }
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<button type="button" class="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-white cursor-pointer"${ssrRenderAttr("aria-label", _ctx.$t("admin.nav.expand", "\u5C55\u5F00\u4FA7\u8FB9\u680F"))} data-v-a34c7c0b${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:sidebar-simple",
                class: "h-4 w-4 shrink-0"
              }, null, _parent2, _scopeId));
              _push2(`</button>`);
            } else {
              return [
                createVNode("button", {
                  type: "button",
                  class: "flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-white cursor-pointer",
                  "aria-label": _ctx.$t("admin.nav.expand", "\u5C55\u5F00\u4FA7\u8FB9\u680F"),
                  onClick: ($event) => collapsed.value = false
                }, [
                  createVNode(_component_UIcon, {
                    name: "ph:sidebar-simple",
                    class: "h-4 w-4 shrink-0"
                  })
                ], 8, ["aria-label", "onClick"])
              ];
            }
          }),
          _: 1
        }, _parent));
      }
      _push(`</div></aside>`);
    };
  }
});
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AdminSidebar.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const __nuxt_component_1 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$5, [["__scopeId", "data-v-a34c7c0b"]]), { __name: "AdminSidebar" });
const htmlEscapes = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
};
function escapeHTML(str) {
  return str.replace(/[&<>"']/g, (char) => htmlEscapes[char]);
}
function isAlreadyEscaped(str) {
  return /&(?:amp|lt|gt|quot|#39);/.test(str);
}
function sanitize(str) {
  if (isAlreadyEscaped(str)) {
    return str;
  }
  return escapeHTML(str);
}
function truncateHTMLFromStart(html, maxLength) {
  let truncated = "";
  let totalLength = 0;
  let insideTag = false;
  for (let i = html.length - 1; i >= 0; i--) {
    if (html[i] === ">") {
      insideTag = true;
    } else if (html[i] === "<") {
      insideTag = false;
      truncated = html[i] + truncated;
      continue;
    }
    if (!insideTag) {
      totalLength++;
    }
    if (totalLength <= maxLength) {
      truncated = html[i] + truncated;
    } else {
      truncated = "..." + truncated;
      break;
    }
  }
  return truncated;
}
function highlight(item, searchTerm, forceKey, omitKeys) {
  var _a;
  function generateHighlightedText(value, indices = []) {
    value = value || "";
    let content = "";
    let nextUnhighlightedRegionStartingIndex = 0;
    indices.forEach((region) => {
      if (region.length === 2 && region[0] === region[1]) {
        return;
      }
      const lastIndiceNextIndex = region[1] + 1;
      const isMatched = lastIndiceNextIndex - region[0] >= searchTerm.length;
      content += [
        sanitize(value.substring(nextUnhighlightedRegionStartingIndex, region[0])),
        isMatched && `<mark>`,
        sanitize(value.substring(region[0], lastIndiceNextIndex)),
        isMatched && "</mark>"
      ].filter(Boolean).join("");
      nextUnhighlightedRegionStartingIndex = lastIndiceNextIndex;
    });
    content += sanitize(value.substring(nextUnhighlightedRegionStartingIndex));
    const markIndex = content.indexOf("<mark>");
    if (markIndex !== -1) {
      content = truncateHTMLFromStart(content, content.length - markIndex);
    }
    return content;
  }
  if (!((_a = item.matches) == null ? void 0 : _a.length)) {
    return;
  }
  for (const match of item.matches) {
    if (forceKey && match.key !== forceKey) {
      continue;
    }
    if (omitKeys == null ? void 0 : omitKeys.includes(match.key)) {
      continue;
    }
    return generateHighlightedText(match.value, match.indices);
  }
}
const theme = {
  "slots": {
    "root": "flex flex-col min-h-0 min-w-0 divide-y divide-default",
    "input": "",
    "close": "",
    "back": "p-0",
    "content": "relative overflow-hidden flex flex-col",
    "footer": "p-1",
    "viewport": "relative scroll-py-1 overflow-y-auto flex-1 focus:outline-none",
    "group": "p-1 isolate",
    "empty": "text-center text-muted",
    "label": "font-semibold text-highlighted",
    "item": "group relative w-full flex items-start select-none outline-none before:absolute before:z-[-1] before:inset-px before:rounded-md data-disabled:cursor-not-allowed data-disabled:opacity-75",
    "itemLeadingIcon": "shrink-0",
    "itemLeadingAvatar": "shrink-0",
    "itemLeadingAvatarSize": "",
    "itemLeadingChip": "shrink-0",
    "itemLeadingChipSize": "",
    "itemTrailing": "ms-auto inline-flex items-center",
    "itemTrailingIcon": "shrink-0",
    "itemTrailingHighlightedIcon": "shrink-0 text-dimmed hidden group-data-highlighted:inline-flex",
    "itemTrailingKbds": "hidden lg:inline-flex items-center shrink-0",
    "itemTrailingKbdsSize": "",
    "itemWrapper": "flex-1 flex flex-col text-start min-w-0",
    "itemLabel": "truncate space-x-1 text-dimmed",
    "itemDescription": "truncate text-muted",
    "itemLabelBase": "text-highlighted [&>mark]:text-inverted [&>mark]:bg-primary",
    "itemLabelPrefix": "text-default",
    "itemLabelSuffix": "text-dimmed [&>mark]:text-inverted [&>mark]:bg-primary"
  },
  "variants": {
    "virtualize": {
      "true": {
        "viewport": "p-1 isolate"
      },
      "false": {
        "viewport": "divide-y divide-default"
      }
    },
    "size": {
      "xs": {
        "input": "[&>input]:h-10",
        "empty": "py-3 text-xs",
        "label": "p-1 text-[10px]/3 gap-1",
        "item": "p-1 text-xs gap-1",
        "itemLeadingIcon": "size-4",
        "itemLeadingAvatarSize": "3xs",
        "itemLeadingChip": "size-4",
        "itemLeadingChipSize": "sm",
        "itemTrailing": "gap-1",
        "itemTrailingIcon": "size-4",
        "itemTrailingHighlightedIcon": "size-4",
        "itemTrailingKbds": "gap-0.5",
        "itemTrailingKbdsSize": "sm"
      },
      "sm": {
        "input": "[&>input]:h-11",
        "empty": "py-4 text-xs",
        "label": "p-1.5 text-[10px]/3 gap-1.5",
        "item": "p-1.5 text-xs gap-1.5",
        "itemLeadingIcon": "size-4",
        "itemLeadingAvatarSize": "3xs",
        "itemLeadingChip": "size-4",
        "itemLeadingChipSize": "sm",
        "itemTrailing": "gap-1.5",
        "itemTrailingIcon": "size-4",
        "itemTrailingHighlightedIcon": "size-4",
        "itemTrailingKbds": "gap-0.5",
        "itemTrailingKbdsSize": "sm"
      },
      "md": {
        "input": "[&>input]:h-12",
        "empty": "py-6 text-sm",
        "label": "p-1.5 text-xs gap-1.5",
        "item": "p-1.5 text-sm gap-1.5",
        "itemLeadingIcon": "size-5",
        "itemLeadingAvatarSize": "2xs",
        "itemLeadingChip": "size-5",
        "itemLeadingChipSize": "md",
        "itemTrailing": "gap-1.5",
        "itemTrailingIcon": "size-5",
        "itemTrailingHighlightedIcon": "size-5",
        "itemTrailingKbds": "gap-0.5",
        "itemTrailingKbdsSize": "md"
      },
      "lg": {
        "input": "[&>input]:h-13",
        "empty": "py-7 text-sm",
        "label": "p-2 text-xs gap-2",
        "item": "p-2 text-sm gap-2",
        "itemLeadingIcon": "size-5",
        "itemLeadingAvatarSize": "2xs",
        "itemLeadingChip": "size-5",
        "itemLeadingChipSize": "md",
        "itemTrailing": "gap-2",
        "itemTrailingIcon": "size-5",
        "itemTrailingHighlightedIcon": "size-5",
        "itemTrailingKbds": "gap-0.5",
        "itemTrailingKbdsSize": "md"
      },
      "xl": {
        "input": "[&>input]:h-14",
        "empty": "py-8 text-base",
        "label": "p-2 text-sm gap-2",
        "item": "p-2 text-base gap-2",
        "itemLeadingIcon": "size-6",
        "itemLeadingAvatarSize": "xs",
        "itemLeadingChip": "size-6",
        "itemLeadingChipSize": "lg",
        "itemTrailing": "gap-2",
        "itemTrailingIcon": "size-6",
        "itemTrailingHighlightedIcon": "size-6",
        "itemTrailingKbds": "gap-0.5",
        "itemTrailingKbdsSize": "lg"
      }
    },
    "active": {
      "true": {
        "item": "text-highlighted before:bg-elevated",
        "itemLeadingIcon": "text-default"
      },
      "false": {
        "item": [
          "text-default data-highlighted:not-data-disabled:text-highlighted data-highlighted:not-data-disabled:before:bg-elevated/50",
          "transition-colors before:transition-colors"
        ],
        "itemLeadingIcon": [
          "text-dimmed group-data-highlighted:not-group-data-disabled:text-default",
          "transition-colors"
        ]
      }
    },
    "loading": {
      "true": {
        "itemLeadingIcon": "animate-spin"
      }
    }
  },
  "defaultVariants": {
    "size": "md"
  }
};
const _sfc_main$4 = /* @__PURE__ */ Object.assign({ inheritAttrs: false }, {
  __name: "UCommandPalette",
  __ssrInlineRender: true,
  props: /* @__PURE__ */ mergeModels({
    as: { type: null, required: false },
    size: { type: null, required: false },
    icon: { type: null, required: false },
    trailingIcon: { type: null, required: false },
    selectedIcon: { type: null, required: false },
    childrenIcon: { type: null, required: false },
    placeholder: { type: String, required: false },
    autofocus: { type: Boolean, required: false, default: true },
    close: { type: [Boolean, Object], required: false },
    closeIcon: { type: null, required: false },
    back: { type: [Boolean, Object], required: false, default: true },
    backIcon: { type: null, required: false },
    input: { type: [Boolean, Object], required: false, default: true },
    groups: { type: Array, required: false },
    fuse: { type: Object, required: false },
    virtualize: { type: [Boolean, Object], required: false, default: false },
    valueKey: { type: null, required: false },
    labelKey: { type: null, required: false, default: "label" },
    descriptionKey: { type: null, required: false, default: "description" },
    preserveGroupOrder: { type: Boolean, required: false, default: false },
    class: { type: null, required: false },
    ui: { type: Object, required: false },
    multiple: { type: Boolean, required: false },
    disabled: { type: Boolean, required: false },
    modelValue: { type: null, required: false },
    defaultValue: { type: null, required: false },
    highlightOnHover: { type: Boolean, required: false, default: true },
    selectionBehavior: { type: String, required: false },
    by: { type: [String, Function], required: false },
    loading: { type: Boolean, required: false },
    loadingIcon: { type: null, required: false }
  }, {
    "searchTerm": { type: String, ...{ default: "" } },
    "searchTermModifiers": {}
  }),
  emits: /* @__PURE__ */ mergeModels(["update:modelValue", "highlight", "entryFocus", "leave", "update:open"], ["update:searchTerm"]),
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emits = __emit;
    const slots = useSlots();
    const searchTerm = useModel(__props, "searchTerm", { type: String, ...{ default: "" } });
    const { t } = useLocale();
    const appConfig = useAppConfig();
    const uiProp = useComponentUI("commandPalette", props);
    const rootProps = useForwardPropsEmits(reactivePick(props, "as", "disabled", "multiple", "modelValue", "defaultValue", "highlightOnHover", "by"), emits);
    const virtualizerProps = toRef(() => {
      if (!props.virtualize) return false;
      return defu(typeof props.virtualize === "boolean" ? {} : props.virtualize, {
        estimateSize: getEstimateSize(filteredItems.value, "md", props.descriptionKey, !!slots["item-description"])
      });
    });
    const [DefineItemTemplate, ReuseItemTemplate] = createReusableTemplate({
      props: {
        item: {
          type: Object,
          required: true
        },
        group: {
          type: Object,
          required: false
        },
        index: {
          type: Number,
          required: false
        }
      }
    });
    const ui = computed(() => {
      var _a;
      return tv({ extend: tv(theme), ...((_a = appConfig.ui) == null ? void 0 : _a.commandPalette) || {} })({
        size: props.size,
        virtualize: !!props.virtualize
      });
    });
    const fuse = computed(() => defu({}, props.fuse, {
      fuseOptions: {
        ignoreLocation: true,
        threshold: 0.1,
        keys: [props.labelKey, "suffix"]
      },
      resultLimit: 12,
      matchAllWhenSearchEmpty: true
    }));
    const history = ref([]);
    const placeholder = computed(() => {
      var _a;
      return ((_a = history.value[history.value.length - 1]) == null ? void 0 : _a.placeholder) || props.placeholder || t("commandPalette.placeholder");
    });
    const groups = computed(() => {
      var _a;
      return ((_a = history.value) == null ? void 0 : _a.length) ? [history.value[history.value.length - 1]] : props.groups;
    });
    const items = computed(() => {
      var _a, _b;
      return ((_b = (_a = groups.value) == null ? void 0 : _a.filter((group) => {
        if (!group.id) {
          console.warn(`[@nuxt/ui] CommandPalette group is missing an \`id\` property`);
          return false;
        }
        if (group.ignoreFilter) {
          return false;
        }
        return true;
      })) == null ? void 0 : _b.flatMap((group) => {
        var _a2;
        return ((_a2 = group.items) == null ? void 0 : _a2.map((item) => ({ ...item, group: group.id }))) || [];
      })) || [];
    });
    const { results: fuseResults } = useFuse(searchTerm, items, fuse);
    const throttledFuseResults = refThrottled(fuseResults, 16, true);
    function processGroupItems(group, items2) {
      let processedItems = items2;
      if ((group == null ? void 0 : group.postFilter) && typeof group.postFilter === "function") {
        processedItems = group.postFilter(searchTerm.value, processedItems);
      }
      return {
        ...group,
        items: processedItems.slice(0, fuse.value.resultLimit).map((item) => {
          return {
            ...item,
            labelHtml: highlight(item, searchTerm.value, props.labelKey),
            suffixHtml: highlight(item, searchTerm.value, void 0, [props.labelKey])
          };
        })
      };
    }
    const filteredGroups = computed(() => {
      var _a, _b, _c, _d, _e;
      const currentGroups = groups.value;
      const groupsById = throttledFuseResults.value.reduce((acc, result) => {
        var _a2, _b2;
        const { item, matches } = result;
        if (!item.group) {
          return acc;
        }
        acc[_a2 = item.group] || (acc[_a2] = []);
        (_b2 = acc[item.group]) == null ? void 0 : _b2.push({ ...item, matches });
        return acc;
      }, {});
      if (props.preserveGroupOrder) {
        const processedGroups = [];
        for (const group of currentGroups || []) {
          if (!((_a = group.items) == null ? void 0 : _a.length)) {
            continue;
          }
          const items2 = group.ignoreFilter ? group.items : groupsById[group.id];
          if (!(items2 == null ? void 0 : items2.length)) {
            continue;
          }
          const processedGroup = processGroupItems(group, items2);
          if ((_b = processedGroup.items) == null ? void 0 : _b.length) {
            processedGroups.push(processedGroup);
          }
        }
        return processedGroups;
      }
      const fuseGroups = Object.entries(groupsById).map(([id, items2]) => {
        var _a2;
        const group = currentGroups == null ? void 0 : currentGroups.find((group2) => group2.id === id);
        if (!group) {
          return;
        }
        const processedGroup = processGroupItems(group, items2);
        return ((_a2 = processedGroup.items) == null ? void 0 : _a2.length) ? processedGroup : void 0;
      }).filter((group) => !!group);
      const nonFuseGroups = ((_e = (_d = (_c = currentGroups == null ? void 0 : currentGroups.map((group, index) => ({ ...group, index }))) == null ? void 0 : _c.filter((group) => {
        var _a2;
        return group.ignoreFilter && ((_a2 = group.items) == null ? void 0 : _a2.length);
      })) == null ? void 0 : _d.map((group) => {
        const processedGroup = processGroupItems(group, group.items || []);
        return { ...processedGroup, index: group.index };
      })) == null ? void 0 : _e.filter((group) => {
        var _a2;
        return (_a2 = group.items) == null ? void 0 : _a2.length;
      })) || [];
      return nonFuseGroups.reduce((acc, group) => {
        acc.splice(group.index, 0, group);
        return acc;
      }, [...fuseGroups]);
    });
    const filteredItems = computed(() => filteredGroups.value.flatMap((group) => group.items || []));
    const rootRef = useTemplateRef("rootRef");
    function navigate(item) {
      var _a, _b;
      if (!((_a = item.children) == null ? void 0 : _a.length)) {
        return;
      }
      history.value.push({
        id: `history-${history.value.length}`,
        label: item.label,
        slot: item.slot,
        placeholder: item.placeholder,
        items: item.children
      });
      searchTerm.value = "";
      (_b = rootRef.value) == null ? void 0 : _b.highlightFirstItem();
    }
    function navigateBack() {
      var _a;
      if (!history.value.length) {
        return;
      }
      history.value.pop();
      searchTerm.value = "";
      (_a = rootRef.value) == null ? void 0 : _a.highlightFirstItem();
    }
    function onBackspace() {
      if (!searchTerm.value) {
        navigateBack();
      }
    }
    function onSelect(e, item) {
      var _a, _b;
      if ((_a = item.children) == null ? void 0 : _a.length) {
        e.preventDefault();
        navigate(item);
      } else {
        (_b = item.onSelect) == null ? void 0 : _b.call(item, e);
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(DefineItemTemplate), null, {
        default: withCtx(({ item, index, group }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$F, mergeProps(unref(pickLinkProps)(item), { custom: "" }), {
              default: withCtx(({ active, ...slotProps }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(unref(ListboxItem_default), {
                    value: props.valueKey ? unref(get)(item, props.valueKey) : unref(omit)(item, ["matches", "group", "onSelect", "labelHtml", "suffixHtml", "children"]),
                    disabled: item.disabled,
                    "as-child": "",
                    onSelect: ($event) => onSelect($event, item)
                  }, {
                    default: withCtx((_, _push4, _parent4, _scopeId3) => {
                      var _a2, _b, _c, _d;
                      if (_push4) {
                        _push4(ssrRenderComponent(_sfc_main$G, mergeProps(slotProps, {
                          "data-slot": "item",
                          class: ui.value.item({ class: [(_a2 = unref(uiProp)) == null ? void 0 : _a2.item, (_b = item.ui) == null ? void 0 : _b.item, item.class], active: active || item.active })
                        }), {
                          default: withCtx((_2, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              ssrRenderSlot(_ctx.$slots, item.slot || (group == null ? void 0 : group.slot) || "item", {
                                item,
                                index,
                                ui: ui.value
                              }, () => {
                                var _a3, _b2, _c2, _d2, _e, _f, _g, _h, _i;
                                ssrRenderSlot(_ctx.$slots, item.slot ? `${item.slot}-leading` : (group == null ? void 0 : group.slot) ? `${group.slot}-leading` : `item-leading`, {
                                  item,
                                  index,
                                  ui: ui.value
                                }, () => {
                                  var _a4, _b3, _c3, _d3, _e2, _f2, _g2, _h2, _i2, _j, _k, _l;
                                  if (item.loading) {
                                    _push5(ssrRenderComponent(_sfc_main$J, {
                                      name: __props.loadingIcon || unref(appConfig).ui.icons.loading,
                                      "data-slot": "itemLeadingIcon",
                                      class: ui.value.itemLeadingIcon({ class: [(_a4 = unref(uiProp)) == null ? void 0 : _a4.itemLeadingIcon, (_b3 = item.ui) == null ? void 0 : _b3.itemLeadingIcon], loading: true })
                                    }, null, _parent5, _scopeId4));
                                  } else if (item.icon) {
                                    _push5(ssrRenderComponent(_sfc_main$J, {
                                      name: item.icon,
                                      "data-slot": "itemLeadingIcon",
                                      class: ui.value.itemLeadingIcon({ class: [(_c3 = unref(uiProp)) == null ? void 0 : _c3.itemLeadingIcon, (_d3 = item.ui) == null ? void 0 : _d3.itemLeadingIcon], active: active || item.active })
                                    }, null, _parent5, _scopeId4));
                                  } else if (item.avatar) {
                                    _push5(ssrRenderComponent(_sfc_main$H, mergeProps({
                                      size: ((_e2 = item.ui) == null ? void 0 : _e2.itemLeadingAvatarSize) || ((_f2 = unref(uiProp)) == null ? void 0 : _f2.itemLeadingAvatarSize) || ui.value.itemLeadingAvatarSize()
                                    }, item.avatar, {
                                      "data-slot": "itemLeadingAvatar",
                                      class: ui.value.itemLeadingAvatar({ class: [(_g2 = unref(uiProp)) == null ? void 0 : _g2.itemLeadingAvatar, (_h2 = item.ui) == null ? void 0 : _h2.itemLeadingAvatar], active: active || item.active })
                                    }), null, _parent5, _scopeId4));
                                  } else if (item.chip) {
                                    _push5(ssrRenderComponent(_sfc_main$I, mergeProps({
                                      size: ((_i2 = item.ui) == null ? void 0 : _i2.itemLeadingChipSize) || ((_j = unref(uiProp)) == null ? void 0 : _j.itemLeadingChipSize) || ui.value.itemLeadingChipSize(),
                                      inset: "",
                                      standalone: ""
                                    }, item.chip, {
                                      "data-slot": "itemLeadingChip",
                                      class: ui.value.itemLeadingChip({ class: [(_k = unref(uiProp)) == null ? void 0 : _k.itemLeadingChip, (_l = item.ui) == null ? void 0 : _l.itemLeadingChip], active: active || item.active })
                                    }), null, _parent5, _scopeId4));
                                  } else {
                                    _push5(`<!---->`);
                                  }
                                }, _push5, _parent5, _scopeId4);
                                if (item.prefix || (item.labelHtml || unref(get)(item, props.labelKey)) || (item.suffixHtml || item.suffix) || !!slots[item.slot ? `${item.slot}-label` : (group == null ? void 0 : group.slot) ? `${group.slot}-label` : `item-label`] || (unref(get)(item, props.descriptionKey) || !!slots[item.slot ? `${item.slot}-description` : (group == null ? void 0 : group.slot) ? `${group.slot}-description` : `item-description`])) {
                                  _push5(`<span data-slot="itemWrapper" class="${ssrRenderClass(ui.value.itemWrapper({ class: [(_a3 = unref(uiProp)) == null ? void 0 : _a3.itemWrapper, (_b2 = item.ui) == null ? void 0 : _b2.itemWrapper] }))}"${_scopeId4}><span data-slot="itemLabel" class="${ssrRenderClass(ui.value.itemLabel({ class: [(_c2 = unref(uiProp)) == null ? void 0 : _c2.itemLabel, (_d2 = item.ui) == null ? void 0 : _d2.itemLabel], active: active || item.active }))}"${_scopeId4}>`);
                                  ssrRenderSlot(_ctx.$slots, item.slot ? `${item.slot}-label` : (group == null ? void 0 : group.slot) ? `${group.slot}-label` : `item-label`, {
                                    item,
                                    index,
                                    ui: ui.value
                                  }, () => {
                                    var _a4, _b3, _c3, _d3, _e2, _f2, _g2, _h2, _i2, _j, _k, _l;
                                    if (item.prefix) {
                                      _push5(`<span data-slot="itemLabelPrefix" class="${ssrRenderClass(ui.value.itemLabelPrefix({ class: [(_a4 = unref(uiProp)) == null ? void 0 : _a4.itemLabelPrefix, (_b3 = item.ui) == null ? void 0 : _b3.itemLabelPrefix] }))}"${_scopeId4}>${ssrInterpolate(item.prefix)}</span>`);
                                    } else {
                                      _push5(`<!---->`);
                                    }
                                    if (item.labelHtml) {
                                      _push5(`<span data-slot="itemLabelBase" class="${ssrRenderClass(ui.value.itemLabelBase({ class: [(_c3 = unref(uiProp)) == null ? void 0 : _c3.itemLabelBase, (_d3 = item.ui) == null ? void 0 : _d3.itemLabelBase], active: active || item.active }))}"${_scopeId4}>${(_e2 = item.labelHtml) != null ? _e2 : ""}</span>`);
                                    } else {
                                      _push5(`<span data-slot="itemLabelBase" class="${ssrRenderClass(ui.value.itemLabelBase({ class: [(_f2 = unref(uiProp)) == null ? void 0 : _f2.itemLabelBase, (_g2 = item.ui) == null ? void 0 : _g2.itemLabelBase], active: active || item.active }))}"${_scopeId4}>${ssrInterpolate(unref(get)(item, props.labelKey))}</span>`);
                                    }
                                    if (item.suffixHtml) {
                                      _push5(`<span data-slot="itemLabelSuffix" class="${ssrRenderClass(ui.value.itemLabelSuffix({ class: [(_h2 = unref(uiProp)) == null ? void 0 : _h2.itemLabelSuffix, (_i2 = item.ui) == null ? void 0 : _i2.itemLabelSuffix], active: active || item.active }))}"${_scopeId4}>${(_j = item.suffixHtml) != null ? _j : ""}</span>`);
                                    } else if (item.suffix) {
                                      _push5(`<span data-slot="itemLabelSuffix" class="${ssrRenderClass(ui.value.itemLabelSuffix({ class: [(_k = unref(uiProp)) == null ? void 0 : _k.itemLabelSuffix, (_l = item.ui) == null ? void 0 : _l.itemLabelSuffix], active: active || item.active }))}"${_scopeId4}>${ssrInterpolate(item.suffix)}</span>`);
                                    } else {
                                      _push5(`<!---->`);
                                    }
                                  }, _push5, _parent5, _scopeId4);
                                  _push5(`</span>`);
                                  if (unref(get)(item, props.descriptionKey) || !!slots[item.slot ? `${item.slot}-description` : (group == null ? void 0 : group.slot) ? `${group.slot}-description` : `item-description`]) {
                                    _push5(`<span data-slot="itemDescription" class="${ssrRenderClass(ui.value.itemDescription({ class: [(_e = unref(uiProp)) == null ? void 0 : _e.itemDescription, (_f = item.ui) == null ? void 0 : _f.itemDescription] }))}"${_scopeId4}>`);
                                    ssrRenderSlot(_ctx.$slots, item.slot ? `${item.slot}-description` : (group == null ? void 0 : group.slot) ? `${group.slot}-description` : `item-description`, {
                                      item,
                                      index,
                                      ui: ui.value
                                    }, () => {
                                      _push5(`${ssrInterpolate(unref(get)(item, props.descriptionKey))}`);
                                    }, _push5, _parent5, _scopeId4);
                                    _push5(`</span>`);
                                  } else {
                                    _push5(`<!---->`);
                                  }
                                  _push5(`</span>`);
                                } else {
                                  _push5(`<!---->`);
                                }
                                _push5(`<span data-slot="itemTrailing" class="${ssrRenderClass(ui.value.itemTrailing({ class: [(_g = unref(uiProp)) == null ? void 0 : _g.itemTrailing, (_h = item.ui) == null ? void 0 : _h.itemTrailing] }))}"${_scopeId4}>`);
                                ssrRenderSlot(_ctx.$slots, item.slot ? `${item.slot}-trailing` : (group == null ? void 0 : group.slot) ? `${group.slot}-trailing` : `item-trailing`, {
                                  item,
                                  index,
                                  ui: ui.value
                                }, () => {
                                  var _a4, _b3, _c3, _d3, _e2, _f2, _g2;
                                  if (item.children && item.children.length > 0) {
                                    _push5(ssrRenderComponent(_sfc_main$J, {
                                      name: __props.childrenIcon || unref(appConfig).ui.icons.chevronRight,
                                      "data-slot": "itemTrailingIcon",
                                      class: ui.value.itemTrailingIcon({ class: [(_a4 = unref(uiProp)) == null ? void 0 : _a4.itemTrailingIcon, (_b3 = item.ui) == null ? void 0 : _b3.itemTrailingIcon] })
                                    }, null, _parent5, _scopeId4));
                                  } else if ((_c3 = item.kbds) == null ? void 0 : _c3.length) {
                                    _push5(`<span data-slot="itemTrailingKbds" class="${ssrRenderClass(ui.value.itemTrailingKbds({ class: [(_d3 = unref(uiProp)) == null ? void 0 : _d3.itemTrailingKbds, (_e2 = item.ui) == null ? void 0 : _e2.itemTrailingKbds] }))}"${_scopeId4}><!--[-->`);
                                    ssrRenderList(item.kbds, (kbd, kbdIndex) => {
                                      var _a5, _b4;
                                      _push5(ssrRenderComponent(_sfc_main$8, mergeProps({
                                        key: kbdIndex,
                                        size: ((_a5 = item.ui) == null ? void 0 : _a5.itemTrailingKbdsSize) || ((_b4 = unref(uiProp)) == null ? void 0 : _b4.itemTrailingKbdsSize) || ui.value.itemTrailingKbdsSize()
                                      }, { ref_for: true }, typeof kbd === "string" ? { value: kbd } : kbd), null, _parent5, _scopeId4));
                                    });
                                    _push5(`<!--]--></span>`);
                                  } else if (group == null ? void 0 : group.highlightedIcon) {
                                    _push5(ssrRenderComponent(_sfc_main$J, {
                                      name: group.highlightedIcon,
                                      "data-slot": "itemTrailingHighlightedIcon",
                                      class: ui.value.itemTrailingHighlightedIcon({ class: [(_f2 = unref(uiProp)) == null ? void 0 : _f2.itemTrailingHighlightedIcon, (_g2 = item.ui) == null ? void 0 : _g2.itemTrailingHighlightedIcon] })
                                    }, null, _parent5, _scopeId4));
                                  } else {
                                    _push5(`<!---->`);
                                  }
                                }, _push5, _parent5, _scopeId4);
                                if (!((_i = item.children) == null ? void 0 : _i.length)) {
                                  _push5(ssrRenderComponent(unref(ListboxItemIndicator_default), { "as-child": "" }, {
                                    default: withCtx((_3, _push6, _parent6, _scopeId5) => {
                                      var _a4, _b3, _c3, _d3;
                                      if (_push6) {
                                        _push6(ssrRenderComponent(_sfc_main$J, {
                                          name: __props.selectedIcon || unref(appConfig).ui.icons.check,
                                          "data-slot": "itemTrailingIcon",
                                          class: ui.value.itemTrailingIcon({ class: [(_a4 = unref(uiProp)) == null ? void 0 : _a4.itemTrailingIcon, (_b3 = item.ui) == null ? void 0 : _b3.itemTrailingIcon] })
                                        }, null, _parent6, _scopeId5));
                                      } else {
                                        return [
                                          createVNode(_sfc_main$J, {
                                            name: __props.selectedIcon || unref(appConfig).ui.icons.check,
                                            "data-slot": "itemTrailingIcon",
                                            class: ui.value.itemTrailingIcon({ class: [(_c3 = unref(uiProp)) == null ? void 0 : _c3.itemTrailingIcon, (_d3 = item.ui) == null ? void 0 : _d3.itemTrailingIcon] })
                                          }, null, 8, ["name", "class"])
                                        ];
                                      }
                                    }),
                                    _: 2
                                  }, _parent5, _scopeId4));
                                } else {
                                  _push5(`<!---->`);
                                }
                                _push5(`</span>`);
                              }, _push5, _parent5, _scopeId4);
                            } else {
                              return [
                                renderSlot(_ctx.$slots, item.slot || (group == null ? void 0 : group.slot) || "item", {
                                  item,
                                  index,
                                  ui: ui.value
                                }, () => {
                                  var _a3, _b2, _c2, _d2, _e, _f, _g, _h, _i;
                                  return [
                                    renderSlot(_ctx.$slots, item.slot ? `${item.slot}-leading` : (group == null ? void 0 : group.slot) ? `${group.slot}-leading` : `item-leading`, {
                                      item,
                                      index,
                                      ui: ui.value
                                    }, () => {
                                      var _a4, _b3, _c3, _d3, _e2, _f2, _g2, _h2, _i2, _j, _k, _l;
                                      return [
                                        item.loading ? (openBlock(), createBlock(_sfc_main$J, {
                                          key: 0,
                                          name: __props.loadingIcon || unref(appConfig).ui.icons.loading,
                                          "data-slot": "itemLeadingIcon",
                                          class: ui.value.itemLeadingIcon({ class: [(_a4 = unref(uiProp)) == null ? void 0 : _a4.itemLeadingIcon, (_b3 = item.ui) == null ? void 0 : _b3.itemLeadingIcon], loading: true })
                                        }, null, 8, ["name", "class"])) : item.icon ? (openBlock(), createBlock(_sfc_main$J, {
                                          key: 1,
                                          name: item.icon,
                                          "data-slot": "itemLeadingIcon",
                                          class: ui.value.itemLeadingIcon({ class: [(_c3 = unref(uiProp)) == null ? void 0 : _c3.itemLeadingIcon, (_d3 = item.ui) == null ? void 0 : _d3.itemLeadingIcon], active: active || item.active })
                                        }, null, 8, ["name", "class"])) : item.avatar ? (openBlock(), createBlock(_sfc_main$H, mergeProps({
                                          key: 2,
                                          size: ((_e2 = item.ui) == null ? void 0 : _e2.itemLeadingAvatarSize) || ((_f2 = unref(uiProp)) == null ? void 0 : _f2.itemLeadingAvatarSize) || ui.value.itemLeadingAvatarSize()
                                        }, item.avatar, {
                                          "data-slot": "itemLeadingAvatar",
                                          class: ui.value.itemLeadingAvatar({ class: [(_g2 = unref(uiProp)) == null ? void 0 : _g2.itemLeadingAvatar, (_h2 = item.ui) == null ? void 0 : _h2.itemLeadingAvatar], active: active || item.active })
                                        }), null, 16, ["size", "class"])) : item.chip ? (openBlock(), createBlock(_sfc_main$I, mergeProps({
                                          key: 3,
                                          size: ((_i2 = item.ui) == null ? void 0 : _i2.itemLeadingChipSize) || ((_j = unref(uiProp)) == null ? void 0 : _j.itemLeadingChipSize) || ui.value.itemLeadingChipSize(),
                                          inset: "",
                                          standalone: ""
                                        }, item.chip, {
                                          "data-slot": "itemLeadingChip",
                                          class: ui.value.itemLeadingChip({ class: [(_k = unref(uiProp)) == null ? void 0 : _k.itemLeadingChip, (_l = item.ui) == null ? void 0 : _l.itemLeadingChip], active: active || item.active })
                                        }), null, 16, ["size", "class"])) : createCommentVNode("", true)
                                      ];
                                    }),
                                    item.prefix || (item.labelHtml || unref(get)(item, props.labelKey)) || (item.suffixHtml || item.suffix) || !!slots[item.slot ? `${item.slot}-label` : (group == null ? void 0 : group.slot) ? `${group.slot}-label` : `item-label`] || (unref(get)(item, props.descriptionKey) || !!slots[item.slot ? `${item.slot}-description` : (group == null ? void 0 : group.slot) ? `${group.slot}-description` : `item-description`]) ? (openBlock(), createBlock("span", {
                                      key: 0,
                                      "data-slot": "itemWrapper",
                                      class: ui.value.itemWrapper({ class: [(_a3 = unref(uiProp)) == null ? void 0 : _a3.itemWrapper, (_b2 = item.ui) == null ? void 0 : _b2.itemWrapper] })
                                    }, [
                                      createVNode("span", {
                                        "data-slot": "itemLabel",
                                        class: ui.value.itemLabel({ class: [(_c2 = unref(uiProp)) == null ? void 0 : _c2.itemLabel, (_d2 = item.ui) == null ? void 0 : _d2.itemLabel], active: active || item.active })
                                      }, [
                                        renderSlot(_ctx.$slots, item.slot ? `${item.slot}-label` : (group == null ? void 0 : group.slot) ? `${group.slot}-label` : `item-label`, {
                                          item,
                                          index,
                                          ui: ui.value
                                        }, () => {
                                          var _a4, _b3, _c3, _d3, _e2, _f2, _g2, _h2, _i2, _j;
                                          return [
                                            item.prefix ? (openBlock(), createBlock("span", {
                                              key: 0,
                                              "data-slot": "itemLabelPrefix",
                                              class: ui.value.itemLabelPrefix({ class: [(_a4 = unref(uiProp)) == null ? void 0 : _a4.itemLabelPrefix, (_b3 = item.ui) == null ? void 0 : _b3.itemLabelPrefix] })
                                            }, toDisplayString(item.prefix), 3)) : createCommentVNode("", true),
                                            item.labelHtml ? (openBlock(), createBlock("span", {
                                              key: 1,
                                              "data-slot": "itemLabelBase",
                                              class: ui.value.itemLabelBase({ class: [(_c3 = unref(uiProp)) == null ? void 0 : _c3.itemLabelBase, (_d3 = item.ui) == null ? void 0 : _d3.itemLabelBase], active: active || item.active }),
                                              innerHTML: item.labelHtml
                                            }, null, 10, ["innerHTML"])) : (openBlock(), createBlock("span", {
                                              key: 2,
                                              "data-slot": "itemLabelBase",
                                              class: ui.value.itemLabelBase({ class: [(_e2 = unref(uiProp)) == null ? void 0 : _e2.itemLabelBase, (_f2 = item.ui) == null ? void 0 : _f2.itemLabelBase], active: active || item.active })
                                            }, toDisplayString(unref(get)(item, props.labelKey)), 3)),
                                            item.suffixHtml ? (openBlock(), createBlock("span", {
                                              key: 3,
                                              "data-slot": "itemLabelSuffix",
                                              class: ui.value.itemLabelSuffix({ class: [(_g2 = unref(uiProp)) == null ? void 0 : _g2.itemLabelSuffix, (_h2 = item.ui) == null ? void 0 : _h2.itemLabelSuffix], active: active || item.active }),
                                              innerHTML: item.suffixHtml
                                            }, null, 10, ["innerHTML"])) : item.suffix ? (openBlock(), createBlock("span", {
                                              key: 4,
                                              "data-slot": "itemLabelSuffix",
                                              class: ui.value.itemLabelSuffix({ class: [(_i2 = unref(uiProp)) == null ? void 0 : _i2.itemLabelSuffix, (_j = item.ui) == null ? void 0 : _j.itemLabelSuffix], active: active || item.active })
                                            }, toDisplayString(item.suffix), 3)) : createCommentVNode("", true)
                                          ];
                                        })
                                      ], 2),
                                      unref(get)(item, props.descriptionKey) || !!slots[item.slot ? `${item.slot}-description` : (group == null ? void 0 : group.slot) ? `${group.slot}-description` : `item-description`] ? (openBlock(), createBlock("span", {
                                        key: 0,
                                        "data-slot": "itemDescription",
                                        class: ui.value.itemDescription({ class: [(_e = unref(uiProp)) == null ? void 0 : _e.itemDescription, (_f = item.ui) == null ? void 0 : _f.itemDescription] })
                                      }, [
                                        renderSlot(_ctx.$slots, item.slot ? `${item.slot}-description` : (group == null ? void 0 : group.slot) ? `${group.slot}-description` : `item-description`, {
                                          item,
                                          index,
                                          ui: ui.value
                                        }, () => [
                                          createTextVNode(toDisplayString(unref(get)(item, props.descriptionKey)), 1)
                                        ])
                                      ], 2)) : createCommentVNode("", true)
                                    ], 2)) : createCommentVNode("", true),
                                    createVNode("span", {
                                      "data-slot": "itemTrailing",
                                      class: ui.value.itemTrailing({ class: [(_g = unref(uiProp)) == null ? void 0 : _g.itemTrailing, (_h = item.ui) == null ? void 0 : _h.itemTrailing] })
                                    }, [
                                      renderSlot(_ctx.$slots, item.slot ? `${item.slot}-trailing` : (group == null ? void 0 : group.slot) ? `${group.slot}-trailing` : `item-trailing`, {
                                        item,
                                        index,
                                        ui: ui.value
                                      }, () => {
                                        var _a4, _b3, _c3, _d3, _e2, _f2, _g2;
                                        return [
                                          item.children && item.children.length > 0 ? (openBlock(), createBlock(_sfc_main$J, {
                                            key: 0,
                                            name: __props.childrenIcon || unref(appConfig).ui.icons.chevronRight,
                                            "data-slot": "itemTrailingIcon",
                                            class: ui.value.itemTrailingIcon({ class: [(_a4 = unref(uiProp)) == null ? void 0 : _a4.itemTrailingIcon, (_b3 = item.ui) == null ? void 0 : _b3.itemTrailingIcon] })
                                          }, null, 8, ["name", "class"])) : ((_c3 = item.kbds) == null ? void 0 : _c3.length) ? (openBlock(), createBlock("span", {
                                            key: 1,
                                            "data-slot": "itemTrailingKbds",
                                            class: ui.value.itemTrailingKbds({ class: [(_d3 = unref(uiProp)) == null ? void 0 : _d3.itemTrailingKbds, (_e2 = item.ui) == null ? void 0 : _e2.itemTrailingKbds] })
                                          }, [
                                            (openBlock(true), createBlock(Fragment, null, renderList(item.kbds, (kbd, kbdIndex) => {
                                              var _a5, _b4;
                                              return openBlock(), createBlock(_sfc_main$8, mergeProps({
                                                key: kbdIndex,
                                                size: ((_a5 = item.ui) == null ? void 0 : _a5.itemTrailingKbdsSize) || ((_b4 = unref(uiProp)) == null ? void 0 : _b4.itemTrailingKbdsSize) || ui.value.itemTrailingKbdsSize()
                                              }, { ref_for: true }, typeof kbd === "string" ? { value: kbd } : kbd), null, 16, ["size"]);
                                            }), 128))
                                          ], 2)) : (group == null ? void 0 : group.highlightedIcon) ? (openBlock(), createBlock(_sfc_main$J, {
                                            key: 2,
                                            name: group.highlightedIcon,
                                            "data-slot": "itemTrailingHighlightedIcon",
                                            class: ui.value.itemTrailingHighlightedIcon({ class: [(_f2 = unref(uiProp)) == null ? void 0 : _f2.itemTrailingHighlightedIcon, (_g2 = item.ui) == null ? void 0 : _g2.itemTrailingHighlightedIcon] })
                                          }, null, 8, ["name", "class"])) : createCommentVNode("", true)
                                        ];
                                      }),
                                      !((_i = item.children) == null ? void 0 : _i.length) ? (openBlock(), createBlock(unref(ListboxItemIndicator_default), {
                                        key: 0,
                                        "as-child": ""
                                      }, {
                                        default: withCtx(() => {
                                          var _a4, _b3;
                                          return [
                                            createVNode(_sfc_main$J, {
                                              name: __props.selectedIcon || unref(appConfig).ui.icons.check,
                                              "data-slot": "itemTrailingIcon",
                                              class: ui.value.itemTrailingIcon({ class: [(_a4 = unref(uiProp)) == null ? void 0 : _a4.itemTrailingIcon, (_b3 = item.ui) == null ? void 0 : _b3.itemTrailingIcon] })
                                            }, null, 8, ["name", "class"])
                                          ];
                                        }),
                                        _: 2
                                      }, 1024)) : createCommentVNode("", true)
                                    ], 2)
                                  ];
                                })
                              ];
                            }
                          }),
                          _: 2
                        }, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_sfc_main$G, mergeProps(slotProps, {
                            "data-slot": "item",
                            class: ui.value.item({ class: [(_c = unref(uiProp)) == null ? void 0 : _c.item, (_d = item.ui) == null ? void 0 : _d.item, item.class], active: active || item.active })
                          }), {
                            default: withCtx(() => [
                              renderSlot(_ctx.$slots, item.slot || (group == null ? void 0 : group.slot) || "item", {
                                item,
                                index,
                                ui: ui.value
                              }, () => {
                                var _a3, _b2, _c2, _d2, _e, _f, _g, _h, _i;
                                return [
                                  renderSlot(_ctx.$slots, item.slot ? `${item.slot}-leading` : (group == null ? void 0 : group.slot) ? `${group.slot}-leading` : `item-leading`, {
                                    item,
                                    index,
                                    ui: ui.value
                                  }, () => {
                                    var _a4, _b3, _c3, _d3, _e2, _f2, _g2, _h2, _i2, _j, _k, _l;
                                    return [
                                      item.loading ? (openBlock(), createBlock(_sfc_main$J, {
                                        key: 0,
                                        name: __props.loadingIcon || unref(appConfig).ui.icons.loading,
                                        "data-slot": "itemLeadingIcon",
                                        class: ui.value.itemLeadingIcon({ class: [(_a4 = unref(uiProp)) == null ? void 0 : _a4.itemLeadingIcon, (_b3 = item.ui) == null ? void 0 : _b3.itemLeadingIcon], loading: true })
                                      }, null, 8, ["name", "class"])) : item.icon ? (openBlock(), createBlock(_sfc_main$J, {
                                        key: 1,
                                        name: item.icon,
                                        "data-slot": "itemLeadingIcon",
                                        class: ui.value.itemLeadingIcon({ class: [(_c3 = unref(uiProp)) == null ? void 0 : _c3.itemLeadingIcon, (_d3 = item.ui) == null ? void 0 : _d3.itemLeadingIcon], active: active || item.active })
                                      }, null, 8, ["name", "class"])) : item.avatar ? (openBlock(), createBlock(_sfc_main$H, mergeProps({
                                        key: 2,
                                        size: ((_e2 = item.ui) == null ? void 0 : _e2.itemLeadingAvatarSize) || ((_f2 = unref(uiProp)) == null ? void 0 : _f2.itemLeadingAvatarSize) || ui.value.itemLeadingAvatarSize()
                                      }, item.avatar, {
                                        "data-slot": "itemLeadingAvatar",
                                        class: ui.value.itemLeadingAvatar({ class: [(_g2 = unref(uiProp)) == null ? void 0 : _g2.itemLeadingAvatar, (_h2 = item.ui) == null ? void 0 : _h2.itemLeadingAvatar], active: active || item.active })
                                      }), null, 16, ["size", "class"])) : item.chip ? (openBlock(), createBlock(_sfc_main$I, mergeProps({
                                        key: 3,
                                        size: ((_i2 = item.ui) == null ? void 0 : _i2.itemLeadingChipSize) || ((_j = unref(uiProp)) == null ? void 0 : _j.itemLeadingChipSize) || ui.value.itemLeadingChipSize(),
                                        inset: "",
                                        standalone: ""
                                      }, item.chip, {
                                        "data-slot": "itemLeadingChip",
                                        class: ui.value.itemLeadingChip({ class: [(_k = unref(uiProp)) == null ? void 0 : _k.itemLeadingChip, (_l = item.ui) == null ? void 0 : _l.itemLeadingChip], active: active || item.active })
                                      }), null, 16, ["size", "class"])) : createCommentVNode("", true)
                                    ];
                                  }),
                                  item.prefix || (item.labelHtml || unref(get)(item, props.labelKey)) || (item.suffixHtml || item.suffix) || !!slots[item.slot ? `${item.slot}-label` : (group == null ? void 0 : group.slot) ? `${group.slot}-label` : `item-label`] || (unref(get)(item, props.descriptionKey) || !!slots[item.slot ? `${item.slot}-description` : (group == null ? void 0 : group.slot) ? `${group.slot}-description` : `item-description`]) ? (openBlock(), createBlock("span", {
                                    key: 0,
                                    "data-slot": "itemWrapper",
                                    class: ui.value.itemWrapper({ class: [(_a3 = unref(uiProp)) == null ? void 0 : _a3.itemWrapper, (_b2 = item.ui) == null ? void 0 : _b2.itemWrapper] })
                                  }, [
                                    createVNode("span", {
                                      "data-slot": "itemLabel",
                                      class: ui.value.itemLabel({ class: [(_c2 = unref(uiProp)) == null ? void 0 : _c2.itemLabel, (_d2 = item.ui) == null ? void 0 : _d2.itemLabel], active: active || item.active })
                                    }, [
                                      renderSlot(_ctx.$slots, item.slot ? `${item.slot}-label` : (group == null ? void 0 : group.slot) ? `${group.slot}-label` : `item-label`, {
                                        item,
                                        index,
                                        ui: ui.value
                                      }, () => {
                                        var _a4, _b3, _c3, _d3, _e2, _f2, _g2, _h2, _i2, _j;
                                        return [
                                          item.prefix ? (openBlock(), createBlock("span", {
                                            key: 0,
                                            "data-slot": "itemLabelPrefix",
                                            class: ui.value.itemLabelPrefix({ class: [(_a4 = unref(uiProp)) == null ? void 0 : _a4.itemLabelPrefix, (_b3 = item.ui) == null ? void 0 : _b3.itemLabelPrefix] })
                                          }, toDisplayString(item.prefix), 3)) : createCommentVNode("", true),
                                          item.labelHtml ? (openBlock(), createBlock("span", {
                                            key: 1,
                                            "data-slot": "itemLabelBase",
                                            class: ui.value.itemLabelBase({ class: [(_c3 = unref(uiProp)) == null ? void 0 : _c3.itemLabelBase, (_d3 = item.ui) == null ? void 0 : _d3.itemLabelBase], active: active || item.active }),
                                            innerHTML: item.labelHtml
                                          }, null, 10, ["innerHTML"])) : (openBlock(), createBlock("span", {
                                            key: 2,
                                            "data-slot": "itemLabelBase",
                                            class: ui.value.itemLabelBase({ class: [(_e2 = unref(uiProp)) == null ? void 0 : _e2.itemLabelBase, (_f2 = item.ui) == null ? void 0 : _f2.itemLabelBase], active: active || item.active })
                                          }, toDisplayString(unref(get)(item, props.labelKey)), 3)),
                                          item.suffixHtml ? (openBlock(), createBlock("span", {
                                            key: 3,
                                            "data-slot": "itemLabelSuffix",
                                            class: ui.value.itemLabelSuffix({ class: [(_g2 = unref(uiProp)) == null ? void 0 : _g2.itemLabelSuffix, (_h2 = item.ui) == null ? void 0 : _h2.itemLabelSuffix], active: active || item.active }),
                                            innerHTML: item.suffixHtml
                                          }, null, 10, ["innerHTML"])) : item.suffix ? (openBlock(), createBlock("span", {
                                            key: 4,
                                            "data-slot": "itemLabelSuffix",
                                            class: ui.value.itemLabelSuffix({ class: [(_i2 = unref(uiProp)) == null ? void 0 : _i2.itemLabelSuffix, (_j = item.ui) == null ? void 0 : _j.itemLabelSuffix], active: active || item.active })
                                          }, toDisplayString(item.suffix), 3)) : createCommentVNode("", true)
                                        ];
                                      })
                                    ], 2),
                                    unref(get)(item, props.descriptionKey) || !!slots[item.slot ? `${item.slot}-description` : (group == null ? void 0 : group.slot) ? `${group.slot}-description` : `item-description`] ? (openBlock(), createBlock("span", {
                                      key: 0,
                                      "data-slot": "itemDescription",
                                      class: ui.value.itemDescription({ class: [(_e = unref(uiProp)) == null ? void 0 : _e.itemDescription, (_f = item.ui) == null ? void 0 : _f.itemDescription] })
                                    }, [
                                      renderSlot(_ctx.$slots, item.slot ? `${item.slot}-description` : (group == null ? void 0 : group.slot) ? `${group.slot}-description` : `item-description`, {
                                        item,
                                        index,
                                        ui: ui.value
                                      }, () => [
                                        createTextVNode(toDisplayString(unref(get)(item, props.descriptionKey)), 1)
                                      ])
                                    ], 2)) : createCommentVNode("", true)
                                  ], 2)) : createCommentVNode("", true),
                                  createVNode("span", {
                                    "data-slot": "itemTrailing",
                                    class: ui.value.itemTrailing({ class: [(_g = unref(uiProp)) == null ? void 0 : _g.itemTrailing, (_h = item.ui) == null ? void 0 : _h.itemTrailing] })
                                  }, [
                                    renderSlot(_ctx.$slots, item.slot ? `${item.slot}-trailing` : (group == null ? void 0 : group.slot) ? `${group.slot}-trailing` : `item-trailing`, {
                                      item,
                                      index,
                                      ui: ui.value
                                    }, () => {
                                      var _a4, _b3, _c3, _d3, _e2, _f2, _g2;
                                      return [
                                        item.children && item.children.length > 0 ? (openBlock(), createBlock(_sfc_main$J, {
                                          key: 0,
                                          name: __props.childrenIcon || unref(appConfig).ui.icons.chevronRight,
                                          "data-slot": "itemTrailingIcon",
                                          class: ui.value.itemTrailingIcon({ class: [(_a4 = unref(uiProp)) == null ? void 0 : _a4.itemTrailingIcon, (_b3 = item.ui) == null ? void 0 : _b3.itemTrailingIcon] })
                                        }, null, 8, ["name", "class"])) : ((_c3 = item.kbds) == null ? void 0 : _c3.length) ? (openBlock(), createBlock("span", {
                                          key: 1,
                                          "data-slot": "itemTrailingKbds",
                                          class: ui.value.itemTrailingKbds({ class: [(_d3 = unref(uiProp)) == null ? void 0 : _d3.itemTrailingKbds, (_e2 = item.ui) == null ? void 0 : _e2.itemTrailingKbds] })
                                        }, [
                                          (openBlock(true), createBlock(Fragment, null, renderList(item.kbds, (kbd, kbdIndex) => {
                                            var _a5, _b4;
                                            return openBlock(), createBlock(_sfc_main$8, mergeProps({
                                              key: kbdIndex,
                                              size: ((_a5 = item.ui) == null ? void 0 : _a5.itemTrailingKbdsSize) || ((_b4 = unref(uiProp)) == null ? void 0 : _b4.itemTrailingKbdsSize) || ui.value.itemTrailingKbdsSize()
                                            }, { ref_for: true }, typeof kbd === "string" ? { value: kbd } : kbd), null, 16, ["size"]);
                                          }), 128))
                                        ], 2)) : (group == null ? void 0 : group.highlightedIcon) ? (openBlock(), createBlock(_sfc_main$J, {
                                          key: 2,
                                          name: group.highlightedIcon,
                                          "data-slot": "itemTrailingHighlightedIcon",
                                          class: ui.value.itemTrailingHighlightedIcon({ class: [(_f2 = unref(uiProp)) == null ? void 0 : _f2.itemTrailingHighlightedIcon, (_g2 = item.ui) == null ? void 0 : _g2.itemTrailingHighlightedIcon] })
                                        }, null, 8, ["name", "class"])) : createCommentVNode("", true)
                                      ];
                                    }),
                                    !((_i = item.children) == null ? void 0 : _i.length) ? (openBlock(), createBlock(unref(ListboxItemIndicator_default), {
                                      key: 0,
                                      "as-child": ""
                                    }, {
                                      default: withCtx(() => {
                                        var _a4, _b3;
                                        return [
                                          createVNode(_sfc_main$J, {
                                            name: __props.selectedIcon || unref(appConfig).ui.icons.check,
                                            "data-slot": "itemTrailingIcon",
                                            class: ui.value.itemTrailingIcon({ class: [(_a4 = unref(uiProp)) == null ? void 0 : _a4.itemTrailingIcon, (_b3 = item.ui) == null ? void 0 : _b3.itemTrailingIcon] })
                                          }, null, 8, ["name", "class"])
                                        ];
                                      }),
                                      _: 2
                                    }, 1024)) : createCommentVNode("", true)
                                  ], 2)
                                ];
                              })
                            ]),
                            _: 2
                          }, 1040, ["class"])
                        ];
                      }
                    }),
                    _: 2
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(unref(ListboxItem_default), {
                      value: props.valueKey ? unref(get)(item, props.valueKey) : unref(omit)(item, ["matches", "group", "onSelect", "labelHtml", "suffixHtml", "children"]),
                      disabled: item.disabled,
                      "as-child": "",
                      onSelect: ($event) => onSelect($event, item)
                    }, {
                      default: withCtx(() => {
                        var _a2, _b;
                        return [
                          createVNode(_sfc_main$G, mergeProps(slotProps, {
                            "data-slot": "item",
                            class: ui.value.item({ class: [(_a2 = unref(uiProp)) == null ? void 0 : _a2.item, (_b = item.ui) == null ? void 0 : _b.item, item.class], active: active || item.active })
                          }), {
                            default: withCtx(() => [
                              renderSlot(_ctx.$slots, item.slot || (group == null ? void 0 : group.slot) || "item", {
                                item,
                                index,
                                ui: ui.value
                              }, () => {
                                var _a3, _b2, _c, _d, _e, _f, _g, _h, _i;
                                return [
                                  renderSlot(_ctx.$slots, item.slot ? `${item.slot}-leading` : (group == null ? void 0 : group.slot) ? `${group.slot}-leading` : `item-leading`, {
                                    item,
                                    index,
                                    ui: ui.value
                                  }, () => {
                                    var _a4, _b3, _c2, _d2, _e2, _f2, _g2, _h2, _i2, _j, _k, _l;
                                    return [
                                      item.loading ? (openBlock(), createBlock(_sfc_main$J, {
                                        key: 0,
                                        name: __props.loadingIcon || unref(appConfig).ui.icons.loading,
                                        "data-slot": "itemLeadingIcon",
                                        class: ui.value.itemLeadingIcon({ class: [(_a4 = unref(uiProp)) == null ? void 0 : _a4.itemLeadingIcon, (_b3 = item.ui) == null ? void 0 : _b3.itemLeadingIcon], loading: true })
                                      }, null, 8, ["name", "class"])) : item.icon ? (openBlock(), createBlock(_sfc_main$J, {
                                        key: 1,
                                        name: item.icon,
                                        "data-slot": "itemLeadingIcon",
                                        class: ui.value.itemLeadingIcon({ class: [(_c2 = unref(uiProp)) == null ? void 0 : _c2.itemLeadingIcon, (_d2 = item.ui) == null ? void 0 : _d2.itemLeadingIcon], active: active || item.active })
                                      }, null, 8, ["name", "class"])) : item.avatar ? (openBlock(), createBlock(_sfc_main$H, mergeProps({
                                        key: 2,
                                        size: ((_e2 = item.ui) == null ? void 0 : _e2.itemLeadingAvatarSize) || ((_f2 = unref(uiProp)) == null ? void 0 : _f2.itemLeadingAvatarSize) || ui.value.itemLeadingAvatarSize()
                                      }, item.avatar, {
                                        "data-slot": "itemLeadingAvatar",
                                        class: ui.value.itemLeadingAvatar({ class: [(_g2 = unref(uiProp)) == null ? void 0 : _g2.itemLeadingAvatar, (_h2 = item.ui) == null ? void 0 : _h2.itemLeadingAvatar], active: active || item.active })
                                      }), null, 16, ["size", "class"])) : item.chip ? (openBlock(), createBlock(_sfc_main$I, mergeProps({
                                        key: 3,
                                        size: ((_i2 = item.ui) == null ? void 0 : _i2.itemLeadingChipSize) || ((_j = unref(uiProp)) == null ? void 0 : _j.itemLeadingChipSize) || ui.value.itemLeadingChipSize(),
                                        inset: "",
                                        standalone: ""
                                      }, item.chip, {
                                        "data-slot": "itemLeadingChip",
                                        class: ui.value.itemLeadingChip({ class: [(_k = unref(uiProp)) == null ? void 0 : _k.itemLeadingChip, (_l = item.ui) == null ? void 0 : _l.itemLeadingChip], active: active || item.active })
                                      }), null, 16, ["size", "class"])) : createCommentVNode("", true)
                                    ];
                                  }),
                                  item.prefix || (item.labelHtml || unref(get)(item, props.labelKey)) || (item.suffixHtml || item.suffix) || !!slots[item.slot ? `${item.slot}-label` : (group == null ? void 0 : group.slot) ? `${group.slot}-label` : `item-label`] || (unref(get)(item, props.descriptionKey) || !!slots[item.slot ? `${item.slot}-description` : (group == null ? void 0 : group.slot) ? `${group.slot}-description` : `item-description`]) ? (openBlock(), createBlock("span", {
                                    key: 0,
                                    "data-slot": "itemWrapper",
                                    class: ui.value.itemWrapper({ class: [(_a3 = unref(uiProp)) == null ? void 0 : _a3.itemWrapper, (_b2 = item.ui) == null ? void 0 : _b2.itemWrapper] })
                                  }, [
                                    createVNode("span", {
                                      "data-slot": "itemLabel",
                                      class: ui.value.itemLabel({ class: [(_c = unref(uiProp)) == null ? void 0 : _c.itemLabel, (_d = item.ui) == null ? void 0 : _d.itemLabel], active: active || item.active })
                                    }, [
                                      renderSlot(_ctx.$slots, item.slot ? `${item.slot}-label` : (group == null ? void 0 : group.slot) ? `${group.slot}-label` : `item-label`, {
                                        item,
                                        index,
                                        ui: ui.value
                                      }, () => {
                                        var _a4, _b3, _c2, _d2, _e2, _f2, _g2, _h2, _i2, _j;
                                        return [
                                          item.prefix ? (openBlock(), createBlock("span", {
                                            key: 0,
                                            "data-slot": "itemLabelPrefix",
                                            class: ui.value.itemLabelPrefix({ class: [(_a4 = unref(uiProp)) == null ? void 0 : _a4.itemLabelPrefix, (_b3 = item.ui) == null ? void 0 : _b3.itemLabelPrefix] })
                                          }, toDisplayString(item.prefix), 3)) : createCommentVNode("", true),
                                          item.labelHtml ? (openBlock(), createBlock("span", {
                                            key: 1,
                                            "data-slot": "itemLabelBase",
                                            class: ui.value.itemLabelBase({ class: [(_c2 = unref(uiProp)) == null ? void 0 : _c2.itemLabelBase, (_d2 = item.ui) == null ? void 0 : _d2.itemLabelBase], active: active || item.active }),
                                            innerHTML: item.labelHtml
                                          }, null, 10, ["innerHTML"])) : (openBlock(), createBlock("span", {
                                            key: 2,
                                            "data-slot": "itemLabelBase",
                                            class: ui.value.itemLabelBase({ class: [(_e2 = unref(uiProp)) == null ? void 0 : _e2.itemLabelBase, (_f2 = item.ui) == null ? void 0 : _f2.itemLabelBase], active: active || item.active })
                                          }, toDisplayString(unref(get)(item, props.labelKey)), 3)),
                                          item.suffixHtml ? (openBlock(), createBlock("span", {
                                            key: 3,
                                            "data-slot": "itemLabelSuffix",
                                            class: ui.value.itemLabelSuffix({ class: [(_g2 = unref(uiProp)) == null ? void 0 : _g2.itemLabelSuffix, (_h2 = item.ui) == null ? void 0 : _h2.itemLabelSuffix], active: active || item.active }),
                                            innerHTML: item.suffixHtml
                                          }, null, 10, ["innerHTML"])) : item.suffix ? (openBlock(), createBlock("span", {
                                            key: 4,
                                            "data-slot": "itemLabelSuffix",
                                            class: ui.value.itemLabelSuffix({ class: [(_i2 = unref(uiProp)) == null ? void 0 : _i2.itemLabelSuffix, (_j = item.ui) == null ? void 0 : _j.itemLabelSuffix], active: active || item.active })
                                          }, toDisplayString(item.suffix), 3)) : createCommentVNode("", true)
                                        ];
                                      })
                                    ], 2),
                                    unref(get)(item, props.descriptionKey) || !!slots[item.slot ? `${item.slot}-description` : (group == null ? void 0 : group.slot) ? `${group.slot}-description` : `item-description`] ? (openBlock(), createBlock("span", {
                                      key: 0,
                                      "data-slot": "itemDescription",
                                      class: ui.value.itemDescription({ class: [(_e = unref(uiProp)) == null ? void 0 : _e.itemDescription, (_f = item.ui) == null ? void 0 : _f.itemDescription] })
                                    }, [
                                      renderSlot(_ctx.$slots, item.slot ? `${item.slot}-description` : (group == null ? void 0 : group.slot) ? `${group.slot}-description` : `item-description`, {
                                        item,
                                        index,
                                        ui: ui.value
                                      }, () => [
                                        createTextVNode(toDisplayString(unref(get)(item, props.descriptionKey)), 1)
                                      ])
                                    ], 2)) : createCommentVNode("", true)
                                  ], 2)) : createCommentVNode("", true),
                                  createVNode("span", {
                                    "data-slot": "itemTrailing",
                                    class: ui.value.itemTrailing({ class: [(_g = unref(uiProp)) == null ? void 0 : _g.itemTrailing, (_h = item.ui) == null ? void 0 : _h.itemTrailing] })
                                  }, [
                                    renderSlot(_ctx.$slots, item.slot ? `${item.slot}-trailing` : (group == null ? void 0 : group.slot) ? `${group.slot}-trailing` : `item-trailing`, {
                                      item,
                                      index,
                                      ui: ui.value
                                    }, () => {
                                      var _a4, _b3, _c2, _d2, _e2, _f2, _g2;
                                      return [
                                        item.children && item.children.length > 0 ? (openBlock(), createBlock(_sfc_main$J, {
                                          key: 0,
                                          name: __props.childrenIcon || unref(appConfig).ui.icons.chevronRight,
                                          "data-slot": "itemTrailingIcon",
                                          class: ui.value.itemTrailingIcon({ class: [(_a4 = unref(uiProp)) == null ? void 0 : _a4.itemTrailingIcon, (_b3 = item.ui) == null ? void 0 : _b3.itemTrailingIcon] })
                                        }, null, 8, ["name", "class"])) : ((_c2 = item.kbds) == null ? void 0 : _c2.length) ? (openBlock(), createBlock("span", {
                                          key: 1,
                                          "data-slot": "itemTrailingKbds",
                                          class: ui.value.itemTrailingKbds({ class: [(_d2 = unref(uiProp)) == null ? void 0 : _d2.itemTrailingKbds, (_e2 = item.ui) == null ? void 0 : _e2.itemTrailingKbds] })
                                        }, [
                                          (openBlock(true), createBlock(Fragment, null, renderList(item.kbds, (kbd, kbdIndex) => {
                                            var _a5, _b4;
                                            return openBlock(), createBlock(_sfc_main$8, mergeProps({
                                              key: kbdIndex,
                                              size: ((_a5 = item.ui) == null ? void 0 : _a5.itemTrailingKbdsSize) || ((_b4 = unref(uiProp)) == null ? void 0 : _b4.itemTrailingKbdsSize) || ui.value.itemTrailingKbdsSize()
                                            }, { ref_for: true }, typeof kbd === "string" ? { value: kbd } : kbd), null, 16, ["size"]);
                                          }), 128))
                                        ], 2)) : (group == null ? void 0 : group.highlightedIcon) ? (openBlock(), createBlock(_sfc_main$J, {
                                          key: 2,
                                          name: group.highlightedIcon,
                                          "data-slot": "itemTrailingHighlightedIcon",
                                          class: ui.value.itemTrailingHighlightedIcon({ class: [(_f2 = unref(uiProp)) == null ? void 0 : _f2.itemTrailingHighlightedIcon, (_g2 = item.ui) == null ? void 0 : _g2.itemTrailingHighlightedIcon] })
                                        }, null, 8, ["name", "class"])) : createCommentVNode("", true)
                                      ];
                                    }),
                                    !((_i = item.children) == null ? void 0 : _i.length) ? (openBlock(), createBlock(unref(ListboxItemIndicator_default), {
                                      key: 0,
                                      "as-child": ""
                                    }, {
                                      default: withCtx(() => {
                                        var _a4, _b3;
                                        return [
                                          createVNode(_sfc_main$J, {
                                            name: __props.selectedIcon || unref(appConfig).ui.icons.check,
                                            "data-slot": "itemTrailingIcon",
                                            class: ui.value.itemTrailingIcon({ class: [(_a4 = unref(uiProp)) == null ? void 0 : _a4.itemTrailingIcon, (_b3 = item.ui) == null ? void 0 : _b3.itemTrailingIcon] })
                                          }, null, 8, ["name", "class"])
                                        ];
                                      }),
                                      _: 2
                                    }, 1024)) : createCommentVNode("", true)
                                  ], 2)
                                ];
                              })
                            ]),
                            _: 2
                          }, 1040, ["class"])
                        ];
                      }),
                      _: 2
                    }, 1032, ["value", "disabled", "onSelect"])
                  ];
                }
              }),
              _: 2
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_sfc_main$F, mergeProps(unref(pickLinkProps)(item), { custom: "" }), {
                default: withCtx(({ active, ...slotProps }) => [
                  createVNode(unref(ListboxItem_default), {
                    value: props.valueKey ? unref(get)(item, props.valueKey) : unref(omit)(item, ["matches", "group", "onSelect", "labelHtml", "suffixHtml", "children"]),
                    disabled: item.disabled,
                    "as-child": "",
                    onSelect: ($event) => onSelect($event, item)
                  }, {
                    default: withCtx(() => {
                      var _a2, _b;
                      return [
                        createVNode(_sfc_main$G, mergeProps(slotProps, {
                          "data-slot": "item",
                          class: ui.value.item({ class: [(_a2 = unref(uiProp)) == null ? void 0 : _a2.item, (_b = item.ui) == null ? void 0 : _b.item, item.class], active: active || item.active })
                        }), {
                          default: withCtx(() => [
                            renderSlot(_ctx.$slots, item.slot || (group == null ? void 0 : group.slot) || "item", {
                              item,
                              index,
                              ui: ui.value
                            }, () => {
                              var _a3, _b2, _c, _d, _e, _f, _g, _h, _i;
                              return [
                                renderSlot(_ctx.$slots, item.slot ? `${item.slot}-leading` : (group == null ? void 0 : group.slot) ? `${group.slot}-leading` : `item-leading`, {
                                  item,
                                  index,
                                  ui: ui.value
                                }, () => {
                                  var _a4, _b3, _c2, _d2, _e2, _f2, _g2, _h2, _i2, _j, _k, _l;
                                  return [
                                    item.loading ? (openBlock(), createBlock(_sfc_main$J, {
                                      key: 0,
                                      name: __props.loadingIcon || unref(appConfig).ui.icons.loading,
                                      "data-slot": "itemLeadingIcon",
                                      class: ui.value.itemLeadingIcon({ class: [(_a4 = unref(uiProp)) == null ? void 0 : _a4.itemLeadingIcon, (_b3 = item.ui) == null ? void 0 : _b3.itemLeadingIcon], loading: true })
                                    }, null, 8, ["name", "class"])) : item.icon ? (openBlock(), createBlock(_sfc_main$J, {
                                      key: 1,
                                      name: item.icon,
                                      "data-slot": "itemLeadingIcon",
                                      class: ui.value.itemLeadingIcon({ class: [(_c2 = unref(uiProp)) == null ? void 0 : _c2.itemLeadingIcon, (_d2 = item.ui) == null ? void 0 : _d2.itemLeadingIcon], active: active || item.active })
                                    }, null, 8, ["name", "class"])) : item.avatar ? (openBlock(), createBlock(_sfc_main$H, mergeProps({
                                      key: 2,
                                      size: ((_e2 = item.ui) == null ? void 0 : _e2.itemLeadingAvatarSize) || ((_f2 = unref(uiProp)) == null ? void 0 : _f2.itemLeadingAvatarSize) || ui.value.itemLeadingAvatarSize()
                                    }, item.avatar, {
                                      "data-slot": "itemLeadingAvatar",
                                      class: ui.value.itemLeadingAvatar({ class: [(_g2 = unref(uiProp)) == null ? void 0 : _g2.itemLeadingAvatar, (_h2 = item.ui) == null ? void 0 : _h2.itemLeadingAvatar], active: active || item.active })
                                    }), null, 16, ["size", "class"])) : item.chip ? (openBlock(), createBlock(_sfc_main$I, mergeProps({
                                      key: 3,
                                      size: ((_i2 = item.ui) == null ? void 0 : _i2.itemLeadingChipSize) || ((_j = unref(uiProp)) == null ? void 0 : _j.itemLeadingChipSize) || ui.value.itemLeadingChipSize(),
                                      inset: "",
                                      standalone: ""
                                    }, item.chip, {
                                      "data-slot": "itemLeadingChip",
                                      class: ui.value.itemLeadingChip({ class: [(_k = unref(uiProp)) == null ? void 0 : _k.itemLeadingChip, (_l = item.ui) == null ? void 0 : _l.itemLeadingChip], active: active || item.active })
                                    }), null, 16, ["size", "class"])) : createCommentVNode("", true)
                                  ];
                                }),
                                item.prefix || (item.labelHtml || unref(get)(item, props.labelKey)) || (item.suffixHtml || item.suffix) || !!slots[item.slot ? `${item.slot}-label` : (group == null ? void 0 : group.slot) ? `${group.slot}-label` : `item-label`] || (unref(get)(item, props.descriptionKey) || !!slots[item.slot ? `${item.slot}-description` : (group == null ? void 0 : group.slot) ? `${group.slot}-description` : `item-description`]) ? (openBlock(), createBlock("span", {
                                  key: 0,
                                  "data-slot": "itemWrapper",
                                  class: ui.value.itemWrapper({ class: [(_a3 = unref(uiProp)) == null ? void 0 : _a3.itemWrapper, (_b2 = item.ui) == null ? void 0 : _b2.itemWrapper] })
                                }, [
                                  createVNode("span", {
                                    "data-slot": "itemLabel",
                                    class: ui.value.itemLabel({ class: [(_c = unref(uiProp)) == null ? void 0 : _c.itemLabel, (_d = item.ui) == null ? void 0 : _d.itemLabel], active: active || item.active })
                                  }, [
                                    renderSlot(_ctx.$slots, item.slot ? `${item.slot}-label` : (group == null ? void 0 : group.slot) ? `${group.slot}-label` : `item-label`, {
                                      item,
                                      index,
                                      ui: ui.value
                                    }, () => {
                                      var _a4, _b3, _c2, _d2, _e2, _f2, _g2, _h2, _i2, _j;
                                      return [
                                        item.prefix ? (openBlock(), createBlock("span", {
                                          key: 0,
                                          "data-slot": "itemLabelPrefix",
                                          class: ui.value.itemLabelPrefix({ class: [(_a4 = unref(uiProp)) == null ? void 0 : _a4.itemLabelPrefix, (_b3 = item.ui) == null ? void 0 : _b3.itemLabelPrefix] })
                                        }, toDisplayString(item.prefix), 3)) : createCommentVNode("", true),
                                        item.labelHtml ? (openBlock(), createBlock("span", {
                                          key: 1,
                                          "data-slot": "itemLabelBase",
                                          class: ui.value.itemLabelBase({ class: [(_c2 = unref(uiProp)) == null ? void 0 : _c2.itemLabelBase, (_d2 = item.ui) == null ? void 0 : _d2.itemLabelBase], active: active || item.active }),
                                          innerHTML: item.labelHtml
                                        }, null, 10, ["innerHTML"])) : (openBlock(), createBlock("span", {
                                          key: 2,
                                          "data-slot": "itemLabelBase",
                                          class: ui.value.itemLabelBase({ class: [(_e2 = unref(uiProp)) == null ? void 0 : _e2.itemLabelBase, (_f2 = item.ui) == null ? void 0 : _f2.itemLabelBase], active: active || item.active })
                                        }, toDisplayString(unref(get)(item, props.labelKey)), 3)),
                                        item.suffixHtml ? (openBlock(), createBlock("span", {
                                          key: 3,
                                          "data-slot": "itemLabelSuffix",
                                          class: ui.value.itemLabelSuffix({ class: [(_g2 = unref(uiProp)) == null ? void 0 : _g2.itemLabelSuffix, (_h2 = item.ui) == null ? void 0 : _h2.itemLabelSuffix], active: active || item.active }),
                                          innerHTML: item.suffixHtml
                                        }, null, 10, ["innerHTML"])) : item.suffix ? (openBlock(), createBlock("span", {
                                          key: 4,
                                          "data-slot": "itemLabelSuffix",
                                          class: ui.value.itemLabelSuffix({ class: [(_i2 = unref(uiProp)) == null ? void 0 : _i2.itemLabelSuffix, (_j = item.ui) == null ? void 0 : _j.itemLabelSuffix], active: active || item.active })
                                        }, toDisplayString(item.suffix), 3)) : createCommentVNode("", true)
                                      ];
                                    })
                                  ], 2),
                                  unref(get)(item, props.descriptionKey) || !!slots[item.slot ? `${item.slot}-description` : (group == null ? void 0 : group.slot) ? `${group.slot}-description` : `item-description`] ? (openBlock(), createBlock("span", {
                                    key: 0,
                                    "data-slot": "itemDescription",
                                    class: ui.value.itemDescription({ class: [(_e = unref(uiProp)) == null ? void 0 : _e.itemDescription, (_f = item.ui) == null ? void 0 : _f.itemDescription] })
                                  }, [
                                    renderSlot(_ctx.$slots, item.slot ? `${item.slot}-description` : (group == null ? void 0 : group.slot) ? `${group.slot}-description` : `item-description`, {
                                      item,
                                      index,
                                      ui: ui.value
                                    }, () => [
                                      createTextVNode(toDisplayString(unref(get)(item, props.descriptionKey)), 1)
                                    ])
                                  ], 2)) : createCommentVNode("", true)
                                ], 2)) : createCommentVNode("", true),
                                createVNode("span", {
                                  "data-slot": "itemTrailing",
                                  class: ui.value.itemTrailing({ class: [(_g = unref(uiProp)) == null ? void 0 : _g.itemTrailing, (_h = item.ui) == null ? void 0 : _h.itemTrailing] })
                                }, [
                                  renderSlot(_ctx.$slots, item.slot ? `${item.slot}-trailing` : (group == null ? void 0 : group.slot) ? `${group.slot}-trailing` : `item-trailing`, {
                                    item,
                                    index,
                                    ui: ui.value
                                  }, () => {
                                    var _a4, _b3, _c2, _d2, _e2, _f2, _g2;
                                    return [
                                      item.children && item.children.length > 0 ? (openBlock(), createBlock(_sfc_main$J, {
                                        key: 0,
                                        name: __props.childrenIcon || unref(appConfig).ui.icons.chevronRight,
                                        "data-slot": "itemTrailingIcon",
                                        class: ui.value.itemTrailingIcon({ class: [(_a4 = unref(uiProp)) == null ? void 0 : _a4.itemTrailingIcon, (_b3 = item.ui) == null ? void 0 : _b3.itemTrailingIcon] })
                                      }, null, 8, ["name", "class"])) : ((_c2 = item.kbds) == null ? void 0 : _c2.length) ? (openBlock(), createBlock("span", {
                                        key: 1,
                                        "data-slot": "itemTrailingKbds",
                                        class: ui.value.itemTrailingKbds({ class: [(_d2 = unref(uiProp)) == null ? void 0 : _d2.itemTrailingKbds, (_e2 = item.ui) == null ? void 0 : _e2.itemTrailingKbds] })
                                      }, [
                                        (openBlock(true), createBlock(Fragment, null, renderList(item.kbds, (kbd, kbdIndex) => {
                                          var _a5, _b4;
                                          return openBlock(), createBlock(_sfc_main$8, mergeProps({
                                            key: kbdIndex,
                                            size: ((_a5 = item.ui) == null ? void 0 : _a5.itemTrailingKbdsSize) || ((_b4 = unref(uiProp)) == null ? void 0 : _b4.itemTrailingKbdsSize) || ui.value.itemTrailingKbdsSize()
                                          }, { ref_for: true }, typeof kbd === "string" ? { value: kbd } : kbd), null, 16, ["size"]);
                                        }), 128))
                                      ], 2)) : (group == null ? void 0 : group.highlightedIcon) ? (openBlock(), createBlock(_sfc_main$J, {
                                        key: 2,
                                        name: group.highlightedIcon,
                                        "data-slot": "itemTrailingHighlightedIcon",
                                        class: ui.value.itemTrailingHighlightedIcon({ class: [(_f2 = unref(uiProp)) == null ? void 0 : _f2.itemTrailingHighlightedIcon, (_g2 = item.ui) == null ? void 0 : _g2.itemTrailingHighlightedIcon] })
                                      }, null, 8, ["name", "class"])) : createCommentVNode("", true)
                                    ];
                                  }),
                                  !((_i = item.children) == null ? void 0 : _i.length) ? (openBlock(), createBlock(unref(ListboxItemIndicator_default), {
                                    key: 0,
                                    "as-child": ""
                                  }, {
                                    default: withCtx(() => {
                                      var _a4, _b3;
                                      return [
                                        createVNode(_sfc_main$J, {
                                          name: __props.selectedIcon || unref(appConfig).ui.icons.check,
                                          "data-slot": "itemTrailingIcon",
                                          class: ui.value.itemTrailingIcon({ class: [(_a4 = unref(uiProp)) == null ? void 0 : _a4.itemTrailingIcon, (_b3 = item.ui) == null ? void 0 : _b3.itemTrailingIcon] })
                                        }, null, 8, ["name", "class"])
                                      ];
                                    }),
                                    _: 2
                                  }, 1024)) : createCommentVNode("", true)
                                ], 2)
                              ];
                            })
                          ]),
                          _: 2
                        }, 1040, ["class"])
                      ];
                    }),
                    _: 2
                  }, 1032, ["value", "disabled", "onSelect"])
                ]),
                _: 2
              }, 1040)
            ];
          }
        }),
        _: 3
      }, _parent));
      _push(ssrRenderComponent(unref(ListboxRoot_default), mergeProps({ ...unref(rootProps), ..._ctx.$attrs }, {
        ref_key: "rootRef",
        ref: rootRef,
        "selection-behavior": __props.selectionBehavior,
        "data-slot": "root",
        class: ui.value.root({ class: [(_a = unref(uiProp)) == null ? void 0 : _a.root, props.class] })
      }), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a2, _b, _c, _d;
          if (_push2) {
            if (__props.input) {
              _push2(ssrRenderComponent(unref(ListboxFilter_default), {
                modelValue: searchTerm.value,
                "onUpdate:modelValue": ($event) => searchTerm.value = $event,
                "as-child": ""
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  var _a3, _b2, _c2, _d2;
                  if (_push3) {
                    _push3(ssrRenderComponent(_sfc_main$C, mergeProps({
                      variant: "none",
                      size: __props.size
                    }, typeof props.input === "object" ? props.input : {}, {
                      placeholder: placeholder.value,
                      autofocus: __props.autofocus,
                      loading: __props.loading,
                      "loading-icon": __props.loadingIcon,
                      "trailing-icon": __props.trailingIcon,
                      icon: __props.icon || unref(appConfig).ui.icons.search,
                      "data-slot": "input",
                      class: ui.value.input({ class: (_a3 = unref(uiProp)) == null ? void 0 : _a3.input }),
                      onKeydown: onBackspace
                    }), createSlots({ _: 2 }, [
                      ((_b2 = history.value) == null ? void 0 : _b2.length) && (__props.back || !!slots.back) ? {
                        name: "leading",
                        fn: withCtx((_3, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            ssrRenderSlot(_ctx.$slots, "back", { ui: ui.value }, () => {
                              var _a4;
                              _push4(ssrRenderComponent(_sfc_main$E, mergeProps({
                                size: __props.size,
                                icon: __props.backIcon || unref(appConfig).ui.icons.arrowLeft,
                                color: "neutral",
                                variant: "link",
                                "aria-label": unref(t)("commandPalette.back")
                              }, typeof __props.back === "object" ? __props.back : {}, {
                                "data-slot": "back",
                                class: ui.value.back({ class: (_a4 = unref(uiProp)) == null ? void 0 : _a4.back }),
                                onClick: navigateBack
                              }), null, _parent4, _scopeId3));
                            }, _push4, _parent4, _scopeId3);
                          } else {
                            return [
                              renderSlot(_ctx.$slots, "back", { ui: ui.value }, () => {
                                var _a4;
                                return [
                                  createVNode(_sfc_main$E, mergeProps({
                                    size: __props.size,
                                    icon: __props.backIcon || unref(appConfig).ui.icons.arrowLeft,
                                    color: "neutral",
                                    variant: "link",
                                    "aria-label": unref(t)("commandPalette.back")
                                  }, typeof __props.back === "object" ? __props.back : {}, {
                                    "data-slot": "back",
                                    class: ui.value.back({ class: (_a4 = unref(uiProp)) == null ? void 0 : _a4.back }),
                                    onClick: navigateBack
                                  }), null, 16, ["size", "icon", "aria-label", "class"])
                                ];
                              })
                            ];
                          }
                        }),
                        key: "0"
                      } : void 0,
                      __props.close || !!slots.close ? {
                        name: "trailing",
                        fn: withCtx((_3, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            ssrRenderSlot(_ctx.$slots, "close", { ui: ui.value }, () => {
                              var _a4;
                              if (__props.close) {
                                _push4(ssrRenderComponent(_sfc_main$E, mergeProps({
                                  size: __props.size,
                                  icon: __props.closeIcon || unref(appConfig).ui.icons.close,
                                  color: "neutral",
                                  variant: "ghost",
                                  "aria-label": unref(t)("commandPalette.close")
                                }, typeof __props.close === "object" ? __props.close : {}, {
                                  "data-slot": "close",
                                  class: ui.value.close({ class: (_a4 = unref(uiProp)) == null ? void 0 : _a4.close }),
                                  onClick: ($event) => emits("update:open", false)
                                }), null, _parent4, _scopeId3));
                              } else {
                                _push4(`<!---->`);
                              }
                            }, _push4, _parent4, _scopeId3);
                          } else {
                            return [
                              renderSlot(_ctx.$slots, "close", { ui: ui.value }, () => {
                                var _a4;
                                return [
                                  __props.close ? (openBlock(), createBlock(_sfc_main$E, mergeProps({
                                    key: 0,
                                    size: __props.size,
                                    icon: __props.closeIcon || unref(appConfig).ui.icons.close,
                                    color: "neutral",
                                    variant: "ghost",
                                    "aria-label": unref(t)("commandPalette.close")
                                  }, typeof __props.close === "object" ? __props.close : {}, {
                                    "data-slot": "close",
                                    class: ui.value.close({ class: (_a4 = unref(uiProp)) == null ? void 0 : _a4.close }),
                                    onClick: ($event) => emits("update:open", false)
                                  }), null, 16, ["size", "icon", "aria-label", "class", "onClick"])) : createCommentVNode("", true)
                                ];
                              })
                            ];
                          }
                        }),
                        key: "1"
                      } : void 0
                    ]), _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(_sfc_main$C, mergeProps({
                        variant: "none",
                        size: __props.size
                      }, typeof props.input === "object" ? props.input : {}, {
                        placeholder: placeholder.value,
                        autofocus: __props.autofocus,
                        loading: __props.loading,
                        "loading-icon": __props.loadingIcon,
                        "trailing-icon": __props.trailingIcon,
                        icon: __props.icon || unref(appConfig).ui.icons.search,
                        "data-slot": "input",
                        class: ui.value.input({ class: (_c2 = unref(uiProp)) == null ? void 0 : _c2.input }),
                        onKeydown: withKeys(onBackspace, ["backspace"])
                      }), createSlots({ _: 2 }, [
                        ((_d2 = history.value) == null ? void 0 : _d2.length) && (__props.back || !!slots.back) ? {
                          name: "leading",
                          fn: withCtx(() => [
                            renderSlot(_ctx.$slots, "back", { ui: ui.value }, () => {
                              var _a4;
                              return [
                                createVNode(_sfc_main$E, mergeProps({
                                  size: __props.size,
                                  icon: __props.backIcon || unref(appConfig).ui.icons.arrowLeft,
                                  color: "neutral",
                                  variant: "link",
                                  "aria-label": unref(t)("commandPalette.back")
                                }, typeof __props.back === "object" ? __props.back : {}, {
                                  "data-slot": "back",
                                  class: ui.value.back({ class: (_a4 = unref(uiProp)) == null ? void 0 : _a4.back }),
                                  onClick: navigateBack
                                }), null, 16, ["size", "icon", "aria-label", "class"])
                              ];
                            })
                          ]),
                          key: "0"
                        } : void 0,
                        __props.close || !!slots.close ? {
                          name: "trailing",
                          fn: withCtx(() => [
                            renderSlot(_ctx.$slots, "close", { ui: ui.value }, () => {
                              var _a4;
                              return [
                                __props.close ? (openBlock(), createBlock(_sfc_main$E, mergeProps({
                                  key: 0,
                                  size: __props.size,
                                  icon: __props.closeIcon || unref(appConfig).ui.icons.close,
                                  color: "neutral",
                                  variant: "ghost",
                                  "aria-label": unref(t)("commandPalette.close")
                                }, typeof __props.close === "object" ? __props.close : {}, {
                                  "data-slot": "close",
                                  class: ui.value.close({ class: (_a4 = unref(uiProp)) == null ? void 0 : _a4.close }),
                                  onClick: ($event) => emits("update:open", false)
                                }), null, 16, ["size", "icon", "aria-label", "class", "onClick"])) : createCommentVNode("", true)
                              ];
                            })
                          ]),
                          key: "1"
                        } : void 0
                      ]), 1040, ["size", "placeholder", "autofocus", "loading", "loading-icon", "trailing-icon", "icon", "class"])
                    ];
                  }
                }),
                _: 3
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(ssrRenderComponent(unref(ListboxContent_default), {
              "data-slot": "content",
              class: ui.value.content({ class: (_a2 = unref(uiProp)) == null ? void 0 : _a2.content })
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                var _a3, _b2, _c2, _d2, _e, _f;
                if (_push3) {
                  if ((_a3 = filteredGroups.value) == null ? void 0 : _a3.length) {
                    _push3(`<div role="presentation" data-slot="viewport" class="${ssrRenderClass(ui.value.viewport({ class: (_b2 = unref(uiProp)) == null ? void 0 : _b2.viewport }))}"${_scopeId2}>`);
                    if (!!__props.virtualize) {
                      _push3(ssrRenderComponent(unref(ListboxVirtualizer_default), mergeProps({
                        options: filteredItems.value,
                        "text-content": (item2) => unref(get)(item2, props.labelKey)
                      }, virtualizerProps.value), {
                        default: withCtx(({ option: item, virtualItem }, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            _push4(ssrRenderComponent(unref(ReuseItemTemplate), {
                              item,
                              index: virtualItem.index
                            }, null, _parent4, _scopeId3));
                          } else {
                            return [
                              createVNode(unref(ReuseItemTemplate), {
                                item,
                                index: virtualItem.index
                              }, null, 8, ["item", "index"])
                            ];
                          }
                        }),
                        _: 1
                      }, _parent3, _scopeId2));
                    } else {
                      _push3(`<!--[-->`);
                      ssrRenderList(filteredGroups.value, (group) => {
                        var _a4;
                        _push3(ssrRenderComponent(unref(ListboxGroup_default), {
                          key: `group-${group.id}`,
                          "data-slot": "group",
                          class: ui.value.group({ class: (_a4 = unref(uiProp)) == null ? void 0 : _a4.group })
                        }, {
                          default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                            var _a5, _b3;
                            if (_push4) {
                              if (unref(get)(group, props.labelKey)) {
                                _push4(ssrRenderComponent(unref(ListboxGroupLabel_default), {
                                  "data-slot": "label",
                                  class: ui.value.label({ class: (_a5 = unref(uiProp)) == null ? void 0 : _a5.label })
                                }, {
                                  default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                                    if (_push5) {
                                      _push5(`${ssrInterpolate(unref(get)(group, props.labelKey))}`);
                                    } else {
                                      return [
                                        createTextVNode(toDisplayString(unref(get)(group, props.labelKey)), 1)
                                      ];
                                    }
                                  }),
                                  _: 2
                                }, _parent4, _scopeId3));
                              } else {
                                _push4(`<!---->`);
                              }
                              _push4(`<!--[-->`);
                              ssrRenderList(group.items, (item, index) => {
                                _push4(ssrRenderComponent(unref(ReuseItemTemplate), {
                                  key: `group-${group.id}-${index}`,
                                  item,
                                  index,
                                  group
                                }, null, _parent4, _scopeId3));
                              });
                              _push4(`<!--]-->`);
                            } else {
                              return [
                                unref(get)(group, props.labelKey) ? (openBlock(), createBlock(unref(ListboxGroupLabel_default), {
                                  key: 0,
                                  "data-slot": "label",
                                  class: ui.value.label({ class: (_b3 = unref(uiProp)) == null ? void 0 : _b3.label })
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(unref(get)(group, props.labelKey)), 1)
                                  ]),
                                  _: 2
                                }, 1032, ["class"])) : createCommentVNode("", true),
                                (openBlock(true), createBlock(Fragment, null, renderList(group.items, (item, index) => {
                                  return openBlock(), createBlock(unref(ReuseItemTemplate), {
                                    key: `group-${group.id}-${index}`,
                                    item,
                                    index,
                                    group
                                  }, null, 8, ["item", "index", "group"]);
                                }), 128))
                              ];
                            }
                          }),
                          _: 2
                        }, _parent3, _scopeId2));
                      });
                      _push3(`<!--]-->`);
                    }
                    _push3(`</div>`);
                  } else {
                    _push3(`<div data-slot="empty" class="${ssrRenderClass(ui.value.empty({ class: (_c2 = unref(uiProp)) == null ? void 0 : _c2.empty }))}"${_scopeId2}>`);
                    ssrRenderSlot(_ctx.$slots, "empty", { searchTerm: searchTerm.value }, () => {
                      _push3(`${ssrInterpolate(searchTerm.value ? unref(t)("commandPalette.noMatch", { searchTerm: searchTerm.value }) : unref(t)("commandPalette.noData"))}`);
                    }, _push3, _parent3, _scopeId2);
                    _push3(`</div>`);
                  }
                } else {
                  return [
                    ((_d2 = filteredGroups.value) == null ? void 0 : _d2.length) ? (openBlock(), createBlock("div", {
                      key: 0,
                      role: "presentation",
                      "data-slot": "viewport",
                      class: ui.value.viewport({ class: (_e = unref(uiProp)) == null ? void 0 : _e.viewport })
                    }, [
                      !!__props.virtualize ? (openBlock(), createBlock(unref(ListboxVirtualizer_default), mergeProps({
                        key: 0,
                        options: filteredItems.value,
                        "text-content": (item2) => unref(get)(item2, props.labelKey)
                      }, virtualizerProps.value), {
                        default: withCtx(({ option: item, virtualItem }) => [
                          createVNode(unref(ReuseItemTemplate), {
                            item,
                            index: virtualItem.index
                          }, null, 8, ["item", "index"])
                        ]),
                        _: 1
                      }, 16, ["options", "text-content"])) : (openBlock(true), createBlock(Fragment, { key: 1 }, renderList(filteredGroups.value, (group) => {
                        var _a4;
                        return openBlock(), createBlock(unref(ListboxGroup_default), {
                          key: `group-${group.id}`,
                          "data-slot": "group",
                          class: ui.value.group({ class: (_a4 = unref(uiProp)) == null ? void 0 : _a4.group })
                        }, {
                          default: withCtx(() => {
                            var _a5;
                            return [
                              unref(get)(group, props.labelKey) ? (openBlock(), createBlock(unref(ListboxGroupLabel_default), {
                                key: 0,
                                "data-slot": "label",
                                class: ui.value.label({ class: (_a5 = unref(uiProp)) == null ? void 0 : _a5.label })
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(unref(get)(group, props.labelKey)), 1)
                                ]),
                                _: 2
                              }, 1032, ["class"])) : createCommentVNode("", true),
                              (openBlock(true), createBlock(Fragment, null, renderList(group.items, (item, index) => {
                                return openBlock(), createBlock(unref(ReuseItemTemplate), {
                                  key: `group-${group.id}-${index}`,
                                  item,
                                  index,
                                  group
                                }, null, 8, ["item", "index", "group"]);
                              }), 128))
                            ];
                          }),
                          _: 2
                        }, 1032, ["class"]);
                      }), 128))
                    ], 2)) : (openBlock(), createBlock("div", {
                      key: 1,
                      "data-slot": "empty",
                      class: ui.value.empty({ class: (_f = unref(uiProp)) == null ? void 0 : _f.empty })
                    }, [
                      renderSlot(_ctx.$slots, "empty", { searchTerm: searchTerm.value }, () => [
                        createTextVNode(toDisplayString(searchTerm.value ? unref(t)("commandPalette.noMatch", { searchTerm: searchTerm.value }) : unref(t)("commandPalette.noData")), 1)
                      ])
                    ], 2))
                  ];
                }
              }),
              _: 3
            }, _parent2, _scopeId));
            if (!!slots.footer) {
              _push2(`<div data-slot="footer" class="${ssrRenderClass(ui.value.footer({ class: (_b = unref(uiProp)) == null ? void 0 : _b.footer }))}"${_scopeId}>`);
              ssrRenderSlot(_ctx.$slots, "footer", { ui: ui.value }, null, _push2, _parent2, _scopeId);
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              __props.input ? (openBlock(), createBlock(unref(ListboxFilter_default), {
                key: 0,
                modelValue: searchTerm.value,
                "onUpdate:modelValue": ($event) => searchTerm.value = $event,
                "as-child": ""
              }, {
                default: withCtx(() => {
                  var _a3, _b2;
                  return [
                    createVNode(_sfc_main$C, mergeProps({
                      variant: "none",
                      size: __props.size
                    }, typeof props.input === "object" ? props.input : {}, {
                      placeholder: placeholder.value,
                      autofocus: __props.autofocus,
                      loading: __props.loading,
                      "loading-icon": __props.loadingIcon,
                      "trailing-icon": __props.trailingIcon,
                      icon: __props.icon || unref(appConfig).ui.icons.search,
                      "data-slot": "input",
                      class: ui.value.input({ class: (_a3 = unref(uiProp)) == null ? void 0 : _a3.input }),
                      onKeydown: withKeys(onBackspace, ["backspace"])
                    }), createSlots({ _: 2 }, [
                      ((_b2 = history.value) == null ? void 0 : _b2.length) && (__props.back || !!slots.back) ? {
                        name: "leading",
                        fn: withCtx(() => [
                          renderSlot(_ctx.$slots, "back", { ui: ui.value }, () => {
                            var _a4;
                            return [
                              createVNode(_sfc_main$E, mergeProps({
                                size: __props.size,
                                icon: __props.backIcon || unref(appConfig).ui.icons.arrowLeft,
                                color: "neutral",
                                variant: "link",
                                "aria-label": unref(t)("commandPalette.back")
                              }, typeof __props.back === "object" ? __props.back : {}, {
                                "data-slot": "back",
                                class: ui.value.back({ class: (_a4 = unref(uiProp)) == null ? void 0 : _a4.back }),
                                onClick: navigateBack
                              }), null, 16, ["size", "icon", "aria-label", "class"])
                            ];
                          })
                        ]),
                        key: "0"
                      } : void 0,
                      __props.close || !!slots.close ? {
                        name: "trailing",
                        fn: withCtx(() => [
                          renderSlot(_ctx.$slots, "close", { ui: ui.value }, () => {
                            var _a4;
                            return [
                              __props.close ? (openBlock(), createBlock(_sfc_main$E, mergeProps({
                                key: 0,
                                size: __props.size,
                                icon: __props.closeIcon || unref(appConfig).ui.icons.close,
                                color: "neutral",
                                variant: "ghost",
                                "aria-label": unref(t)("commandPalette.close")
                              }, typeof __props.close === "object" ? __props.close : {}, {
                                "data-slot": "close",
                                class: ui.value.close({ class: (_a4 = unref(uiProp)) == null ? void 0 : _a4.close }),
                                onClick: ($event) => emits("update:open", false)
                              }), null, 16, ["size", "icon", "aria-label", "class", "onClick"])) : createCommentVNode("", true)
                            ];
                          })
                        ]),
                        key: "1"
                      } : void 0
                    ]), 1040, ["size", "placeholder", "autofocus", "loading", "loading-icon", "trailing-icon", "icon", "class"])
                  ];
                }),
                _: 3
              }, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
              createVNode(unref(ListboxContent_default), {
                "data-slot": "content",
                class: ui.value.content({ class: (_c = unref(uiProp)) == null ? void 0 : _c.content })
              }, {
                default: withCtx(() => {
                  var _a3, _b2, _c2;
                  return [
                    ((_a3 = filteredGroups.value) == null ? void 0 : _a3.length) ? (openBlock(), createBlock("div", {
                      key: 0,
                      role: "presentation",
                      "data-slot": "viewport",
                      class: ui.value.viewport({ class: (_b2 = unref(uiProp)) == null ? void 0 : _b2.viewport })
                    }, [
                      !!__props.virtualize ? (openBlock(), createBlock(unref(ListboxVirtualizer_default), mergeProps({
                        key: 0,
                        options: filteredItems.value,
                        "text-content": (item2) => unref(get)(item2, props.labelKey)
                      }, virtualizerProps.value), {
                        default: withCtx(({ option: item, virtualItem }) => [
                          createVNode(unref(ReuseItemTemplate), {
                            item,
                            index: virtualItem.index
                          }, null, 8, ["item", "index"])
                        ]),
                        _: 1
                      }, 16, ["options", "text-content"])) : (openBlock(true), createBlock(Fragment, { key: 1 }, renderList(filteredGroups.value, (group) => {
                        var _a4;
                        return openBlock(), createBlock(unref(ListboxGroup_default), {
                          key: `group-${group.id}`,
                          "data-slot": "group",
                          class: ui.value.group({ class: (_a4 = unref(uiProp)) == null ? void 0 : _a4.group })
                        }, {
                          default: withCtx(() => {
                            var _a5;
                            return [
                              unref(get)(group, props.labelKey) ? (openBlock(), createBlock(unref(ListboxGroupLabel_default), {
                                key: 0,
                                "data-slot": "label",
                                class: ui.value.label({ class: (_a5 = unref(uiProp)) == null ? void 0 : _a5.label })
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(unref(get)(group, props.labelKey)), 1)
                                ]),
                                _: 2
                              }, 1032, ["class"])) : createCommentVNode("", true),
                              (openBlock(true), createBlock(Fragment, null, renderList(group.items, (item, index) => {
                                return openBlock(), createBlock(unref(ReuseItemTemplate), {
                                  key: `group-${group.id}-${index}`,
                                  item,
                                  index,
                                  group
                                }, null, 8, ["item", "index", "group"]);
                              }), 128))
                            ];
                          }),
                          _: 2
                        }, 1032, ["class"]);
                      }), 128))
                    ], 2)) : (openBlock(), createBlock("div", {
                      key: 1,
                      "data-slot": "empty",
                      class: ui.value.empty({ class: (_c2 = unref(uiProp)) == null ? void 0 : _c2.empty })
                    }, [
                      renderSlot(_ctx.$slots, "empty", { searchTerm: searchTerm.value }, () => [
                        createTextVNode(toDisplayString(searchTerm.value ? unref(t)("commandPalette.noMatch", { searchTerm: searchTerm.value }) : unref(t)("commandPalette.noData")), 1)
                      ])
                    ], 2))
                  ];
                }),
                _: 3
              }, 8, ["class"]),
              !!slots.footer ? (openBlock(), createBlock("div", {
                key: 1,
                "data-slot": "footer",
                class: ui.value.footer({ class: (_d = unref(uiProp)) == null ? void 0 : _d.footer })
              }, [
                renderSlot(_ctx.$slots, "footer", { ui: ui.value })
              ], 2)) : createCommentVNode("", true)
            ];
          }
        }),
        _: 3
      }, _parent));
      _push(`<!--]-->`);
    };
  }
});
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../node_modules/@nuxt/ui/dist/runtime/components/CommandPalette.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const chainedShortcutRegex = /^[^-]+.*-.*[^-]+$/;
const combinedShortcutRegex = /^[^_]+.*_.*[^_]+$/;
const shiftableKeys = ["arrowleft", "arrowright", "arrowup", "arrowright", "tab", "escape", "enter", "backspace"];
function convertKeyToCode(key) {
  if (/^[a-z]$/i.test(key)) {
    return `Key${key.toUpperCase()}`;
  }
  if (/^\d$/.test(key)) {
    return `Digit${key}`;
  }
  if (/^f\d+$/i.test(key)) {
    return key.toUpperCase();
  }
  const specialKeys = {
    space: "Space",
    enter: "Enter",
    escape: "Escape",
    tab: "Tab",
    backspace: "Backspace",
    delete: "Delete",
    arrowup: "ArrowUp",
    arrowdown: "ArrowDown",
    arrowleft: "ArrowLeft",
    arrowright: "ArrowRight"
  };
  return specialKeys[key.toLowerCase()] || key;
}
function defineShortcuts(config, options = {}) {
  var _a, _b;
  const chainedInputs = ref([]);
  const clearChainedInput = () => {
    chainedInputs.value.splice(0, chainedInputs.value.length);
  };
  const debouncedClearChainedInput = useDebounceFn(clearChainedInput, (_a = options.chainDelay) != null ? _a : 800);
  const { macOS } = useKbd();
  const activeElement = useActiveElement();
  const layoutIndependent = (_b = options.layoutIndependent) != null ? _b : false;
  const shiftableCodes = shiftableKeys.map((k) => convertKeyToCode(k));
  const onKeyDown = (e) => {
    if (!e.key) {
      return;
    }
    const alphabetKey = layoutIndependent ? /^Key[A-Z]$/i.test(e.code) : /^[a-z]{1}$/i.test(e.key);
    const shiftableKey = layoutIndependent ? shiftableCodes.includes(e.code) : shiftableKeys.includes(e.key.toLowerCase());
    let chainedKey;
    chainedInputs.value.push(layoutIndependent ? e.code : e.key);
    if (chainedInputs.value.length >= 2) {
      chainedKey = chainedInputs.value.slice(-2).join("-");
      for (const shortcut of shortcuts.value.filter((s) => s.chained)) {
        if (shortcut.key !== chainedKey) {
          continue;
        }
        if (shortcut.enabled) {
          e.preventDefault();
          shortcut.handler(e);
        }
        clearChainedInput();
        return;
      }
    }
    for (const shortcut of shortcuts.value.filter((s) => !s.chained)) {
      if (layoutIndependent) {
        if (e.code !== shortcut.key) {
          continue;
        }
      } else {
        if (e.key.toLowerCase() !== shortcut.key) {
          continue;
        }
      }
      if (e.metaKey !== shortcut.metaKey) {
        continue;
      }
      if (e.ctrlKey !== shortcut.ctrlKey) {
        continue;
      }
      if (e.altKey !== shortcut.altKey) {
        continue;
      }
      if ((alphabetKey || shiftableKey || shortcut.shiftKey || e.shiftKey && (e.metaKey || e.ctrlKey)) && e.shiftKey !== shortcut.shiftKey) {
        continue;
      }
      if (shortcut.enabled) {
        e.preventDefault();
        shortcut.handler(e);
      }
      clearChainedInput();
      return;
    }
    debouncedClearChainedInput();
  };
  const usingInput = computed(() => {
    var _a2, _b2, _c;
    const tagName = (_a2 = activeElement.value) == null ? void 0 : _a2.tagName;
    const contentEditable = (_b2 = activeElement.value) == null ? void 0 : _b2.contentEditable;
    const usingInput2 = !!(tagName === "INPUT" || tagName === "TEXTAREA" || contentEditable === "true" || contentEditable === "plaintext-only");
    if (usingInput2) {
      return ((_c = activeElement.value) == null ? void 0 : _c.name) || true;
    }
    return false;
  });
  const shortcuts = computed(() => {
    return Object.entries(toValue(config)).map(([key, shortcutConfig]) => {
      var _a2, _b2;
      if (!shortcutConfig) {
        return null;
      }
      let shortcut;
      if (key.includes("-") && key !== "-" && !key.includes("_") && !((_a2 = key.match(chainedShortcutRegex)) == null ? void 0 : _a2.length)) {
        console.trace(`[Shortcut] Invalid key: "${key}"`);
      }
      if (key.includes("_") && key !== "_" && !((_b2 = key.match(combinedShortcutRegex)) == null ? void 0 : _b2.length)) {
        console.trace(`[Shortcut] Invalid key: "${key}"`);
      }
      const chained = key.includes("-") && key !== "-" && !key.includes("_");
      if (chained) {
        if (layoutIndependent) {
          const parts = key.split("-").map((p) => convertKeyToCode(p));
          shortcut = {
            key: parts.join("-"),
            metaKey: false,
            ctrlKey: false,
            shiftKey: false,
            altKey: false
          };
        } else {
          shortcut = {
            key: key.toLowerCase(),
            metaKey: false,
            ctrlKey: false,
            shiftKey: false,
            altKey: false
          };
        }
      } else {
        const keySplit = key.toLowerCase().split("_").map((k) => k);
        let baseKey = keySplit.filter((k) => !["meta", "command", "ctrl", "shift", "alt", "option"].includes(k)).join("_");
        if (layoutIndependent) {
          baseKey = convertKeyToCode(baseKey);
        }
        shortcut = {
          key: baseKey,
          metaKey: keySplit.includes("meta") || keySplit.includes("command"),
          ctrlKey: keySplit.includes("ctrl"),
          shiftKey: keySplit.includes("shift"),
          altKey: keySplit.includes("alt") || keySplit.includes("option")
        };
      }
      shortcut.chained = chained;
      if (!macOS.value && shortcut.metaKey && !shortcut.ctrlKey) {
        shortcut.metaKey = false;
        shortcut.ctrlKey = true;
      }
      if (typeof shortcutConfig === "function") {
        shortcut.handler = shortcutConfig;
      } else if (typeof shortcutConfig === "object") {
        shortcut = { ...shortcut, handler: shortcutConfig.handler };
      }
      if (!shortcut.handler) {
        console.trace("[Shortcut] Invalid value");
        return null;
      }
      let enabled = true;
      if (!shortcutConfig.usingInput) {
        enabled = !usingInput.value;
      } else if (typeof shortcutConfig.usingInput === "string") {
        enabled = usingInput.value === shortcutConfig.usingInput;
      }
      shortcut.enabled = enabled;
      return shortcut;
    }).filter(Boolean);
  });
  return useEventListener$1("keydown", onKeyDown);
}
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "RouteSearch",
  __ssrInlineRender: true,
  setup(__props) {
    const isOpen = ref(false);
    const selected = ref(null);
    const router = useRouter();
    const { t } = useI18n();
    const { extensionPages } = useAdminExtensions();
    const { hasPerm: hasAdminPerm } = useAdminPermissions();
    defineShortcuts({
      meta_k: () => {
        isOpen.value = true;
      }
    });
    const routes = computed(() => {
      const publicRoutes = [
        { id: "home", label: t("site.nav.home"), icon: "ph:house", to: "/" },
        { id: "products", label: t("site.nav.products"), icon: "ph:package", to: "/products" },
        {
          id: "pricing",
          label: t("site.nav.pricing"),
          icon: "ph:currency-circle-dollar",
          to: "/pricing"
        },
        { id: "about", label: t("site.nav.about"), icon: "ph:info", to: "/about" },
        { id: "contact", label: t("site.nav.contact"), icon: "ph:envelope", to: "/contact" }
      ];
      const adminRoutes = [
        { id: "admin-dashboard", label: t("admin.nav.dashboard"), icon: "ph:squares-four", to: "/admin/dashboard", permission: "dashboard" },
        { id: "admin-orders", label: t("admin.nav.orders"), icon: "ph:shopping-cart", to: "/admin/orders", permission: "orders" },
        { id: "admin-topups", label: t("admin.nav.topups"), icon: "ph:wallet", to: "/admin/orders?tab=topups", permission: "orders" },
        { id: "admin-stats", label: t("admin.nav.stats"), icon: "ph:chart-bar", to: "/admin/stats", permission: "stats" },
        { id: "admin-products", label: t("admin.nav.products"), icon: "ph:package", to: "/admin/products", permission: "products" },
        { id: "admin-customers", label: t("admin.nav.customers"), icon: "ph:users", to: "/admin/customers", permission: "customers" },
        { id: "admin-posts", label: t("admin.nav.blogs"), icon: "ph:newspaper-duotone", to: "/admin/posts", permission: "posts" },
        { id: "admin-cards", label: t("admin.nav.cards"), icon: "ph:barcode", to: "/admin/products?tab=cards", permission: "cards" },
        { id: "admin-subscriptions", label: t("admin.nav.subscriptions"), icon: "ph:calendar-check", to: "/admin/products?tab=subscriptions", permission: "subscriptions" },
        { id: "admin-promo", label: t("admin.nav.promo"), icon: "ph:megaphone-simple", to: "/admin/promo", permission: "promo" },
        { id: "admin-links", label: t("admin.nav.links", "\u77ED\u94FE\u8DF3\u8F6C"), icon: "ph:link-simple", to: "/admin/links", permission: "links" },
        { id: "admin-payments", label: t("admin.nav.payments"), icon: "ph:credit-card", to: "/admin/payments", permission: "payments" },
        { id: "admin-manages", label: t("admin.nav.manages"), icon: "ph:users-three", to: "/admin/settings/manages", permission: "admins" },
        { id: "admin-logs", label: t("admin.nav.logs"), icon: "ph:log", to: "/admin/logs", permission: "logs" },
        { id: "admin-themes", label: t("admin.nav.themes"), icon: "ph:sparkle-duotone", to: "/admin/settings/themes", permission: "settings" },
        { id: "admin-releases", label: t("admin.nav.releases", "\u7248\u672C\u53D1\u5E03"), icon: "ph:rocket-launch", to: "/admin/settings/releases", permission: "releases" },
        { id: "admin-settings", label: t("admin.nav.general"), icon: "ph:gear", to: "/admin/settings", permission: "settings" }
      ].filter((route) => hasAdminPerm(route.permission));
      const themeRoutes = extensionPages.value.filter((page) => hasAdminPerm(page.permissionCode || themeExtensionPermissionCode(page.extensionKey, page.key))).map((page) => ({
        id: `theme-extension-${page.key}`,
        label: page.title,
        icon: page.icon,
        to: page.route
      }));
      return [...publicRoutes, ...adminRoutes, ...themeRoutes];
    });
    const groups = computed(() => [
      {
        id: "routes",
        label: t("routeSearch.groupLabel"),
        items: routes.value
      }
    ]);
    watch(selected, (item) => {
      if (item && item.to) {
        isOpen.value = false;
        router.push(item.to);
        selected.value = null;
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UIcon = _sfc_main$J;
      const _component_UKbd = _sfc_main$8;
      const _component_UModal = _sfc_main$x;
      const _component_UCommandPalette = _sfc_main$4;
      _push(`<div${ssrRenderAttrs(_attrs)}><button type="button" class="group flex h-8 w-44 lg:w-56 items-center justify-between gap-2 rounded-lg border border-zinc-200/90 bg-white px-2.5 text-xs text-zinc-500 shadow-2xs transition hover:border-zinc-300 hover:text-zinc-800 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:border-white/[0.15] dark:hover:text-zinc-200 cursor-pointer"><span class="flex items-center gap-2 min-w-0">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:magnifying-glass",
        class: "h-3.5 w-3.5 shrink-0 text-zinc-400 group-hover:text-zinc-600 dark:text-zinc-500 dark:group-hover:text-zinc-300"
      }, null, _parent));
      _push(`<span class="truncate">${ssrInterpolate(_ctx.$t("routeSearch.searchRoutes"))}</span></span><span class="hidden lg:inline-flex items-center gap-0.5 shrink-0">`);
      _push(ssrRenderComponent(_component_UKbd, { size: "sm" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`\u2318`);
          } else {
            return [
              createTextVNode("\u2318")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UKbd, { size: "sm" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`K`);
          } else {
            return [
              createTextVNode("K")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</span></button>`);
      _push(ssrRenderComponent(_component_UModal, {
        open: isOpen.value,
        "onUpdate:open": ($event) => isOpen.value = $event
      }, {
        content: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UCommandPalette, {
              modelValue: selected.value,
              "onUpdate:modelValue": ($event) => selected.value = $event,
              groups: groups.value,
              autoselect: false,
              placeholder: _ctx.$t("routeSearch.placeholder"),
              class: "h-80 bg-white dark:bg-[#111113] ring-1 ring-zinc-200/90 dark:ring-white/[0.08]"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UCommandPalette, {
                modelValue: selected.value,
                "onUpdate:modelValue": ($event) => selected.value = $event,
                groups: groups.value,
                autoselect: false,
                placeholder: _ctx.$t("routeSearch.placeholder"),
                class: "h-80 bg-white dark:bg-[#111113] ring-1 ring-zinc-200/90 dark:ring-white/[0.08]"
              }, null, 8, ["modelValue", "onUpdate:modelValue", "groups", "placeholder"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/RouteSearch.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const __nuxt_component_4 = Object.assign(_sfc_main$3, { __name: "RouteSearch" });
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "LanguageSwitcher",
  __ssrInlineRender: true,
  props: {
    currentLocale: {},
    locales: { default: () => [] },
    showText: { type: Boolean },
    compact: { type: Boolean, default: false }
  },
  emits: ["switch"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const LOCALE_FLAGS = {
      en: "\u{1F1FA}\u{1F1F8}",
      zh: "\u{1F1E8}\u{1F1F3}",
      "zh-HK": "\u{1F1ED}\u{1F1F0}",
      "zh-TW": "\u{1F1F9}\u{1F1FC}",
      ru: "\u{1F1F7}\u{1F1FA}",
      ja: "\u{1F1EF}\u{1F1F5}",
      ko: "\u{1F1F0}\u{1F1F7}",
      es: "\u{1F1EA}\u{1F1F8}",
      pt: "\u{1F1E7}\u{1F1F7}",
      de: "\u{1F1E9}\u{1F1EA}",
      fr: "\u{1F1EB}\u{1F1F7}",
      id: "\u{1F1EE}\u{1F1E9}"
    };
    const getFlag = (code) => {
      var _a;
      return (_a = LOCALE_FLAGS[code]) != null ? _a : "\u{1F310}";
    };
    computed(() => {
      const found = (props.locales || []).find((l) => l.code === props.currentLocale);
      return found && found.name ? found.name : props.currentLocale;
    });
    computed(() => {
      return [
        (props.locales || []).map((loc) => ({
          label: loc.name || loc.code,
          flag: getFlag(loc.code),
          checked: props.currentLocale === loc.code,
          onSelect: () => emit("switch", loc.code),
          ...props.currentLocale === loc.code ? { class: "font-semibold text-gray-900 dark:text-white" } : {}
        }))
      ];
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ClientOnly = __nuxt_component_7$1;
      const _component_USkeleton = _sfc_main$r;
      _push(ssrRenderComponent(_component_ClientOnly, _attrs, {
        fallback: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="px-3 py-2 flex items-center gap-2 rounded-lg border border-transparent"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_USkeleton, { class: "h-4 w-4 rounded-full bg-gray-200 dark:bg-gray-800/50" }, null, _parent2, _scopeId));
            if (__props.showText) {
              _push2(ssrRenderComponent(_component_USkeleton, { class: "h-4 w-16 bg-gray-200 dark:bg-gray-800/50 rounded" }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "px-3 py-2 flex items-center gap-2 rounded-lg border border-transparent" }, [
                createVNode(_component_USkeleton, { class: "h-4 w-4 rounded-full bg-gray-200 dark:bg-gray-800/50" }),
                __props.showText ? (openBlock(), createBlock(_component_USkeleton, {
                  key: 0,
                  class: "h-4 w-16 bg-gray-200 dark:bg-gray-800/50 rounded"
                })) : createCommentVNode("", true)
              ])
            ];
          }
        })
      }, _parent));
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/LanguageSwitcher.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_6 = Object.assign(_sfc_main$2, { __name: "LanguageSwitcher" });
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "AdminHeader",
  __ssrInlineRender: true,
  emits: ["open-mobile-menu"],
  setup(__props) {
    const route = useRoute();
    const { getSetting } = useSettings();
    const { getLocalizedSetting } = useLocalizedSettings();
    const { locale, locales, t } = useI18n();
    const colorMode = useColorMode();
    useToast();
    const { storeSection, configSection, resolveLabel } = useAdminNav();
    const { extensionPages } = useAdminExtensions();
    const { admin: currentAdmin, hasPerm, resetAdmin } = useAdminPermissions();
    const ticketUnreadScope = computed(() => {
      var _a, _b, _c, _d;
      return hasPerm("tickets:view") ? String((_d = (_c = (_a = currentAdmin.value) == null ? void 0 : _a.id) != null ? _c : (_b = currentAdmin.value) == null ? void 0 : _b.username) != null ? _d : "") : "";
    });
    const unreadTicketCount = useAdminTicketUnread(ticketUnreadScope);
    const ticketNoticeLabel = computed(() => unreadTicketCount.value ? t("admin.header.unreadTickets", { count: unreadTicketCount.value }) : t("admin.nav.tickets"));
    computed(() => colorMode.value === "dark");
    const isZh = computed(() => locale.value.startsWith("zh"));
    const brandName = computed(() => String(getLocalizedSetting("site_name") || "APay"));
    const adminUsername = computed(() => {
      var _a;
      return String(((_a = currentAdmin.value) == null ? void 0 : _a.username) || "admin");
    });
    computed(() => (adminUsername.value.trim().charAt(0) || "A").toUpperCase());
    const breadcrumbs = computed(() => {
      const path = stripLocalePrefix(route.path);
      if (path.startsWith("/admin/settings")) {
        const rootLabel = t("admin.nav.settings", isZh.value ? "\u7CFB\u7EDF\u8BBE\u7F6E" : "Settings");
        if (path === "/admin/settings") {
          return [{ label: rootLabel }];
        }
        const matchedTab = SETTINGS_NAV_TABS.find((tab) => tab.route && (path === tab.route || path.startsWith(`${tab.route}/`)));
        if (matchedTab) {
          return [
            { label: rootLabel, to: "/admin/settings" },
            { label: t(matchedTab.labelKey) }
          ];
        }
        return [{ label: rootLabel }];
      }
      if (path.startsWith("/admin/stats/visitors") || path === "/admin/visitors") {
        return [
          { label: t("admin.nav.stats", isZh.value ? "\u8BBF\u95EE\u7EDF\u8BA1" : "Analytics"), to: "/admin/stats" },
          { label: isZh.value ? "\u72EC\u7ACB\u8BBF\u5BA2\u660E\u7EC6" : "Visitors" }
        ];
      }
      if (path === "/admin/profile") {
        return [{ label: t("admin.nav.profile", isZh.value ? "\u8D26\u53F7\u5B89\u5168" : "Profile") }];
      }
      const matchedExt = extensionPages.value.find((page) => path === page.route || path.startsWith(`${page.route}/`));
      if (matchedExt) {
        return [{ label: matchedExt.title }];
      }
      const allNavItems = [...storeSection.items, ...configSection.items];
      const matchedNav = allNavItems.find((item) => item.exact ? path === item.to : path === item.to || path.startsWith(`${item.to}/`));
      if (matchedNav) {
        const label = resolveLabel(matchedNav);
        if (path !== matchedNav.to) {
          if (path.endsWith("/create")) {
            return [{ label, to: matchedNav.to }, { label: isZh.value ? "\u65B0\u5EFA" : "Create" }];
          }
          if (path.endsWith("/categories")) {
            return [{ label, to: matchedNav.to }, { label: t("admin.postCategories.title", isZh.value ? "\u5206\u7C7B\u7BA1\u7406" : "Categories") }];
          }
          return [{ label, to: matchedNav.to }, { label: isZh.value ? "\u7F16\u8F91\u8BE6\u60C5" : "Detail" }];
        }
        return [{ label }];
      }
      const fallbackTitle = typeof route.meta.title === "string" && route.meta.title.trim() ? route.meta.title.trim() : isZh.value ? "\u7ECF\u8425\u6982\u89C8" : "Dashboard";
      return [{ label: fallbackTitle }];
    });
    const mobilePairBtnLabel = computed(() => isZh.value ? "\u624B\u673A\u626B\u7801\u5173\u8054" : "Pair Mobile Client");
    const mobilePairTitle = computed(() => isZh.value ? "\u624B\u673A\u7AEF\u626B\u7801\u5173\u8054" : "Pair with Mobile Client");
    const mobilePairSubtitle = computed(() => isZh.value ? "\u4F7F\u7528\u624B\u673A\u5BA2\u6237\u7AEF\u626B\u7801\u5373\u53EF\u4E00\u952E\u767B\u5F55\u5E76\u7ED1\u5B9A\u5F53\u524D APay \u72EC\u7ACB\u7AD9" : "Scan with your mobile client to sign in and link this APay store");
    const mobilePairHint = computed(() => isZh.value ? "\u6253\u5F00\u624B\u673A\u5BA2\u6237\u7AEF \u2192 \u5173\u8054\u8BBE\u5907 \u2192 \u9009\u62E9\u300CAPay \u72EC\u7ACB\u7AD9\u300D\u6216\u70B9\u51FB\u53F3\u4E0A\u89D2\u626B\u7801\u56FE\u6807\u5373\u53EF\u8FDE\u63A5\u3002" : "Open the mobile client \u2192 Link Device \u2192 Select APay Store or tap the QR scanner icon.");
    const isMobilePairModalOpen = ref(false);
    const isGeneratingPair = ref(false);
    const pairToken = ref("");
    const pairOrigin = ref("");
    const pairCandidates = ref([]);
    const pairError = ref("");
    const siteOrigin = computed(() => {
      if (pairOrigin.value) return pairOrigin.value;
      return "";
    });
    const qrPayload = computed(() => {
      if (!pairToken.value || !siteOrigin.value) return "";
      return buildApayMobileQrPayload(siteOrigin.value, pairToken.value, pairCandidates.value);
    });
    const qrSvg = computed(() => {
      if (!qrPayload.value) return "";
      return generateQrCodeSvg(qrPayload.value, { size: 240, margin: 4 });
    });
    const generateMobilePairCode = async () => {
      var _a, _b, _c;
      isGeneratingPair.value = true;
      pairError.value = "";
      try {
        const res = await $fetch("/api/admin/mobile-pair", {
          method: "POST",
          body: {}
        });
        pairToken.value = String((res == null ? void 0 : res.token) || "").trim();
        pairOrigin.value = String((res == null ? void 0 : res.recommendedOrigin) || ((_a = res == null ? void 0 : res.data) == null ? void 0 : _a.recommendedOrigin) || "").trim();
        const rawCandidates = (res == null ? void 0 : res.candidateOrigins) || ((_b = res == null ? void 0 : res.data) == null ? void 0 : _b.candidateOrigins);
        pairCandidates.value = Array.isArray(rawCandidates) ? rawCandidates.map((c) => String(c)) : [];
        if (!pairToken.value) {
          throw new Error(isZh.value ? "\u672A\u8FD4\u56DE\u6709\u6548 Token" : "No token returned");
        }
      } catch (e) {
        pairError.value = ((_c = e == null ? void 0 : e.data) == null ? void 0 : _c.message) || (e == null ? void 0 : e.message) || (isZh.value ? "\u751F\u6210\u914D\u5BF9\u7801\u5931\u8D25" : "Failed to generate pairing QR code");
      } finally {
        isGeneratingPair.value = false;
      }
    };
    const openMobilePairModal = async () => {
      isMobilePairModalOpen.value = true;
      if (!pairToken.value) {
        await generateMobilePairCode();
      }
    };
    const copyText = (value, successTitle) => {
      return;
    };
    const switchLocale = async (newLocale) => {
      locale.value = newLocale;
    };
    const logout = async () => {
      try {
        await $fetch("/api/admin/logout", { method: "POST" });
      } catch (e) {
        console.error("[admin-logout] request failed:", e);
      }
      resetAdmin();
      await navigateTo("/admin/login");
    };
    computed(() => [
      [
        {
          label: adminUsername.value,
          type: "label"
        }
      ],
      [
        {
          label: isZh.value ? "\u624B\u673A\u7AEF\u626B\u7801\u5173\u8054" : "Mobile App QR Login",
          icon: "ph:qr-code",
          onSelect: openMobilePairModal
        },
        {
          label: t("admin.nav.profile"),
          icon: "ph:user",
          onSelect: () => navigateTo("/admin/profile")
        }
      ],
      [
        {
          label: t("admin.header.logout"),
          icon: "ph:sign-out",
          onSelect: logout
        }
      ]
    ]);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UButton = _sfc_main$E;
      const _component_NuxtLink = __nuxt_component_3$2;
      const _component_SiteLogo = __nuxt_component_1$1;
      const _component_UIcon = _sfc_main$J;
      const _component_RouteSearch = __nuxt_component_4;
      const _component_UTooltip = _sfc_main$7;
      const _component_LanguageSwitcher = __nuxt_component_6;
      const _component_ClientOnly = __nuxt_component_7$1;
      const _component_FullScreenModal = __nuxt_component_8;
      _push(`<header${ssrRenderAttrs(mergeProps({ class: "sticky top-0 z-30 h-14 shrink-0 border-b border-zinc-200/65 bg-[#fafafa]/85 backdrop-blur-md dark:border-white/[0.06] dark:bg-[#09090b]/80" }, _attrs))}><div class="flex h-full w-full items-center justify-between gap-3 px-4 md:px-7"><div class="flex items-center gap-2.5 min-w-0">`);
      _push(ssrRenderComponent(_component_UButton, {
        color: "neutral",
        variant: "ghost",
        size: "sm",
        icon: "ph:list-bold",
        class: "md:hidden -ml-1.5",
        "aria-label": unref(isZh) ? "\u6253\u5F00\u5BFC\u822A\u83DC\u5355" : "Open menu",
        onClick: ($event) => _ctx.$emit("open-mobile-menu")
      }, null, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/dashboard",
        class: "flex items-center gap-2 min-w-0 md:hidden"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (unref(getSetting)("site_logo")) {
              _push2(`<div class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-zinc-200/80 bg-white p-1 dark:border-white/[0.08] dark:bg-white/[0.04]"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_SiteLogo, {
                "logo-data": unref(getSetting)("site_logo"),
                alt: unref(brandName),
                "container-class": "w-full h-full"
              }, null, _parent2, _scopeId));
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<span class="truncate text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"${_scopeId}>${ssrInterpolate(unref(brandName))}</span>`);
          } else {
            return [
              unref(getSetting)("site_logo") ? (openBlock(), createBlock("div", {
                key: 0,
                class: "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-zinc-200/80 bg-white p-1 dark:border-white/[0.08] dark:bg-white/[0.04]"
              }, [
                createVNode(_component_SiteLogo, {
                  "logo-data": unref(getSetting)("site_logo"),
                  alt: unref(brandName),
                  "container-class": "w-full h-full"
                }, null, 8, ["logo-data", "alt"])
              ])) : createCommentVNode("", true),
              createVNode("span", { class: "truncate text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50" }, toDisplayString(unref(brandName)), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<nav aria-label="Breadcrumb" class="hidden md:flex items-center gap-1.5 text-[13px] min-w-0">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/dashboard",
        class: "text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300 transition-colors shrink-0"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(isZh) ? "\u63A7\u5236\u53F0" : "Console")}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(isZh) ? "\u63A7\u5236\u53F0" : "Console"), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--[-->`);
      ssrRenderList(unref(breadcrumbs), (crumb, idx) => {
        _push(`<!--[-->`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:caret-right-bold",
          class: "h-3 w-3 shrink-0 text-zinc-300 dark:text-zinc-700"
        }, null, _parent));
        if (crumb.to && idx < unref(breadcrumbs).length - 1) {
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: crumb.to,
            class: "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors truncate"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(crumb.label)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(crumb.label), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        } else {
          _push(`<span class="font-medium text-zinc-900 dark:text-zinc-100 truncate">${ssrInterpolate(crumb.label)}</span>`);
        }
        _push(`<!--]-->`);
      });
      _push(`<!--]--></nav></div><div class="flex shrink-0 items-center gap-1.5 sm:gap-2"><div class="hidden md:block">`);
      _push(ssrRenderComponent(_component_RouteSearch, null, null, _parent));
      _push(`</div><div class="hidden md:block h-4 w-px bg-zinc-200/90 dark:bg-white/[0.08] mx-0.5"></div>`);
      if (unref(ticketUnreadScope)) {
        _push(ssrRenderComponent(_component_UTooltip, { text: unref(ticketNoticeLabel) }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_UButton, {
                to: { path: "/admin/tickets", query: unref(unreadTicketCount) ? { unread: "1" } : {} },
                color: unref(unreadTicketCount) ? "error" : "neutral",
                variant: unref(unreadTicketCount) ? "soft" : "ghost",
                size: "sm",
                icon: "ph:bell",
                class: "h-8 rounded-lg",
                "aria-label": unref(ticketNoticeLabel)
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    if (unref(unreadTicketCount)) {
                      _push3(`<span class="rounded-full bg-rose-600 px-1.5 py-0.5 text-[10px] font-semibold leading-none text-white tabular-nums" aria-hidden="true"${_scopeId2}>${ssrInterpolate(unref(unreadTicketCount) > 99 ? "99+" : unref(unreadTicketCount))}</span>`);
                    } else {
                      _push3(`<!---->`);
                    }
                  } else {
                    return [
                      unref(unreadTicketCount) ? (openBlock(), createBlock("span", {
                        key: 0,
                        class: "rounded-full bg-rose-600 px-1.5 py-0.5 text-[10px] font-semibold leading-none text-white tabular-nums",
                        "aria-hidden": "true"
                      }, toDisplayString(unref(unreadTicketCount) > 99 ? "99+" : unref(unreadTicketCount)), 1)) : createCommentVNode("", true)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_UButton, {
                  to: { path: "/admin/tickets", query: unref(unreadTicketCount) ? { unread: "1" } : {} },
                  color: unref(unreadTicketCount) ? "error" : "neutral",
                  variant: unref(unreadTicketCount) ? "soft" : "ghost",
                  size: "sm",
                  icon: "ph:bell",
                  class: "h-8 rounded-lg",
                  "aria-label": unref(ticketNoticeLabel)
                }, {
                  default: withCtx(() => [
                    unref(unreadTicketCount) ? (openBlock(), createBlock("span", {
                      key: 0,
                      class: "rounded-full bg-rose-600 px-1.5 py-0.5 text-[10px] font-semibold leading-none text-white tabular-nums",
                      "aria-hidden": "true"
                    }, toDisplayString(unref(unreadTicketCount) > 99 ? "99+" : unref(unreadTicketCount)), 1)) : createCommentVNode("", true)
                  ]),
                  _: 1
                }, 8, ["to", "color", "variant", "aria-label"])
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      if (unref(ticketUnreadScope)) {
        _push(`<span class="sr-only" role="status">${ssrInterpolate(unref(unreadTicketCount) ? unref(ticketNoticeLabel) : "")}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="hidden md:flex items-center gap-1">`);
      _push(ssrRenderComponent(_component_LanguageSwitcher, {
        "current-locale": unref(locale),
        locales: unref(locales),
        "show-text": true,
        compact: "",
        onSwitch: switchLocale
      }, null, _parent));
      _push(ssrRenderComponent(_component_UTooltip, { text: unref(mobilePairBtnLabel) }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "ghost",
              size: "sm",
              icon: "ph:qr-code",
              class: "h-8 w-8 justify-center rounded-lg text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white",
              "aria-label": unref(mobilePairBtnLabel),
              onClick: openMobilePairModal
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UButton, {
                color: "neutral",
                variant: "ghost",
                size: "sm",
                icon: "ph:qr-code",
                class: "h-8 w-8 justify-center rounded-lg text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white",
                "aria-label": unref(mobilePairBtnLabel),
                onClick: openMobilePairModal
              }, null, 8, ["aria-label"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(ssrRenderComponent(_component_UButton, {
        color: "neutral",
        variant: "outline",
        size: "sm",
        "trailing-icon": "ph:arrow-up-right",
        class: "ml-0.5 h-8 rounded-lg px-2.5 text-xs font-medium text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white",
        to: "/",
        target: "_blank"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("admin.header.viewStore"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("admin.header.viewStore")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(_component_UButton, {
        color: "neutral",
        variant: "ghost",
        size: "sm",
        icon: "ph:qr-code",
        class: "md:hidden",
        "aria-label": unref(mobilePairBtnLabel),
        onClick: openMobilePairModal
      }, null, _parent));
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</div></div>`);
      _push(ssrRenderComponent(_component_FullScreenModal, {
        modelValue: unref(isMobilePairModalOpen),
        "onUpdate:modelValue": ($event) => isRef(isMobilePairModalOpen) ? isMobilePairModalOpen.value = $event : null,
        title: unref(mobilePairTitle),
        "default-fullscreen": false,
        "max-width": "sm:max-w-md"
      }, createSlots({
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a;
          if (_push2) {
            _push2(`<div class="space-y-4"${_scopeId}><p class="text-sm text-zinc-500 dark:text-zinc-400"${_scopeId}>${ssrInterpolate(unref(mobilePairSubtitle))}</p><div class="flex flex-col items-center justify-center rounded-xl border border-zinc-200/80 dark:border-white/[0.08] bg-zinc-50/80 dark:bg-white/[0.02] p-5"${_scopeId}>`);
            if (unref(isGeneratingPair)) {
              _push2(`<div class="flex flex-col items-center justify-center h-56 gap-3"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:spinner-gap-bold",
                class: "w-6 h-6 animate-spin text-indigo-500"
              }, null, _parent2, _scopeId));
              _push2(`<span class="text-xs text-zinc-500"${_scopeId}>${ssrInterpolate(unref(isZh) ? "\u6B63\u5728\u7B7E\u53D1\u5B89\u5168\u914D\u5BF9\u4E8C\u7EF4\u7801..." : "Generating pairing QR code...")}</span></div>`);
            } else if (unref(pairError)) {
              _push2(`<div class="flex flex-col items-center justify-center h-56 text-center px-4 gap-3"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:warning-circle-bold",
                class: "w-8 h-8 text-rose-500"
              }, null, _parent2, _scopeId));
              _push2(`<p class="text-xs text-rose-600 dark:text-rose-400"${_scopeId}>${ssrInterpolate(unref(pairError))}</p>`);
              _push2(ssrRenderComponent(_component_UButton, {
                size: "xs",
                color: "primary",
                class: "admin-btn-primary",
                onClick: generateMobilePairCode
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(unref(isZh) ? "\u91CD\u8BD5" : "Retry")}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(unref(isZh) ? "\u91CD\u8BD5" : "Retry"), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div>`);
            } else if (unref(qrSvg)) {
              _push2(`<!--[--><div class="rounded-xl bg-white p-3 shadow-xs border border-zinc-200/70"${_scopeId}>${(_a = unref(qrSvg)) != null ? _a : ""}</div><div class="mt-3 text-center"${_scopeId}><div class="text-xs font-semibold text-zinc-800 dark:text-zinc-200"${_scopeId}>${ssrInterpolate(unref(siteOrigin))}</div><p class="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400 max-w-xs leading-relaxed"${_scopeId}>${ssrInterpolate(unref(mobilePairHint))}</p></div><!--]-->`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
            if (unref(pairToken) && !unref(isGeneratingPair)) {
              _push2(`<div${_scopeId}><div class="flex items-center gap-2 bg-zinc-50 dark:bg-black/40 border border-zinc-200 dark:border-white/[0.08] rounded-lg px-3 py-2"${_scopeId}><code class="text-xs text-emerald-600 dark:text-emerald-400 font-mono truncate flex-1"${_scopeId}>${ssrInterpolate(unref(pairToken))}</code>`);
              _push2(ssrRenderComponent(_component_UButton, {
                color: "neutral",
                variant: "ghost",
                icon: "ph:copy",
                size: "xs",
                title: unref(isZh) ? "\u590D\u5236 Token" : "Copy Token",
                onClick: ($event) => copyText(unref(pairToken), unref(isZh) ? "\u5DF2\u590D\u5236 Token" : "Token copied")
              }, null, _parent2, _scopeId));
              _push2(`</div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-4" }, [
                createVNode("p", { class: "text-sm text-zinc-500 dark:text-zinc-400" }, toDisplayString(unref(mobilePairSubtitle)), 1),
                createVNode("div", { class: "flex flex-col items-center justify-center rounded-xl border border-zinc-200/80 dark:border-white/[0.08] bg-zinc-50/80 dark:bg-white/[0.02] p-5" }, [
                  unref(isGeneratingPair) ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "flex flex-col items-center justify-center h-56 gap-3"
                  }, [
                    createVNode(_component_UIcon, {
                      name: "ph:spinner-gap-bold",
                      class: "w-6 h-6 animate-spin text-indigo-500"
                    }),
                    createVNode("span", { class: "text-xs text-zinc-500" }, toDisplayString(unref(isZh) ? "\u6B63\u5728\u7B7E\u53D1\u5B89\u5168\u914D\u5BF9\u4E8C\u7EF4\u7801..." : "Generating pairing QR code..."), 1)
                  ])) : unref(pairError) ? (openBlock(), createBlock("div", {
                    key: 1,
                    class: "flex flex-col items-center justify-center h-56 text-center px-4 gap-3"
                  }, [
                    createVNode(_component_UIcon, {
                      name: "ph:warning-circle-bold",
                      class: "w-8 h-8 text-rose-500"
                    }),
                    createVNode("p", { class: "text-xs text-rose-600 dark:text-rose-400" }, toDisplayString(unref(pairError)), 1),
                    createVNode(_component_UButton, {
                      size: "xs",
                      color: "primary",
                      class: "admin-btn-primary",
                      onClick: generateMobilePairCode
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(isZh) ? "\u91CD\u8BD5" : "Retry"), 1)
                      ]),
                      _: 1
                    })
                  ])) : unref(qrSvg) ? (openBlock(), createBlock(Fragment, { key: 2 }, [
                    createVNode("div", {
                      class: "rounded-xl bg-white p-3 shadow-xs border border-zinc-200/70",
                      innerHTML: unref(qrSvg)
                    }, null, 8, ["innerHTML"]),
                    createVNode("div", { class: "mt-3 text-center" }, [
                      createVNode("div", { class: "text-xs font-semibold text-zinc-800 dark:text-zinc-200" }, toDisplayString(unref(siteOrigin)), 1),
                      createVNode("p", { class: "mt-1 text-[11px] text-zinc-500 dark:text-zinc-400 max-w-xs leading-relaxed" }, toDisplayString(unref(mobilePairHint)), 1)
                    ])
                  ], 64)) : createCommentVNode("", true)
                ]),
                unref(pairToken) && !unref(isGeneratingPair) ? (openBlock(), createBlock("div", { key: 0 }, [
                  createVNode("div", { class: "flex items-center gap-2 bg-zinc-50 dark:bg-black/40 border border-zinc-200 dark:border-white/[0.08] rounded-lg px-3 py-2" }, [
                    createVNode("code", { class: "text-xs text-emerald-600 dark:text-emerald-400 font-mono truncate flex-1" }, toDisplayString(unref(pairToken)), 1),
                    createVNode(_component_UButton, {
                      color: "neutral",
                      variant: "ghost",
                      icon: "ph:copy",
                      size: "xs",
                      title: unref(isZh) ? "\u590D\u5236 Token" : "Copy Token",
                      onClick: ($event) => copyText(unref(pairToken), unref(isZh) ? "\u5DF2\u590D\u5236 Token" : "Token copied")
                    }, null, 8, ["title", "onClick"])
                  ])
                ])) : createCommentVNode("", true)
              ])
            ];
          }
        }),
        _: 2
      }, [
        unref(pairToken) && !unref(isGeneratingPair) ? {
          name: "footer",
          fn: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="flex w-full flex-wrap items-center justify-between gap-2"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UButton, {
                color: "neutral",
                variant: "ghost",
                size: "xs",
                icon: "ph:arrows-clockwise",
                loading: unref(isGeneratingPair),
                onClick: generateMobilePairCode
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(unref(isZh) ? "\u5237\u65B0\u914D\u5BF9\u7801\uFF08\u540A\u9500\u65E7\u7801\uFF09" : "Rotate QR Code")}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(unref(isZh) ? "\u5237\u65B0\u914D\u5BF9\u7801\uFF08\u540A\u9500\u65E7\u7801\uFF09" : "Rotate QR Code"), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`<div class="flex items-center gap-2"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UButton, {
                color: "neutral",
                variant: "outline",
                size: "xs",
                icon: "ph:clipboard-text",
                onClick: ($event) => copyText(unref(qrPayload), unref(isZh) ? "\u5DF2\u590D\u5236\u914D\u5BF9\u8F7D\u8377\uFF0C\u53EF\u5728 App \u626B\u7801\u9875\u53F3\u4E0A\u89D2\u7C98\u8D34" : "Pairing payload copied")
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(unref(isZh) ? "\u590D\u5236\u914D\u5BF9\u7801" : "Copy Payload")}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(unref(isZh) ? "\u590D\u5236\u914D\u5BF9\u7801" : "Copy Payload"), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(ssrRenderComponent(_component_UButton, {
                size: "xs",
                class: "admin-btn-primary",
                onClick: ($event) => isMobilePairModalOpen.value = false
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(unref(isZh) ? "\u5B8C\u6210" : "Done")}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(unref(isZh) ? "\u5B8C\u6210" : "Done"), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div></div>`);
            } else {
              return [
                createVNode("div", { class: "flex w-full flex-wrap items-center justify-between gap-2" }, [
                  createVNode(_component_UButton, {
                    color: "neutral",
                    variant: "ghost",
                    size: "xs",
                    icon: "ph:arrows-clockwise",
                    loading: unref(isGeneratingPair),
                    onClick: generateMobilePairCode
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(isZh) ? "\u5237\u65B0\u914D\u5BF9\u7801\uFF08\u540A\u9500\u65E7\u7801\uFF09" : "Rotate QR Code"), 1)
                    ]),
                    _: 1
                  }, 8, ["loading"]),
                  createVNode("div", { class: "flex items-center gap-2" }, [
                    createVNode(_component_UButton, {
                      color: "neutral",
                      variant: "outline",
                      size: "xs",
                      icon: "ph:clipboard-text",
                      onClick: ($event) => copyText(unref(qrPayload), unref(isZh) ? "\u5DF2\u590D\u5236\u914D\u5BF9\u8F7D\u8377\uFF0C\u53EF\u5728 App \u626B\u7801\u9875\u53F3\u4E0A\u89D2\u7C98\u8D34" : "Pairing payload copied")
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(isZh) ? "\u590D\u5236\u914D\u5BF9\u7801" : "Copy Payload"), 1)
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    createVNode(_component_UButton, {
                      size: "xs",
                      class: "admin-btn-primary",
                      onClick: ($event) => isMobilePairModalOpen.value = false
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(isZh) ? "\u5B8C\u6210" : "Done"), 1)
                      ]),
                      _: 1
                    }, 8, ["onClick"])
                  ])
                ])
              ];
            }
          }),
          key: "0"
        } : void 0
      ]), _parent));
      _push(`</header>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AdminHeader.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_2 = Object.assign(_sfc_main$1, { __name: "AdminHeader" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "admin",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    useHead({
      htmlAttrs: {
        "data-admin-ui": ""
      }
    });
    const isMobileMenuOpen = ref(false);
    const sidebarCollapsed = useCookie("admin_sidebar_collapsed", {
      default: () => false,
      maxAge: 31536e3
    });
    const { loadAdmin } = useAdminPermissions();
    const { loadAdminLocale } = useAdminLocale();
    [__temp, __restore] = withAsyncContext(() => useAsyncData("admin-permissions-bootstrap", () => loadAdmin())), await __temp, __restore();
    [__temp, __restore] = withAsyncContext(() => loadAdminLocale()), await __temp, __restore();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminMobileMenu = __nuxt_component_0;
      const _component_AdminSidebar = __nuxt_component_1;
      const _component_AdminHeader = __nuxt_component_2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "admin-shell min-h-screen bg-[#fafafa] text-zinc-900 font-sans dark:bg-[#09090b] dark:text-zinc-100" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_AdminMobileMenu, {
        open: isMobileMenuOpen.value,
        "onUpdate:open": ($event) => isMobileMenuOpen.value = $event
      }, null, _parent));
      _push(ssrRenderComponent(_component_AdminSidebar, {
        collapsed: unref(sidebarCollapsed),
        "onUpdate:collapsed": ($event) => isRef(sidebarCollapsed) ? sidebarCollapsed.value = $event : null
      }, null, _parent));
      _push(`<div class="${ssrRenderClass([unref(sidebarCollapsed) ? "md:pl-16" : "md:pl-[236px]", "min-h-screen flex flex-col transition-[padding-left] duration-200"])}">`);
      _push(ssrRenderComponent(_component_AdminHeader, {
        onOpenMobileMenu: ($event) => isMobileMenuOpen.value = true
      }, null, _parent));
      _push(`<main class="flex-1"><div class="mx-auto w-full max-w-[1480px] px-4 pt-5 pb-6 md:px-7">`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div></main></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/admin.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=admin-DVGgNJCZ.mjs.map
