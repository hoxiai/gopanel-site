import { _ as __nuxt_component_1 } from './SiteLogo-D0E3lSYJ.mjs';
import { d as useSettings, ae as useAdminExtensions, aJ as useAdminSession, aK as useUserSession, u as useI18n, am as useAsyncData, az as useHead, av as useRoute, ai as useRouter, aL as firstAllowedAdminRoute, a0 as navigateTo, n as _sfc_main$J } from './server.mjs';
import { _ as __nuxt_component_2 } from './CaptchaSlider-CUggwh7e.mjs';
import { defineComponent, withAsyncContext, reactive, ref, computed, unref, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderList, ssrInterpolate, ssrRenderComponent, ssrRenderDynamicModel, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { u as useAdminLocale } from './useAdminLocale-CTNlpErc.mjs';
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
  __name: "login",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { fetchSettings, getSetting } = useSettings();
    const { extensionPermissionDefs } = useAdminExtensions();
    const { admin, loadAdmin } = useAdminSession();
    const { fetch: fetchUserSession } = useUserSession();
    const { t, locale, locales, setLocale } = useI18n();
    const { loadAdminLocale } = useAdminLocale();
    [__temp, __restore] = withAsyncContext(() => useAsyncData("admin-login-locale", () => loadAdminLocale())), await __temp, __restore();
    useHead({
      htmlAttrs: {
        "data-admin-ui": ""
      }
    });
    const route = useRoute();
    const router = useRouter();
    if (admin.value) {
      let redirectTarget = "/admin/dashboard";
      if (typeof route.query.redirect === "string" && route.query.redirect.startsWith("/admin") && !route.query.redirect.startsWith("/admin/login") && route.query.redirect !== "/admin/profile") {
        redirectTarget = route.query.redirect;
      } else {
        redirectTarget = firstAllowedAdminRoute(admin.value, extensionPermissionDefs == null ? void 0 : extensionPermissionDefs.value) || "/admin/dashboard";
      }
      [__temp, __restore] = withAsyncContext(() => navigateTo(redirectTarget, { replace: true })), await __temp, __restore();
    }
    const form = reactive({
      username: "",
      password: ""
    });
    const isLoading = ref(false);
    const errorMsg = ref("");
    const showPassword = ref(false);
    const captchaSliderRef = ref(null);
    const captchaTicket = ref("");
    const needCaptcha = ref(false);
    const onCaptchaSuccess = (ticket) => {
      captchaTicket.value = ticket;
      handleLogin();
    };
    const welcomeText = computed(() => {
      return t("admin.login.title");
    });
    const switchableLocales = computed(
      () => (unref(locales) || []).map((loc) => typeof loc === "string" ? { code: loc, name: loc } : loc)
    );
    const handleLogin = async () => {
      var _a, _b, _c, _d;
      if (isLoading.value) return;
      isLoading.value = true;
      errorMsg.value = "";
      const ticket = captchaTicket.value || void 0;
      captchaTicket.value = "";
      try {
        await $fetch("/api/admin/login", {
          method: "POST",
          body: {
            ...form,
            captchaTicket: ticket
          },
          // 服务端的报错文案走 getRequestLocale(),它只看 accept-language。不带这个头
          // 就是浏览器语言说了算:页面明明切成中文,「管理员不存在」却回英文。
          headers: { "accept-language": locale.value }
        });
      } catch (e) {
        errorMsg.value = ((_a = e.data) == null ? void 0 : _a.message) || ((_b = e.data) == null ? void 0 : _b.statusMessage) || t("admin.login.invalidCredentials");
        isLoading.value = false;
        const errData = ((_c = e == null ? void 0 : e.data) == null ? void 0 : _c.data) || (e == null ? void 0 : e.data) || e;
        const isLocked = Boolean((e == null ? void 0 : e.isLocked) || (errData == null ? void 0 : errData.isLocked) || (e == null ? void 0 : e.statusCode) === 429);
        const shouldShowCaptcha = !isLocked && Boolean((e == null ? void 0 : e.needCaptcha) || (errData == null ? void 0 : errData.needCaptcha));
        if (shouldShowCaptcha) {
          needCaptcha.value = true;
          (_d = captchaSliderRef.value) == null ? void 0 : _d.show();
        }
        return;
      }
      captchaTicket.value = "";
      needCaptcha.value = false;
      let redirectTarget = "/admin/dashboard";
      try {
        await Promise.all([
          loadAdmin(true),
          fetchUserSession().catch(() => {
          })
        ]);
        if (typeof route.query.redirect === "string" && route.query.redirect.startsWith("/admin") && !route.query.redirect.startsWith("/admin/login") && route.query.redirect !== "/admin/profile") {
          redirectTarget = route.query.redirect;
        } else {
          await fetchSettings();
          redirectTarget = firstAllowedAdminRoute(admin.value, extensionPermissionDefs == null ? void 0 : extensionPermissionDefs.value) || "/admin/dashboard";
        }
      } catch (e) {
        console.error("[admin-login] could not resolve the post-login landing page:", e);
        redirectTarget = "/admin/dashboard";
      } finally {
        isLoading.value = false;
      }
      router.push(redirectTarget);
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_SiteLogo = __nuxt_component_1;
      const _component_UIcon = _sfc_main$J;
      const _component_CaptchaSlider = __nuxt_component_2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-[#fafafa] text-zinc-900 dark:bg-[#09090b] dark:text-zinc-100" }, _attrs))}><div class="absolute inset-0 pointer-events-none"><div class="absolute inset-0 bg-[radial-gradient(#d4d4d8_1px,transparent_1px)] dark:bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_60%_55%_at_50%_40%,#000_55%,transparent_100%)]"></div><div class="absolute -top-32 left-1/2 -translate-x-1/2 h-[340px] w-[620px] rounded-full bg-indigo-500/[0.07] dark:bg-indigo-500/[0.1] blur-[100px]"></div></div><div class="w-full max-w-[400px] relative z-10">`);
      if (unref(switchableLocales).length > 1) {
        _push(`<div class="mb-4 flex justify-end"><div class="admin-segment" role="group"${ssrRenderAttr("aria-label", _ctx.$t("admin.login.language"))}><!--[-->`);
        ssrRenderList(unref(switchableLocales), (loc) => {
          _push(`<button type="button" class="admin-segment-item !py-1 !px-2.5 !text-[11px]"${ssrRenderAttr("data-active", loc.code === unref(locale))}${ssrRenderAttr("aria-pressed", loc.code === unref(locale))}>${ssrInterpolate(loc.name || loc.code)}</button>`);
        });
        _push(`<!--]--></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="admin-surface p-8 sm:p-9 rounded-2xl relative overflow-hidden"><div class="mb-7 text-center"><div class="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50 dark:border-white/[0.08] dark:bg-white/[0.04]">`);
      if (unref(getSetting)("site_logo")) {
        _push(ssrRenderComponent(_component_SiteLogo, {
          "logo-data": unref(getSetting)("site_logo"),
          alt: unref(welcomeText),
          class: "h-6 w-6"
        }, null, _parent));
      } else {
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:shield-check",
          class: "h-5 w-5 text-zinc-900 dark:text-zinc-100"
        }, null, _parent));
      }
      _push(`</div><h1 class="text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 mb-1">${ssrInterpolate(unref(welcomeText))}</h1><p class="text-zinc-500 dark:text-zinc-400 text-xs">${ssrInterpolate(_ctx.$t("admin.login.subtitle"))}</p></div>`);
      if (unref(route).query.setup === "success") {
        _push(`<div class="mb-6 px-3.5 py-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2.5">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:check-circle-fill",
          class: "w-4 h-4 shrink-0"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("admin.login.setupSuccess"))}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<form class="space-y-4"><div class="space-y-1.5"><label class="text-xs font-medium text-zinc-700 dark:text-zinc-300 block">${ssrInterpolate(_ctx.$t("admin.login.username"))}</label><input${ssrRenderAttr("value", unref(form).username)} type="text" class="w-full h-10 bg-zinc-50/70 dark:bg-white/[0.03] border border-zinc-200/90 dark:border-white/[0.09] rounded-xl px-3.5 text-sm text-zinc-950 dark:text-zinc-50 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all"${ssrRenderAttr("placeholder", _ctx.$t("admin.login.usernamePlaceholder"))} required></div><div class="space-y-1.5"><label class="text-xs font-medium text-zinc-700 dark:text-zinc-300 block">${ssrInterpolate(_ctx.$t("admin.login.password"))}</label><div class="relative"><input${ssrRenderDynamicModel(unref(showPassword) ? "text" : "password", unref(form).password, null)}${ssrRenderAttr("type", unref(showPassword) ? "text" : "password")} class="w-full h-10 bg-zinc-50/70 dark:bg-white/[0.03] border border-zinc-200/90 dark:border-white/[0.09] rounded-xl pl-3.5 pr-10 text-sm text-zinc-950 dark:text-zinc-50 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all" placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" required><button type="button" tabindex="-1" class="absolute inset-y-0 right-0 flex items-center px-3 text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-200 transition-colors focus:outline-none cursor-pointer"${ssrRenderAttr("aria-label", unref(showPassword) ? _ctx.$t("admin.login.hidePassword") : _ctx.$t("admin.login.showPassword"))}${ssrRenderAttr("aria-pressed", unref(showPassword))}>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: unref(showPassword) ? "ph:eye-slash" : "ph:eye",
        class: "w-4 h-4"
      }, null, _parent));
      _push(`</button></div></div><button type="submit" class="admin-btn-primary w-full h-10 text-sm font-medium rounded-xl flex items-center justify-center gap-2 mt-6 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"${ssrIncludeBooleanAttr(unref(isLoading)) ? " disabled" : ""}>`);
      if (unref(isLoading)) {
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:spinner-gap-bold",
          class: "w-4 h-4 animate-spin"
        }, null, _parent));
      } else {
        _push(`<span>${ssrInterpolate(_ctx.$t("admin.login.submit"))}</span>`);
      }
      if (!unref(isLoading)) {
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:arrow-right-bold",
          class: "w-3.5 h-3.5"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</button></form>`);
      if (unref(errorMsg)) {
        _push(`<div class="mt-5 px-3.5 py-2.5 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-600 dark:text-rose-400 text-xs flex items-center justify-center gap-2">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:warning-circle-fill",
          class: "w-4 h-4 shrink-0"
        }, null, _parent));
        _push(` ${ssrInterpolate(unref(errorMsg))}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="text-center mt-8 text-zinc-400 dark:text-zinc-600 text-[11px] font-medium tracking-wide">${ssrInterpolate(_ctx.$t("admin.login.footer"))} \xA9 ${ssrInterpolate((/* @__PURE__ */ new Date()).getFullYear())}</div></div>`);
      _push(ssrRenderComponent(_component_CaptchaSlider, {
        ref_key: "captchaSliderRef",
        ref: captchaSliderRef,
        onSuccess: onCaptchaSuccess
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/login.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=login-CxmhzG17.mjs.map
