import { d as useSettings, bi as useEffectiveTheme, u as useI18n, $ as useLocalePath, a as useToast, b as useConfirm, aC as useRequestURL, az as useHead, bj as resolveSiteBrandName, aq as useFetch, ai as useRouter, aj as __nuxt_component_3$2, e as _sfc_main$E, n as _sfc_main$J, _ as _sfc_main$z, i as _sfc_main$x, a2 as _sfc_main$D, g as _sfc_main$C, a3 as _sfc_main$B } from './server.mjs';
import { defineComponent, computed, ref, withAsyncContext, reactive, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, withModifiers, openBlock, createBlock, Fragment, renderList, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderAttr, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { settings } = useSettings();
    const effectiveTheme = useEffectiveTheme();
    const { formatDate } = useFormatTime();
    const { locale } = useI18n();
    const localePath = useLocalePath();
    const toast = useToast();
    const { confirm } = useConfirm();
    const requestUrl = useRequestURL({ xForwardedHost: true });
    const isZh = computed(() => locale.value.startsWith("zh"));
    const titleLabel = computed(() => isZh.value ? "API & MCP \u4EE4\u724C" : "API & MCP Tokens");
    useHead(() => {
      const siteName = resolveSiteBrandName(settings.value, locale.value, effectiveTheme.value);
      return {
        title: siteName ? `${titleLabel.value} - ${siteName}` : titleLabel.value
      };
    });
    const subtitleLabel = computed(() => isZh.value ? "\u7BA1\u7406\u5DF2\u6388\u6743\u7684 MCP \u5BA2\u6237\u7AEF\u8FDE\u63A5\uFF0C\u6216\u624B\u52A8\u7B7E\u53D1\u9650\u57DF\u4EE4\u724C\u4E0E API Token\u3002" : "Manage authorized MCP client connections or issue scoped MCP and API tokens.");
    const createLabel = computed(() => isZh.value ? "\u65B0\u5EFA Token" : "Create Token");
    const untitledLabel = computed(() => isZh.value ? "\u672A\u547D\u540D" : "Untitled");
    const createdLabel = computed(() => isZh.value ? "\u521B\u5EFA\u4E8E" : "Created");
    const lastUsedLabel = computed(() => isZh.value ? "\u6700\u8FD1\u4F7F\u7528" : "Last used");
    const expiresLabel = computed(() => isZh.value ? "\u8FC7\u671F\u65F6\u95F4" : "Expires");
    const neverLabel = computed(() => isZh.value ? "\u4ECE\u672A / \u6C38\u4E0D" : "Never");
    const revokeLabel = computed(() => isZh.value ? "\u540A\u9500" : "Revoke");
    const emptyTitleLabel = computed(() => isZh.value ? "\u8FD8\u6CA1\u6709 Token" : "No tokens yet");
    const emptyDescLabel = computed(() => isZh.value ? "\u521B\u5EFA\u4E00\u4E2A\u9650\u57DF MCP Token \u6216\u901A\u8FC7 OAuth 2.1 \u8FDE\u63A5\u60A8\u7684 AI \u5BA2\u6237\u7AEF\u3002" : "Create a scoped MCP token or connect your AI client via OAuth 2.1.");
    const nameLabel = computed(() => isZh.value ? "\u540D\u79F0" : "Name");
    const namePlaceholder = computed(() => isZh.value ? "\u4F8B\u5982\uFF1AClaude Desktop / \u6211\u7684\u811A\u672C" : "e.g. Claude Desktop / My script");
    const cancelLabel = computed(() => isZh.value ? "\u53D6\u6D88" : "Cancel");
    const revealTitleLabel = computed(() => isZh.value ? "\u4FDD\u5B58\u597D\u8FD9\u4E2A Token" : "Save this token");
    const revealDescLabel = computed(() => isZh.value ? "\u73B0\u5728\u590D\u5236\u5B83\u2014\u2014\u51FA\u4E8E\u5B89\u5168\u8003\u8651\uFF0C\u5173\u95ED\u8FD9\u4E2A\u7A97\u53E3\u540E\u5C31\u518D\u4E5F\u770B\u4E0D\u5230\u5B8C\u6574\u5185\u5BB9\u4E86\u3002" : "Copy it now \u2014 for security, you won\u2019t be able to see the full value again after closing this.");
    const doneLabel = computed(() => isZh.value ? "\u6211\u5DF2\u4FDD\u5B58" : "Done, I saved it");
    const mcpEndpointUrl = computed(() => `${requestUrl.origin}/api/mcp`);
    const showMcpConfigSnippets = ref(false);
    const oauthClientJsonSnippet = computed(() => JSON.stringify({
      mcpServers: {
        apay: {
          url: mcpEndpointUrl.value
        }
      }
    }, null, 2));
    const claudeCliSnippet = computed(() => `claude mcp add --transport http apay ${mcpEndpointUrl.value}`);
    const revealedMcpJsonSnippet = computed(() => JSON.stringify({
      mcpServers: {
        apay: {
          url: mcpEndpointUrl.value,
          headers: {
            Authorization: `Bearer ${revealedToken.value}`
          }
        }
      }
    }, null, 2));
    const tokenKindOptions = computed(() => [
      { label: isZh.value ? "MCP \u9650\u57DF\u4EE4\u724C\uFF08\u63A8\u8350\uFF0C\u4EC5\u5141\u8BB8\u6240\u9009 Scope\uFF09" : "Scoped MCP Token (Recommended)", value: "mcp" },
      { label: isZh.value ? "\u5168\u6743\u9650 API Token\uFF08\u5B8C\u6574\u8D26\u53F7\u63A5\u53E3\u6743\u9650\uFF09" : "Full Access API Token", value: "api" }
    ]);
    const expiryOptions = computed(() => [
      { label: isZh.value ? "30 \u5929" : "30 days", value: "30" },
      { label: isZh.value ? "90 \u5929" : "90 days", value: "90" },
      { label: isZh.value ? "365 \u5929" : "365 days", value: "365" },
      { label: isZh.value ? "\u6C38\u4E0D\u8FC7\u671F" : "Never expires", value: "never" }
    ]);
    const {
      data: tokensData,
      pending,
      refresh
    } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      "/api/users/tokens",
      {
        onResponseError({ response }) {
          if (response.status === 401) {
            useRouter().push("/login");
          }
        }
      },
      "$AuQQrL_UyF"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    const tokens = computed(() => {
      var _a;
      return ((_a = tokensData.value) == null ? void 0 : _a.data) || [];
    });
    const supportedScopes = computed(() => {
      var _a;
      return ((_a = tokensData.value) == null ? void 0 : _a.supportedScopes) || [];
    });
    const parseScopes = (scopes) => {
      if (Array.isArray(scopes)) return scopes;
      if (typeof scopes === "string" && scopes.startsWith("[")) {
        try {
          const parsed = JSON.parse(scopes);
          return Array.isArray(parsed) ? parsed : [];
        } catch {
          return [];
        }
      }
      return [];
    };
    const isScopedToken = (tok) => Boolean(tok.clientId || parseScopes(tok.scopes).length > 0);
    const tokenKindLabel = (tok) => {
      if (tok.clientId && tok.clientId !== "manual-mcp-token") {
        return isZh.value ? `OAuth \xB7 ${tok.clientName || "MCP"}` : `OAuth \xB7 ${tok.clientName || "MCP"}`;
      }
      if (isScopedToken(tok)) {
        return isZh.value ? "MCP \u9650\u57DF\u4EE4\u724C" : "Scoped MCP";
      }
      return isZh.value ? "\u5168\u6743\u9650 Token" : "Full Access";
    };
    const isExpired = (tok) => !!tok.expiresAt && new Date(tok.expiresAt).getTime() < Date.now();
    const statusColor = (tok) => {
      if (tok.revoked) return "neutral";
      if (isExpired(tok)) return "warning";
      return "success";
    };
    const statusLabel = (tok) => {
      if (tok.revoked) return isZh.value ? "\u5DF2\u540A\u9500" : "Revoked";
      if (isExpired(tok)) return isZh.value ? "\u5DF2\u8FC7\u671F" : "Expired";
      return isZh.value ? "\u6709\u6548" : "Active";
    };
    const isCreateModalOpen = ref(false);
    const isCreating = ref(false);
    const createForm = reactive({
      name: "",
      kind: "mcp",
      scopes: ["mcp:tools", "mcp:profile:read", "mcp:orders:read", "mcp:subscriptions:read", "mcp:theme:read"],
      expiresInDays: "90"
    });
    const openCreateModal = () => {
      createForm.name = "";
      createForm.kind = "mcp";
      createForm.scopes = ["mcp:tools", "mcp:profile:read", "mcp:orders:read", "mcp:subscriptions:read", "mcp:theme:read"];
      createForm.expiresInDays = "90";
      isCreateModalOpen.value = true;
    };
    const toggleFormScope = (code) => {
      if (code === "mcp:tools") return;
      const idx = createForm.scopes.indexOf(code);
      if (idx >= 0) {
        createForm.scopes.splice(idx, 1);
      } else {
        createForm.scopes.push(code);
      }
    };
    const isRevealModalOpen = ref(false);
    const revealedToken = ref("");
    const createToken = async () => {
      var _a;
      isCreating.value = true;
      try {
        const res = await $fetch("/api/users/tokens", {
          method: "POST",
          body: {
            name: createForm.name,
            kind: createForm.kind,
            scopes: createForm.kind === "mcp" ? createForm.scopes : void 0,
            expiresInDays: createForm.expiresInDays === "never" ? null : Number(createForm.expiresInDays)
          }
        });
        isCreateModalOpen.value = false;
        revealedToken.value = res.token;
        isRevealModalOpen.value = true;
        await refresh();
      } catch (e) {
        toast.add({
          title: isZh.value ? "\u9519\u8BEF" : "Error",
          description: ((_a = e.data) == null ? void 0 : _a.message) || (isZh.value ? "\u521B\u5EFA\u5931\u8D25" : "Failed to create token"),
          color: "error"
        });
      } finally {
        isCreating.value = false;
      }
    };
    const copyMcpEndpoint = () => {
      (void 0).clipboard.writeText(mcpEndpointUrl.value);
      toast.add({ title: isZh.value ? "\u5DF2\u590D\u5236 MCP \u7AEF\u70B9\u5730\u5740" : "MCP Endpoint URL Copied", color: "success" });
    };
    const copyOAuthClientJson = () => {
      (void 0).clipboard.writeText(oauthClientJsonSnippet.value);
      toast.add({ title: isZh.value ? "\u5DF2\u590D\u5236 OAuth JSON \u914D\u7F6E" : "OAuth JSON Config Copied", color: "success" });
    };
    const copyClaudeCliCommand = () => {
      (void 0).clipboard.writeText(claudeCliSnippet.value);
      toast.add({ title: isZh.value ? "\u5DF2\u590D\u5236 Claude CLI \u547D\u4EE4" : "Claude CLI Command Copied", color: "success" });
    };
    const copyRevealedToken = () => {
      if (!revealedToken.value) return;
      (void 0).clipboard.writeText(revealedToken.value);
      toast.add({ title: isZh.value ? "\u5DF2\u590D\u5236" : "Copied", color: "success" });
    };
    const copyRevealedMcpJson = () => {
      if (!revealedToken.value) return;
      (void 0).clipboard.writeText(revealedMcpJsonSnippet.value);
      toast.add({ title: isZh.value ? "\u5DF2\u590D\u5236 MCP JSON \u914D\u7F6E" : "MCP JSON Config Copied", color: "success" });
    };
    const revokeToken = async (tok) => {
      var _a;
      const isConfirmed = await confirm({
        title: revokeLabel.value,
        description: isZh.value ? `\u786E\u5B9A\u8981\u540A\u9500\u300C${tok.name || untitledLabel.value}\u300D\u5417\uFF1F\u7528\u5B83\u7B7E\u540D\u7684\u8BF7\u6C42\u4E0E\u5173\u8054\u7684\u5237\u65B0\u4EE4\u724C\u4F1A\u7ACB\u523B\u5931\u6548\u3002` : `Revoke "${tok.name || untitledLabel.value}"? Any request or refresh token associated with it will stop working immediately.`
      });
      if (!isConfirmed) return;
      try {
        await $fetch(`/api/users/tokens/${tok.id}`, { method: "DELETE" });
        await refresh();
        toast.add({ title: isZh.value ? "\u5DF2\u540A\u9500" : "Revoked", color: "success" });
      } catch (e) {
        toast.add({
          title: isZh.value ? "\u9519\u8BEF" : "Error",
          description: ((_a = e.data) == null ? void 0 : _a.message) || (isZh.value ? "\u540A\u9500\u5931\u8D25" : "Failed to revoke token"),
          color: "error"
        });
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_3$2;
      const _component_UButton = _sfc_main$E;
      const _component_UIcon = _sfc_main$J;
      const _component_UBadge = _sfc_main$z;
      const _component_UModal = _sfc_main$x;
      const _component_UFormField = _sfc_main$D;
      const _component_UInput = _sfc_main$C;
      const _component_USelect = _sfc_main$B;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-[#050505] pt-32 pb-20 px-6" }, _attrs))}><div class="max-w-3xl mx-auto"><div class="flex items-center justify-between mb-8 gap-4 flex-wrap"><div><h1 class="text-3xl font-bold text-white mb-2">${ssrInterpolate(titleLabel.value)}</h1><p class="text-gray-400">${ssrInterpolate(subtitleLabel.value)}</p></div><div class="flex items-center gap-2.5">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/user/account")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "outline",
              icon: "ph:shield-check",
              class: "font-medium"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(isZh.value ? "\u8D26\u53F7\u5B89\u5168\u4E0E\u6CE8\u9500" : "Account & Deletion")}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(isZh.value ? "\u8D26\u53F7\u5B89\u5168\u4E0E\u6CE8\u9500" : "Account & Deletion"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UButton, {
                color: "neutral",
                variant: "outline",
                icon: "ph:shield-check",
                class: "font-medium"
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(isZh.value ? "\u8D26\u53F7\u5B89\u5168\u4E0E\u6CE8\u9500" : "Account & Deletion"), 1)
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UButton, {
        color: "primary",
        class: "bg-purple-600 hover:bg-purple-500 text-white font-medium",
        icon: "ph:plus-bold",
        onClick: openCreateModal
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(createLabel.value)}`);
          } else {
            return [
              createTextVNode(toDisplayString(createLabel.value), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="bg-[#0A0A0A] border border-purple-500/20 rounded-2xl p-5 mb-8 space-y-3"><div class="flex items-center justify-between gap-3 flex-wrap"><div class="flex items-center gap-2.5">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:plugs-connected-bold",
        class: "w-5 h-5 text-purple-400"
      }, null, _parent));
      _push(`<span class="text-sm font-semibold text-white">${ssrInterpolate(isZh.value ? "MCP (Model Context Protocol) \u63A5\u5165\u7AEF\u70B9" : "MCP (Model Context Protocol) Server Endpoint")}</span>`);
      _push(ssrRenderComponent(_component_UBadge, {
        color: "primary",
        variant: "subtle",
        size: "xs"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`OAuth 2.1 + PKCE`);
          } else {
            return [
              createTextVNode("OAuth 2.1 + PKCE")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="flex items-center gap-2">`);
      _push(ssrRenderComponent(_component_UButton, {
        color: "neutral",
        variant: "ghost",
        size: "xs",
        icon: showMcpConfigSnippets.value ? "ph:caret-up" : "ph:code",
        onClick: ($event) => showMcpConfigSnippets.value = !showMcpConfigSnippets.value
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(isZh.value ? "\u5BA2\u6237\u7AEF JSON \u914D\u7F6E" : "Client JSON Config")}`);
          } else {
            return [
              createTextVNode(toDisplayString(isZh.value ? "\u5BA2\u6237\u7AEF JSON \u914D\u7F6E" : "Client JSON Config"), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UButton, {
        color: "neutral",
        variant: "ghost",
        size: "xs",
        icon: "ph:copy",
        onClick: copyMcpEndpoint
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(isZh.value ? "\u590D\u5236\u7AEF\u70B9\u5730\u5740" : "Copy Endpoint URL")}`);
          } else {
            return [
              createTextVNode(toDisplayString(isZh.value ? "\u590D\u5236\u7AEF\u70B9\u5730\u5740" : "Copy Endpoint URL"), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="bg-black/50 border border-white/10 rounded-xl px-3.5 py-2 font-mono text-xs text-purple-300 break-all">${ssrInterpolate(mcpEndpointUrl.value)}</div><p class="text-xs text-gray-400">${ssrInterpolate(isZh.value ? "\u652F\u6301\u5728 Claude Desktop\u3001Cursor\u3001WorkBuddy \u7B49\u5BA2\u6237\u7AEF\u76F4\u63A5\u586B\u5165\u4E0A\u65B9\u5730\u5740\u8D70 OAuth 2.1 \u7F51\u9875\u4E00\u952E\u6388\u6743\uFF0C\u4E5F\u53EF\u4EE5\u5728\u4E0B\u65B9\u624B\u52A8\u7B7E\u53D1\u5E26 Scope \u9650\u5236\u7684 apay_mcp_ \u4EE4\u724C\u3002" : "Connect directly via OAuth 2.1 browser flow in Claude Desktop, Cursor, or WorkBuddy using the URL above, or manually issue a scoped apay_mcp_ token below.")}</p>`);
      if (showMcpConfigSnippets.value) {
        _push(`<div class="pt-2 border-t border-white/10 space-y-3"><div class="space-y-1.5"><div class="flex items-center justify-between gap-2"><span class="text-xs font-medium text-gray-300">${ssrInterpolate(isZh.value ? "\u65B9\u5F0F\u4E00\uFF1AOAuth 2.1 \u81EA\u52A8\u7F51\u9875\u6388\u6743\u914D\u7F6E\uFF08\u63A8\u8350\uFF0C\u514D\u624B\u586B Token\uFF09" : "Option 1: OAuth 2.1 Auto-Login Config (Recommended)")}</span>`);
        _push(ssrRenderComponent(_component_UButton, {
          color: "neutral",
          variant: "ghost",
          size: "xs",
          icon: "ph:copy",
          onClick: copyOAuthClientJson
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(isZh.value ? "\u590D\u5236 JSON" : "Copy JSON")}`);
            } else {
              return [
                createTextVNode(toDisplayString(isZh.value ? "\u590D\u5236 JSON" : "Copy JSON"), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div><pre class="bg-black/60 border border-white/10 rounded-xl p-3 font-mono text-[11px] text-gray-300 overflow-x-auto">${ssrInterpolate(oauthClientJsonSnippet.value)}</pre></div><div class="space-y-1.5"><div class="flex items-center justify-between gap-2"><span class="text-xs font-medium text-gray-300">${ssrInterpolate(isZh.value ? "\u65B9\u5F0F\u4E8C\uFF1AClaude Code CLI \u4E00\u952E\u6DFB\u52A0\u547D\u4EE4" : "Option 2: Claude Code CLI Command")}</span>`);
        _push(ssrRenderComponent(_component_UButton, {
          color: "neutral",
          variant: "ghost",
          size: "xs",
          icon: "ph:copy",
          onClick: copyClaudeCliCommand
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(isZh.value ? "\u590D\u5236\u547D\u4EE4" : "Copy Command")}`);
            } else {
              return [
                createTextVNode(toDisplayString(isZh.value ? "\u590D\u5236\u547D\u4EE4" : "Copy Command"), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div><pre class="bg-black/60 border border-white/10 rounded-xl p-3 font-mono text-[11px] text-purple-300 overflow-x-auto">${ssrInterpolate(claudeCliSnippet.value)}</pre></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      if (unref(pending)) {
        _push(`<div class="space-y-4"><!--[-->`);
        ssrRenderList(3, (i) => {
          _push(`<div class="h-20 bg-[#0A0A0A] border border-white/5 rounded-2xl animate-pulse"></div>`);
        });
        _push(`<!--]--></div>`);
      } else if (tokens.value.length) {
        _push(`<div class="space-y-4"><!--[-->`);
        ssrRenderList(tokens.value, (tok) => {
          _push(`<div class="bg-[#0A0A0A] border border-white/10 rounded-2xl p-5 flex items-start justify-between gap-4"><div class="min-w-0 flex-1"><div class="flex items-center gap-2 flex-wrap"><span class="text-white font-medium truncate">${ssrInterpolate(tok.name || untitledLabel.value)}</span>`);
          _push(ssrRenderComponent(_component_UBadge, {
            color: statusColor(tok),
            variant: "subtle",
            size: "sm"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(statusLabel(tok))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(statusLabel(tok)), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(ssrRenderComponent(_component_UBadge, {
            color: isScopedToken(tok) ? "primary" : "warning",
            variant: "subtle",
            size: "sm"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(tokenKindLabel(tok))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(tokenKindLabel(tok)), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</div>`);
          if (parseScopes(tok.scopes).length) {
            _push(`<div class="flex flex-wrap gap-1.5 mt-2.5"><!--[-->`);
            ssrRenderList(parseScopes(tok.scopes), (scope) => {
              _push(`<span class="text-[11px] font-mono px-2 py-0.5 rounded-md bg-white/5 text-gray-300 border border-white/10">${ssrInterpolate(scope)}</span>`);
            });
            _push(`<!--]--></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<div class="text-xs text-gray-500 mt-2.5 flex flex-wrap gap-x-4 gap-y-1"><span>${ssrInterpolate(createdLabel.value)}: ${ssrInterpolate(unref(formatDate)(tok.createdAt))}</span><span>${ssrInterpolate(lastUsedLabel.value)}: ${ssrInterpolate(tok.lastUsedAt ? unref(formatDate)(tok.lastUsedAt) : neverLabel.value)}</span><span>${ssrInterpolate(expiresLabel.value)}: ${ssrInterpolate(tok.expiresAt ? unref(formatDate)(tok.expiresAt) : neverLabel.value)}</span></div></div>`);
          if (!tok.revoked) {
            _push(ssrRenderComponent(_component_UButton, {
              color: "error",
              variant: "outline",
              size: "sm",
              onClick: ($event) => revokeToken(tok)
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(revokeLabel.value)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(revokeLabel.value), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<div class="bg-[#0A0A0A] border border-white/5 rounded-3xl py-24 text-center"><div class="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:key",
          class: "w-10 h-10 text-gray-500"
        }, null, _parent));
        _push(`</div><h3 class="text-xl font-bold text-white mb-2">${ssrInterpolate(emptyTitleLabel.value)}</h3><p class="text-gray-400 mb-8 max-w-md mx-auto">${ssrInterpolate(emptyDescLabel.value)}</p>`);
        _push(ssrRenderComponent(_component_UButton, {
          color: "primary",
          class: "bg-purple-600 hover:bg-purple-500 font-medium px-6 py-2 rounded-full",
          onClick: openCreateModal
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(createLabel.value)}`);
            } else {
              return [
                createTextVNode(toDisplayString(createLabel.value), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      }
      _push(`</div>`);
      _push(ssrRenderComponent(_component_UModal, {
        open: isCreateModalOpen.value,
        "onUpdate:open": ($event) => isCreateModalOpen.value = $event,
        ui: { content: "bg-[#0A0A0A] border border-white/10 max-w-lg" }
      }, {
        content: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="p-6"${_scopeId}><h3 class="text-xl font-bold text-white mb-6"${_scopeId}>${ssrInterpolate(createLabel.value)}</h3><form class="space-y-5"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UFormField, { label: nameLabel.value }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_UInput, {
                    modelValue: createForm.name,
                    "onUpdate:modelValue": ($event) => createForm.name = $event,
                    required: "",
                    placeholder: namePlaceholder.value,
                    class: "w-full"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_UInput, {
                      modelValue: createForm.name,
                      "onUpdate:modelValue": ($event) => createForm.name = $event,
                      required: "",
                      placeholder: namePlaceholder.value,
                      class: "w-full"
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UFormField, {
              label: isZh.value ? "\u4EE4\u724C\u7C7B\u578B" : "Token Type"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_USelect, {
                    modelValue: createForm.kind,
                    "onUpdate:modelValue": ($event) => createForm.kind = $event,
                    items: tokenKindOptions.value,
                    class: "w-full"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_USelect, {
                      modelValue: createForm.kind,
                      "onUpdate:modelValue": ($event) => createForm.kind = $event,
                      items: tokenKindOptions.value,
                      class: "w-full"
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "items"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            if (createForm.kind === "mcp") {
              _push2(`<div class="space-y-2.5"${_scopeId}><div class="text-xs font-medium text-gray-300"${_scopeId}>${ssrInterpolate(isZh.value ? "\u52FE\u9009\u5141\u8BB8\u7684 MCP \u6743\u9650\u8303\u56F4 (Scopes)" : "Select Allowed MCP Scopes")}</div><div class="space-y-2 max-h-56 overflow-y-auto pr-1"${_scopeId}><!--[-->`);
              ssrRenderList(supportedScopes.value, (scopeDef) => {
                _push2(`<label class="flex items-start gap-2.5 p-2.5 rounded-xl border border-white/10 bg-white/[0.02] cursor-pointer"${_scopeId}><input type="checkbox"${ssrRenderAttr("value", scopeDef.code)}${ssrIncludeBooleanAttr(createForm.scopes.includes(scopeDef.code)) ? " checked" : ""}${ssrIncludeBooleanAttr(scopeDef.code === "mcp:tools") ? " disabled" : ""} class="mt-1 rounded border-white/20 bg-black text-purple-600"${_scopeId}><div class="min-w-0 flex-1"${_scopeId}><div class="flex items-center gap-2 flex-wrap"${_scopeId}><span class="text-xs font-medium text-white"${_scopeId}>${ssrInterpolate(isZh.value ? scopeDef.labelZh : scopeDef.labelEn)}</span><code class="text-[10px] font-mono text-purple-300 bg-purple-500/10 px-1.5 py-0.5 rounded"${_scopeId}>${ssrInterpolate(scopeDef.code)}</code></div><p class="text-[11px] text-gray-400 mt-0.5"${_scopeId}>${ssrInterpolate(isZh.value ? scopeDef.descriptionZh : scopeDef.descriptionEn)}</p></div></label>`);
              });
              _push2(`<!--]--></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(ssrRenderComponent(_component_UFormField, { label: expiresLabel.value }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_USelect, {
                    modelValue: createForm.expiresInDays,
                    "onUpdate:modelValue": ($event) => createForm.expiresInDays = $event,
                    items: expiryOptions.value,
                    class: "w-full"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_USelect, {
                      modelValue: createForm.expiresInDays,
                      "onUpdate:modelValue": ($event) => createForm.expiresInDays = $event,
                      items: expiryOptions.value,
                      class: "w-full"
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "items"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="flex justify-end gap-3 pt-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "ghost",
              onClick: ($event) => isCreateModalOpen.value = false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(cancelLabel.value)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(cancelLabel.value), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UButton, {
              type: "submit",
              color: "primary",
              class: "bg-purple-600 hover:bg-purple-500 text-white",
              loading: isCreating.value
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(createLabel.value)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(createLabel.value), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></form></div>`);
          } else {
            return [
              createVNode("div", { class: "p-6" }, [
                createVNode("h3", { class: "text-xl font-bold text-white mb-6" }, toDisplayString(createLabel.value), 1),
                createVNode("form", {
                  onSubmit: withModifiers(createToken, ["prevent"]),
                  class: "space-y-5"
                }, [
                  createVNode(_component_UFormField, { label: nameLabel.value }, {
                    default: withCtx(() => [
                      createVNode(_component_UInput, {
                        modelValue: createForm.name,
                        "onUpdate:modelValue": ($event) => createForm.name = $event,
                        required: "",
                        placeholder: namePlaceholder.value,
                        class: "w-full"
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  createVNode(_component_UFormField, {
                    label: isZh.value ? "\u4EE4\u724C\u7C7B\u578B" : "Token Type"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_USelect, {
                        modelValue: createForm.kind,
                        "onUpdate:modelValue": ($event) => createForm.kind = $event,
                        items: tokenKindOptions.value,
                        class: "w-full"
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "items"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  createForm.kind === "mcp" ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "space-y-2.5"
                  }, [
                    createVNode("div", { class: "text-xs font-medium text-gray-300" }, toDisplayString(isZh.value ? "\u52FE\u9009\u5141\u8BB8\u7684 MCP \u6743\u9650\u8303\u56F4 (Scopes)" : "Select Allowed MCP Scopes"), 1),
                    createVNode("div", { class: "space-y-2 max-h-56 overflow-y-auto pr-1" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(supportedScopes.value, (scopeDef) => {
                        return openBlock(), createBlock("label", {
                          key: scopeDef.code,
                          class: "flex items-start gap-2.5 p-2.5 rounded-xl border border-white/10 bg-white/[0.02] cursor-pointer"
                        }, [
                          createVNode("input", {
                            type: "checkbox",
                            value: scopeDef.code,
                            checked: createForm.scopes.includes(scopeDef.code),
                            disabled: scopeDef.code === "mcp:tools",
                            class: "mt-1 rounded border-white/20 bg-black text-purple-600",
                            onChange: ($event) => toggleFormScope(scopeDef.code)
                          }, null, 40, ["value", "checked", "disabled", "onChange"]),
                          createVNode("div", { class: "min-w-0 flex-1" }, [
                            createVNode("div", { class: "flex items-center gap-2 flex-wrap" }, [
                              createVNode("span", { class: "text-xs font-medium text-white" }, toDisplayString(isZh.value ? scopeDef.labelZh : scopeDef.labelEn), 1),
                              createVNode("code", { class: "text-[10px] font-mono text-purple-300 bg-purple-500/10 px-1.5 py-0.5 rounded" }, toDisplayString(scopeDef.code), 1)
                            ]),
                            createVNode("p", { class: "text-[11px] text-gray-400 mt-0.5" }, toDisplayString(isZh.value ? scopeDef.descriptionZh : scopeDef.descriptionEn), 1)
                          ])
                        ]);
                      }), 128))
                    ])
                  ])) : createCommentVNode("", true),
                  createVNode(_component_UFormField, { label: expiresLabel.value }, {
                    default: withCtx(() => [
                      createVNode(_component_USelect, {
                        modelValue: createForm.expiresInDays,
                        "onUpdate:modelValue": ($event) => createForm.expiresInDays = $event,
                        items: expiryOptions.value,
                        class: "w-full"
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "items"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  createVNode("div", { class: "flex justify-end gap-3 pt-2" }, [
                    createVNode(_component_UButton, {
                      color: "neutral",
                      variant: "ghost",
                      onClick: ($event) => isCreateModalOpen.value = false
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(cancelLabel.value), 1)
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    createVNode(_component_UButton, {
                      type: "submit",
                      color: "primary",
                      class: "bg-purple-600 hover:bg-purple-500 text-white",
                      loading: isCreating.value
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(createLabel.value), 1)
                      ]),
                      _: 1
                    }, 8, ["loading"])
                  ])
                ], 32)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UModal, {
        open: isRevealModalOpen.value,
        "onUpdate:open": ($event) => isRevealModalOpen.value = $event,
        ui: { content: "bg-[#0A0A0A] border border-white/10" }
      }, {
        content: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="p-6"${_scopeId}><div class="flex items-start gap-3 mb-5"${_scopeId}><div class="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 shrink-0"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:warning-fill",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`</div><div${_scopeId}><h3 class="text-lg font-bold text-white"${_scopeId}>${ssrInterpolate(revealTitleLabel.value)}</h3><p class="text-sm text-gray-400 mt-1"${_scopeId}>${ssrInterpolate(revealDescLabel.value)}</p></div></div><div class="flex items-center gap-2 bg-black/40 border border-white/10 rounded-xl px-4 py-3"${_scopeId}><code class="text-sm text-emerald-400 font-mono break-all flex-1"${_scopeId}>${ssrInterpolate(revealedToken.value)}</code>`);
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "ghost",
              icon: "ph:copy",
              size: "sm",
              onClick: copyRevealedToken
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="mt-4 space-y-1.5"${_scopeId}><div class="flex items-center justify-between gap-2"${_scopeId}><span class="text-xs font-medium text-gray-300"${_scopeId}>${ssrInterpolate(isZh.value ? "\u53EF\u76F4\u63A5\u7C98\u8D34\u5230 Cursor / Windsurf / Claude \u7684 mcpServers \u914D\u7F6E\uFF1A" : "Ready-to-paste mcpServers JSON config:")}</span>`);
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "ghost",
              size: "xs",
              icon: "ph:copy",
              onClick: copyRevealedMcpJson
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(isZh.value ? "\u590D\u5236 JSON \u914D\u7F6E" : "Copy JSON Config")}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(isZh.value ? "\u590D\u5236 JSON \u914D\u7F6E" : "Copy JSON Config"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><pre class="bg-black/60 border border-white/10 rounded-xl p-3 font-mono text-[11px] text-gray-300 overflow-x-auto"${_scopeId}>${ssrInterpolate(revealedMcpJsonSnippet.value)}</pre></div><div class="flex justify-end pt-6"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UButton, {
              color: "primary",
              class: "bg-purple-600 hover:bg-purple-500 text-white",
              onClick: ($event) => isRevealModalOpen.value = false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(doneLabel.value)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(doneLabel.value), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "p-6" }, [
                createVNode("div", { class: "flex items-start gap-3 mb-5" }, [
                  createVNode("div", { class: "w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 shrink-0" }, [
                    createVNode(_component_UIcon, {
                      name: "ph:warning-fill",
                      class: "w-5 h-5"
                    })
                  ]),
                  createVNode("div", null, [
                    createVNode("h3", { class: "text-lg font-bold text-white" }, toDisplayString(revealTitleLabel.value), 1),
                    createVNode("p", { class: "text-sm text-gray-400 mt-1" }, toDisplayString(revealDescLabel.value), 1)
                  ])
                ]),
                createVNode("div", { class: "flex items-center gap-2 bg-black/40 border border-white/10 rounded-xl px-4 py-3" }, [
                  createVNode("code", { class: "text-sm text-emerald-400 font-mono break-all flex-1" }, toDisplayString(revealedToken.value), 1),
                  createVNode(_component_UButton, {
                    color: "neutral",
                    variant: "ghost",
                    icon: "ph:copy",
                    size: "sm",
                    onClick: copyRevealedToken
                  })
                ]),
                createVNode("div", { class: "mt-4 space-y-1.5" }, [
                  createVNode("div", { class: "flex items-center justify-between gap-2" }, [
                    createVNode("span", { class: "text-xs font-medium text-gray-300" }, toDisplayString(isZh.value ? "\u53EF\u76F4\u63A5\u7C98\u8D34\u5230 Cursor / Windsurf / Claude \u7684 mcpServers \u914D\u7F6E\uFF1A" : "Ready-to-paste mcpServers JSON config:"), 1),
                    createVNode(_component_UButton, {
                      color: "neutral",
                      variant: "ghost",
                      size: "xs",
                      icon: "ph:copy",
                      onClick: copyRevealedMcpJson
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(isZh.value ? "\u590D\u5236 JSON \u914D\u7F6E" : "Copy JSON Config"), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  createVNode("pre", { class: "bg-black/60 border border-white/10 rounded-xl p-3 font-mono text-[11px] text-gray-300 overflow-x-auto" }, toDisplayString(revealedMcpJsonSnippet.value), 1)
                ]),
                createVNode("div", { class: "flex justify-end pt-6" }, [
                  createVNode(_component_UButton, {
                    color: "primary",
                    class: "bg-purple-600 hover:bg-purple-500 text-white",
                    onClick: ($event) => isRevealModalOpen.value = false
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(doneLabel.value), 1)
                    ]),
                    _: 1
                  }, 8, ["onClick"])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("core/pages/user/tokens/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-BO_HLOrr.mjs.map
