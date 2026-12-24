import { av as useRoute, u as useI18n, a as useToast, d as useSettings, bi as useEffectiveTheme, az as useHead, bj as resolveSiteBrandName, aq as useFetch, n as _sfc_main$J, e as _sfc_main$E, _ as _sfc_main$z, a0 as navigateTo } from './server.mjs';
import { defineComponent, computed, withAsyncContext, ref, watch, mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrRenderAttr, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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
  ...{ directoryLayout: false },
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute();
    const { locale } = useI18n();
    const toast = useToast();
    const { settings } = useSettings();
    const effectiveTheme = useEffectiveTheme();
    const isZh = computed(() => locale.value.startsWith("zh"));
    useHead(() => {
      const baseTitle = isZh.value ? "MCP \u5BA2\u6237\u7AEF\u6388\u6743" : "MCP Client Authorization";
      const siteName = resolveSiteBrandName(settings.value, locale.value, effectiveTheme.value);
      return {
        title: siteName ? `${baseTitle} - ${siteName}` : baseTitle
      };
    });
    const inspectQuery = computed(() => ({
      mode: "inspect",
      response_type: String(route.query.response_type || "code"),
      client_id: String(route.query.client_id || ""),
      client_name: String(route.query.client_name || ""),
      redirect_uri: String(route.query.redirect_uri || ""),
      code_challenge: String(route.query.code_challenge || ""),
      code_challenge_method: String(route.query.code_challenge_method || "S256"),
      state: String(route.query.state || ""),
      scope: String(route.query.scope || ""),
      resource: String(route.query.resource || "")
    }));
    const { data: inspectData, pending, error } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      "/api/oauth/authorize",
      {
        query: inspectQuery
      },
      "$pPXMBKFvwq"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    const errorMessage = computed(() => {
      var _a;
      const err = error.value;
      return ((_a = err == null ? void 0 : err.data) == null ? void 0 : _a.message) || (err == null ? void 0 : err.message) || (isZh.value ? "\u7F3A\u5C11\u6709\u6548\u7684 client_id\u3001redirect_uri \u6216 PKCE S256 \u53C2\u6570" : "Missing valid client_id, redirect_uri, or PKCE S256 parameters");
    });
    const redirectHost = computed(() => {
      var _a, _b;
      const uri = (_b = (_a = inspectData.value) == null ? void 0 : _a.client) == null ? void 0 : _b.redirectUri;
      if (!uri) return "";
      try {
        const parsed = new URL(uri);
        return `${parsed.protocol}//${parsed.host}${parsed.pathname}`;
      } catch {
        return uri;
      }
    });
    const selectedScopes = ref(["mcp:tools"]);
    watch(
      () => {
        var _a;
        return (_a = inspectData.value) == null ? void 0 : _a.requestedScopes;
      },
      (scopes) => {
        if (Array.isArray(scopes) && scopes.length > 0) {
          selectedScopes.value = Array.from(/* @__PURE__ */ new Set(["mcp:tools", ...scopes]));
        }
      },
      { immediate: true }
    );
    const goToLogin = () => {
      navigateTo({
        path: "/auth/login",
        query: { redirect: route.fullPath }
      });
    };
    const submitting = ref(false);
    const authorizedDone = ref(Boolean(route.query.code));
    const submitDecision = async (decision) => {
      var _a;
      submitting.value = true;
      try {
        const res = await $fetch("/api/oauth/authorize", {
          method: "POST",
          body: {
            decision,
            client_id: inspectQuery.value.client_id,
            client_name: inspectQuery.value.client_name,
            redirect_uri: inspectQuery.value.redirect_uri,
            code_challenge: inspectQuery.value.code_challenge,
            code_challenge_method: inspectQuery.value.code_challenge_method,
            state: inspectQuery.value.state,
            resource: inspectQuery.value.resource,
            scopes: selectedScopes.value
          }
        });
        if ((res == null ? void 0 : res.inPageComplete) && decision === "approve") {
          submitting.value = false;
          authorizedDone.value = true;
          return;
        }
        if (res == null ? void 0 : res.redirectTo) {
          (void 0).location.href = res.redirectTo;
        }
      } catch (e) {
        submitting.value = false;
        toast.add({
          title: isZh.value ? "\u6388\u6743\u5931\u8D25" : "Authorization Failed",
          description: ((_a = e == null ? void 0 : e.data) == null ? void 0 : _a.message) || (e == null ? void 0 : e.message) || (isZh.value ? "\u5904\u7406\u6388\u6743\u8BF7\u6C42\u65F6\u51FA\u9519" : "Failed to process authorization"),
          color: "error"
        });
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d;
      const _component_UIcon = _sfc_main$J;
      const _component_UButton = _sfc_main$E;
      const _component_UBadge = _sfc_main$z;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-[80vh] py-16 px-4 sm:px-6 flex items-center justify-center" }, _attrs))}><div class="w-full max-w-xl">`);
      if (unref(pending) && !authorizedDone.value) {
        _push(`<div class="bg-white dark:bg-[#0A0A0A] border border-gray-200 dark:border-white/10 rounded-3xl p-8 space-y-4 animate-pulse"><div class="h-8 w-48 bg-gray-200 dark:bg-white/10 rounded-lg"></div><div class="h-4 w-full bg-gray-100 dark:bg-white/5 rounded"></div><div class="h-32 w-full bg-gray-100 dark:bg-white/5 rounded-2xl"></div></div>`);
      } else if (authorizedDone.value) {
        _push(`<div class="bg-white dark:bg-[#0A0A0A] border border-emerald-500/30 rounded-3xl p-8 text-center shadow-2xl space-y-5"><div class="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 dark:text-emerald-400 flex items-center justify-center mx-auto text-2xl font-bold"> \u2713 </div><h1 class="text-xl font-bold text-gray-900 dark:text-white">${ssrInterpolate(isZh.value ? "\u8D26\u53F7\u6388\u6743\u5DF2\u5B8C\u6210" : "Account Authorization Complete")}</h1><p class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">${ssrInterpolate(isZh.value ? `\u60A8\u7684\u8D26\u6237\u5DF2\u6210\u529F\u6388\u6743\u8FDE\u63A5\u81F3 ${((_b = (_a = unref(inspectData)) == null ? void 0 : _a.client) == null ? void 0 : _b.clientName) || "MCP \u5BA2\u6237\u7AEF"}\uFF0C\u73B0\u5728\u53EF\u4EE5\u5173\u95ED\u6B64\u9875\u9762\u5E76\u8FD4\u56DE\u5E94\u7528\u3002` : `Your account has been authorized for ${((_d = (_c = unref(inspectData)) == null ? void 0 : _c.client) == null ? void 0 : _d.clientName) || "MCP Client"}. You may now close this page and return to the application.`)}</p></div>`);
      } else if (unref(error) || !unref(inspectData)) {
        _push(`<div class="bg-white dark:bg-[#0A0A0A] border border-red-500/20 rounded-3xl p-8 text-center"><div class="w-14 h-14 rounded-2xl bg-red-500/10 text-red-500 dark:text-red-400 flex items-center justify-center mx-auto mb-5">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:warning-octagon-fill",
          class: "w-7 h-7"
        }, null, _parent));
        _push(`</div><h1 class="text-xl font-bold text-gray-900 dark:text-white mb-2">${ssrInterpolate(isZh.value ? "MCP \u6388\u6743\u8BF7\u6C42\u65E0\u6548" : "Invalid MCP Authorization Request")}</h1><p class="text-sm text-gray-500 dark:text-gray-400 mb-6 break-words">${ssrInterpolate(errorMessage.value)}</p>`);
        _push(ssrRenderComponent(_component_UButton, {
          to: "/",
          color: "neutral",
          variant: "outline"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(isZh.value ? "\u8FD4\u56DE\u9996\u9875" : "Return Home")}`);
            } else {
              return [
                createTextVNode(toDisplayString(isZh.value ? "\u8FD4\u56DE\u9996\u9875" : "Return Home"), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="bg-white dark:bg-[#0A0A0A] border border-gray-200 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6"><div class="flex items-start gap-4"><div class="w-12 h-12 rounded-2xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:plugs-connected-bold",
          class: "w-6 h-6"
        }, null, _parent));
        _push(`</div><div class="min-w-0 flex-1"><div class="flex items-center gap-2 flex-wrap"><h1 class="text-xl font-bold text-gray-900 dark:text-white truncate">${ssrInterpolate(unref(inspectData).client.clientName)}</h1>`);
        _push(ssrRenderComponent(_component_UBadge, {
          color: unref(inspectData).client.isRegisteredClient ? "success" : "neutral",
          variant: "subtle",
          size: "sm"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(inspectData).client.isRegisteredClient ? isZh.value ? "\u5DF2\u767B\u8BB0\u5BA2\u6237\u7AEF" : "Registered Client" : isZh.value ? "\u516C\u5171\u5BA2\u6237\u7AEF" : "Public Client")}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(inspectData).client.isRegisteredClient ? isZh.value ? "\u5DF2\u767B\u8BB0\u5BA2\u6237\u7AEF" : "Registered Client" : isZh.value ? "\u516C\u5171\u5BA2\u6237\u7AEF" : "Public Client"), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div><p class="text-sm text-gray-500 dark:text-gray-400 mt-1">${ssrInterpolate(isZh.value ? "\u6B63\u5728\u8BF7\u6C42\u901A\u8FC7 MCP (Model Context Protocol) \u8BBF\u95EE\u60A8\u7684\u8D26\u6237" : "is requesting MCP (Model Context Protocol) access to your account")}</p><p class="text-xs text-gray-400 dark:text-gray-500 mt-1 font-mono truncate">${ssrInterpolate(isZh.value ? "\u56DE\u8C03\u76EE\u6807\uFF1A" : "Redirect to: ")}${ssrInterpolate(redirectHost.value)}</p></div></div>`);
        if (!unref(inspectData).user) {
          _push(`<div class="bg-gray-50 dark:bg-white/[0.03] border border-gray-200 dark:border-white/10 rounded-2xl p-5 space-y-4"><p class="text-sm text-gray-600 dark:text-gray-300">${ssrInterpolate(isZh.value ? "\u8BF7\u5148\u767B\u5F55\u60A8\u7684\u4E3B\u8D26\u53F7\uFF0C\u7136\u540E\u518D\u786E\u8BA4\u662F\u5426\u5411\u8BE5\u5BA2\u6237\u7AEF\u6388\u4E88\u8BBF\u95EE\u6743\u9650\u3002" : "Please sign in to your account before approving this MCP client authorization.")}</p>`);
          _push(ssrRenderComponent(_component_UButton, {
            color: "primary",
            class: "w-full justify-center bg-purple-600 hover:bg-purple-500 text-white font-medium",
            icon: "ph:sign-in-bold",
            onClick: goToLogin
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(isZh.value ? "\u524D\u5F80\u767B\u5F55" : "Sign In to Continue")}`);
              } else {
                return [
                  createTextVNode(toDisplayString(isZh.value ? "\u524D\u5F80\u767B\u5F55" : "Sign In to Continue"), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div>`);
        } else if (unref(inspectData).isEmployeeDelegated) {
          _push(`<div class="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 space-y-3"><p class="text-sm text-amber-700 dark:text-amber-300 font-medium">${ssrInterpolate(isZh.value ? "\u5F53\u524D\u4E3A\u5458\u5DE5\u59D4\u6D3E\u5B50\u8D26\u53F7\u4F1A\u8BDD\uFF0C\u4E0D\u652F\u6301\u7B7E\u53D1\u5916\u90E8 MCP \u6388\u6743\u4EE4\u724C\u3002\u8BF7\u4F7F\u7528\u5E97\u4E3B\u4E3B\u8D26\u53F7\u767B\u5F55\u3002" : "Delegated employee sessions cannot issue external MCP tokens. Please sign in with the owner account.")}</p></div>`);
        } else {
          _push(`<!--[--><div class="bg-gray-50 dark:bg-white/[0.03] border border-gray-200 dark:border-white/10 rounded-2xl px-4 py-3 flex items-center justify-between gap-3"><div class="min-w-0"><div class="text-xs text-gray-500 dark:text-gray-400">${ssrInterpolate(isZh.value ? "\u5F53\u524D\u6388\u6743\u8D26\u53F7" : "Signed in as")}</div><div class="text-sm font-medium text-gray-900 dark:text-white truncate">${ssrInterpolate(unref(inspectData).user.nickname || unref(inspectData).user.email)} <span class="text-gray-500 dark:text-gray-400 font-normal">(${ssrInterpolate(unref(inspectData).user.email)})</span></div></div>`);
          _push(ssrRenderComponent(_component_UButton, {
            color: "neutral",
            variant: "ghost",
            size: "xs",
            onClick: goToLogin
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(isZh.value ? "\u5207\u6362\u8D26\u53F7" : "Switch")}`);
              } else {
                return [
                  createTextVNode(toDisplayString(isZh.value ? "\u5207\u6362\u8D26\u53F7" : "Switch"), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div><div class="space-y-3"><div class="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">${ssrInterpolate(isZh.value ? "\u6388\u4E88\u7684\u6743\u9650\u8303\u56F4 (Scopes)" : "Granted Permissions (Scopes)")}</div><div class="space-y-2 max-h-72 overflow-y-auto pr-1"><!--[-->`);
          ssrRenderList(unref(inspectData).scopeDefinitions, (scopeDef) => {
            _push(`<label class="${ssrRenderClass([selectedScopes.value.includes(scopeDef.code) ? "bg-purple-500/10 border-purple-500/30" : "bg-white dark:bg-white/[0.02] border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/20", "flex items-start gap-3 p-3 rounded-2xl border transition-colors cursor-pointer"])}"><input type="checkbox"${ssrRenderAttr("value", scopeDef.code)}${ssrIncludeBooleanAttr(selectedScopes.value.includes(scopeDef.code)) ? " checked" : ""}${ssrIncludeBooleanAttr(scopeDef.code === "mcp:tools") ? " disabled" : ""} class="mt-1 rounded border-gray-300 dark:border-white/20 bg-white dark:bg-black text-purple-600 focus:ring-purple-500"><div class="min-w-0 flex-1"><div class="flex items-center gap-2 flex-wrap"><span class="text-sm font-medium text-gray-900 dark:text-white">${ssrInterpolate(isZh.value ? scopeDef.labelZh : scopeDef.labelEn)}</span><code class="text-[11px] text-purple-600 dark:text-purple-300 bg-purple-500/10 px-1.5 py-0.5 rounded font-mono">${ssrInterpolate(scopeDef.code)}</code></div><p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">${ssrInterpolate(isZh.value ? scopeDef.descriptionZh : scopeDef.descriptionEn)}</p></div></label>`);
          });
          _push(`<!--]--></div></div><div class="bg-emerald-500/5 border border-emerald-500/20 rounded-2xl p-4 flex items-start gap-3">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:shield-check-fill",
            class: "w-5 h-5 text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5"
          }, null, _parent));
          _push(`<p class="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">${ssrInterpolate(isZh.value ? "\u5B89\u5168\u8FB9\u754C\u4FDD\u969C\uFF1A\u6B64 MCP \u4EE4\u724C\u53D7\u6838\u5FC3\u4F5C\u7528\u57DF\u95F8\u95E8\u4E25\u683C\u9694\u79BB\uFF0C\u7EDD\u4E0D\u4F1A\u83B7\u5F97\u4FEE\u6539\u5BC6\u7801\u3001\u53D1\u8D77\u652F\u4ED8\u7ED3\u8D26\u3001\u7BA1\u7406 API Token \u6216\u8BFB\u53D6\u5E73\u53F0\u5E97\u94FA\u660E\u6587\u5BC6\u94A5\u7684\u6743\u9650\u3002\u60A8\u53EF\u4EE5\u968F\u65F6\u5728\u300CAPI Token\u300D\u9875\u9762\u540A\u9500\u6B64\u6388\u6743\u3002" : "Security Guarantee: This MCP token is strictly isolated by the core scope gate. It can never change passwords, initiate payments, manage tokens, or read raw store secret keys. You can revoke it anytime in API Tokens.")}</p></div><div class="flex items-center justify-end gap-3 pt-2">`);
          _push(ssrRenderComponent(_component_UButton, {
            color: "neutral",
            variant: "outline",
            disabled: submitting.value,
            onClick: ($event) => submitDecision("deny")
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(isZh.value ? "\u62D2\u7EDD" : "Deny")}`);
              } else {
                return [
                  createTextVNode(toDisplayString(isZh.value ? "\u62D2\u7EDD" : "Deny"), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(ssrRenderComponent(_component_UButton, {
            color: "primary",
            class: "bg-purple-600 hover:bg-purple-500 text-white font-medium px-6",
            loading: submitting.value,
            onClick: ($event) => submitDecision("approve")
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(isZh.value ? "\u786E\u8BA4\u6388\u6743" : "Approve & Authorize")}`);
              } else {
                return [
                  createTextVNode(toDisplayString(isZh.value ? "\u786E\u8BA4\u6388\u6743" : "Approve & Authorize"), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div><!--]-->`);
        }
        _push(`</div>`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("core/pages/user/mcp-authorize/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-CJOzhmnq.mjs.map
