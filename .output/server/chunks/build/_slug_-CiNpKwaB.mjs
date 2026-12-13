import { ay as useRoute, v as useLocaleRouter, u as useI18n$1, bk as useRequestEvent, aE as setResponseStatus, bw as useJsonLd, bs as useSeoMeta, aC as useHead, an as __nuxt_component_3$1, n as _sfc_main$10, e as _sfc_main$X } from './server.mjs';
import { defineComponent, computed, ref, watch, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderAttr } from 'vue/server-renderer';
import { D as DOC_MODULES, a as DOC_GROUPS } from './docs-catalog-D09CTp_o.mjs';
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

const DOC_SECTION_SNIPPETS = {
  install: {
    0: {
      lang: "bash",
      code: `# Linux (amd64 / arm64) & macOS interactive installer
bash <(curl -fsSL https://gopanel.run)`
    },
    1: {
      lang: "powershell",
      code: `# Windows 10 1809+ (Build 17763+) 64-bit PowerShell (HTTPS + SHA-256 verified)
irm https://gopanel.run/install.ps1 | iex

# Custom port, install directory, offline package, or telemetry opt-out
$env:GOPANEL_TELEMETRY = "off"
.\\install.ps1 -InstallDir "$env:USERPROFILE\\.gopanel" -Port 5470 -User admin`
    },
    2: {
      lang: "bash",
      code: `# Pre-fill defaults & install from a local offline package
CONFIG_INSTALL_DIR=/opt/gopanel \\
CONFIG_PORT=5470 \\
CONFIG_USER=admin \\
CONFIG_SAFE_ENTER=myentry88 \\
CONFIG_INSTALL_GPAGENT=true \\
LOCAL_PACKAGE=./gopanel-linux-amd64.tar.gz \\
bash ./install.sh`
    },
    3: {
      lang: "bash",
      code: `# Disable anonymous install/upgrade telemetry via environment variable
GOPANEL_TELEMETRY=off bash <(curl -fsSL https://gopanel.run)
# or: DO_NOT_TRACK=1 bash <(curl -fsSL https://gopanel.run)

# Persistent opt-out file (preserved across upgrades)
sudo touch /opt/gopanel/telemetry_disabled`
    }
  },
  cli: {
    0: {
      lang: "text",
      code: `gopanel   (non-root service user)  -> Web UI, Fiber API, Code, Flow, SQLite (<base_dir>/db/gopanel.db)
gpc       (/usr/local/bin/gpc)     -> Audited root helper over local Unix socket / GoPanelGPC service
gp-agent  (<base_dir>/gp-agent)    -> Embedded Caddy gateway (CAP_NET_BIND_SERVICE) & host daemon supervision`
    },
    1: {
      lang: "bash",
      code: `sudo gpc panel status              # Service state (add --json for machine output)
sudo gpc panel info                # Service name, Main PID, base_dir, conf.yaml & pidfile
sudo gpc panel user-info           # Login URL, safe entrance, listen port & admin account
sudo gpc panel start | stop | restart
sudo gpc panel uninstall           # Cleanly remove gopanel, gp-agent & gpc services`
    },
    2: {
      lang: "bash",
      code: `# Reset super-admin password interactively (hidden TTY input, never exposed in argv)
sudo gpc panel reset-password

# Reset a specific panel account by email
sudo gpc panel reset-password ops@example.com

# Show current safe entrance & port directly from conf.yaml
sudo /opt/gopanel/gopanel -s -c /opt/gopanel/conf.yaml`
    },
    3: {
      lang: "bash",
      code: `# Custom upgrade check & app catalog endpoints
export GOPANEL_UPGRADE_URL="https://hoxi.dev/api/releases/check"
export GOPANEL_APP_REPO_URL="https://gopanel.cn/api/panel/apps"

# Re-run installer on an existing host to trigger transactional in-place upgrade
bash <(curl -fsSL https://gopanel.run)`
    }
  },
  clients: {
    0: {
      lang: "bash",
      code: `# Inspect active Web Control Plane URL, Safe Entrance, and admin account
sudo gpc panel user-info

# Read listen port and Safe Entrance directly from conf.yaml
sudo /opt/gopanel/gopanel -s -c /opt/gopanel/conf.yaml`
    },
    2: {
      lang: "text",
      code: `Web Console -> System / Mobile Devices -> Issue Pairing Code
  -> Scan QR or enter one-time code in GoPanel Mobile
  -> Device receives scoped MobileDeviceAuth credential (revocable anytime)`
    }
  },
  ai: {
    1: {
      lang: "text",
      code: `Project Repository (/srv/projects/my-saas)
  \u251C\u2500\u2500 main worktree (clean baseline)
  \u2514\u2500\u2500 managed session worktree -> AI edits, git status/diff, quality checks
        \u2514\u2500\u2500 Structured Delivery Job -> merge / resolve conflicts / push / revert`
    },
    2: {
      lang: "bash",
      code: `# Example project quality gate commands configured in Code Project Settings
npm run lint && npm run test:unit && npm run build
go vet ./... && go test -race ./...`
    }
  },
  pipeline: {
    0: {
      lang: "yaml",
      code: `# Typical Pipeline stage flow with Runner preset detection
stages:
  - checkout_git_source
  - install_and_cache_deps
  - lint_and_unit_test
  - build_immutable_artifact   # container image or static archive
  - publish_versioned_release  # immutable Release ID for Flow / rollback`
    },
    2: {
      lang: "text",
      code: `SUPER / ADMIN : create, update, delete pipelines, detect runner presets, publish Releases
SUB_ADMIN     : list pipelines, trigger/stop runs, inspect build records & live logs`
    }
  },
  flow: {
    0: {
      lang: "text",
      code: `Code Verified Commit / Git Source
  -> Pipeline Build & Immutable Release Artifact
  -> Preview Environment Auto-Deploy & Smoke Check
  -> Production Approval Gate (Web or Mobile)
  -> Transactional Cutover (Container Image / Static Archive + Pre-Backup)
  -> Runtime Health Watch & One-Click Rollback`
    }
  },
  website: {
    0: {
      lang: "text",
      code: `Public Traffic (80 / 443)
  -> gp-agent Embedded Caddy (transactional config reload & auto TLS)
       \u251C\u2500\u2500 Static Directory   (/opt/gopanel/www/...)
       \u251C\u2500\u2500 Reverse Proxy      (http://127.0.0.1:3000)
       \u251C\u2500\u2500 Container App      (versioned deploy + snapshot switch)
       \u2514\u2500\u2500 Website Tunnel     (remote intranet loopback over WSS)`
    },
    2: {
      lang: "json",
      code: `{
  "schema": "gopanel.website-diagnostic.v1",
  "eventId": "rel2026-req8821-order_empty",
  "websiteId": 17,
  "source": "backend",
  "kind": "business_error",
  "severity": "error",
  "title": "Order items missing",
  "route": "/api/orders/:id",
  "httpStatus": 500,
  "release": "8d91c4a",
  "occurredAt": "2026-11-29T08:00:00Z"
}`
    },
    3: {
      lang: "http",
      code: `# Local / Container Inbox: write <eventId>.tmp -> fsync -> atomic rename to <eventId>.ready
# Cross-Host Remote Hook (<= 32 KB body, +/- 5 min clock window, <= 60 req/min):
POST /api/website-diagnostics/17/events
X-GoPanel-Timestamp: 1795939200
X-GoPanel-Nonce: 9f82c1a4b7d6e30511a2
X-GoPanel-Signature: <hex(hmac_sha256(secret, "timestamp\\nnonce\\nPOST\\nrequestPath\\nsha256(body)"))>`
    }
  },
  certificate: {
    1: {
      lang: "text",
      code: `HTTP-01 : Public port 80 reachable -> Caddy serves ACME HTTP challenge automatically
DNS-01  : Cloud DNS API (Alibaba Cloud / Tencent Cloud / Cloudflare / Huawei Cloud / AWS)
          -> Supports wildcard (*.example.com) & intranet-only servers without port 80`
    },
    2: {
      lang: "text",
      code: `ACME Issue / Daily Auto-Renewal -> Update Local Caddy TLS -> Execute CDN Push Rules -> Stream Logs`
    }
  },
  container: {
    0: {
      lang: "bash",
      code: `# Rootless Podman user socket path managed by GoPanel on Linux
unix:///run/user/<uid>/podman/podman.sock

# Verify linger & user-level Podman socket status
loginctl show-user gopanel -p Linger
sudo -u gopanel XDG_RUNTIME_DIR=/run/user/$(id -u gopanel) systemctl --user status podman.socket`
    },
    1: {
      lang: "text",
      code: `Built-in One-Click Runtime Repairs:
- podman.socket & systemd user linger
- /etc/subuid & /etc/subgid namespace mappings (100000-165535)
- unqualified-search-registries = ["docker.io"] short-name resolution
- OCI runtime compatibility pin (crun >= 1.14 or runc drop-in)
- podman-compose / Docker Compose & port conflict checks`
    }
  },
  database: {
    1: {
      lang: "sql",
      code: `-- Run inside GoPanel SQL Console: inspect slow queries or table metadata
SELECT pid, usename, state, query_start, query
FROM pg_stat_activity
WHERE state <> 'idle'
ORDER BY query_start ASC;`
    },
    3: {
      lang: "redis",
      code: `# Built-in Redis Workbench Command Console examples
INFO memory
SCAN 0 MATCH session:* COUNT 100
TTL session:user:42`
    }
  },
  tunnel: {
    1: {
      lang: "text",
      code: `Intranet Service (127.0.0.1:8080, zero inbound ports)
  -> Intranet GoPanel Tunnel Client (outbound WSS, 10-min one-time pairing code)
  -> Public GoPanel (HTTPS + Caddy TLS + Domain Routing)
  -> Visitors access https://app.example.com (HTTP / HTTPS / SSE / WebSocket)`
    },
    3: {
      lang: "http",
      code: `# Hoxi Desktop registers publicId = "hoxi-gateway" on the tunnel client
# Mobile reaches Hoxi Desktop through the authenticated public GoPanel relay:
GET /api/tunnel/hoxi-nodes/:nodeId/proxy/*`
    }
  },
  node: {
    1: {
      lang: "text",
      code: `Mode 1: Read-Only Summary Token  -> GET /api/node/summary (metrics & health only, no control)
Mode 2: Remote Controlled Proxy  -> /api/node-proxy/:id/* & /api/node-proxy-ws/:id/*
                                    (admin JWT + one-time stream ticket for WS terminal & logs)`
    }
  },
  security: {
    1: {
      lang: "text",
      code: `Signals (Web / Auth / SSH / Host) -> Structured Security Event -> AI Risk Triage
  -> Proposed Remediation Action -> Human Approval (Web / Mobile) -> Audited Execution`
    },
    2: {
      lang: "bash",
      code: `# Firewalld baseline ports automatically allowed on Linux (including rootless Polkit rule)
firewall-cmd --zone=public --list-services   # ssh http https
firewall-cmd --zone=public --list-ports      # 5470/tcp`
    }
  },
  backup: {
    0: {
      lang: "text",
      code: `Supported Backup Storage Accounts:
Local Disk | Amazon S3 | Alibaba Cloud OSS | Tencent COS | Qiniu KODO | MinIO | SFTP | WebDAV | OneDrive`
    },
    1: {
      lang: "bash",
      code: `# Option A: Peer-to-peer online migration from Panel UI (Preflight -> Chunked Push -> Apply)
# Option B: Offline archive restore on the target server via CLI
sudo /opt/gopanel/gopanel --migrate-restore /root/gopanel-migration-20261129.tar.gz -c /opt/gopanel/conf.yaml
sudo gpc panel restart`
    },
    3: {
      lang: "bash",
      code: `# Copy your server's anonymous install_id to bind external offline monitoring at gopanel.cn / gopanel.dev
cat /opt/gopanel/install_id`
    }
  }
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[slug]",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const { localePath } = useLocaleRouter();
    const { t, tm, rt } = useI18n$1();
    const resolveString = (val) => {
      if (typeof val === "string") return val;
      if (val == null) return "";
      try {
        return String(rt(val));
      } catch (_) {
        return String(val);
      }
    };
    const slug = computed(() => {
      const slugParam = route.params.slug;
      return Array.isArray(slugParam) ? String(slugParam.filter(Boolean).at(-1) || "") : String(slugParam || "");
    });
    const currentModule = computed(() => DOC_MODULES.find((item) => item.slug === slug.value) || null);
    const moduleFound = computed(() => Boolean(currentModule.value));
    if (!moduleFound.value) {
      const reqEvent = useRequestEvent();
      if (reqEvent) setResponseStatus(reqEvent, 404);
    }
    const moduleIndex = computed(() => DOC_MODULES.findIndex((item) => item.slug === slug.value));
    const prevModule = computed(() => moduleIndex.value > 0 ? DOC_MODULES[moduleIndex.value - 1] : null);
    const nextModule = computed(
      () => moduleIndex.value >= 0 && moduleIndex.value < DOC_MODULES.length - 1 ? DOC_MODULES[moduleIndex.value + 1] : null
    );
    const sections = computed(() => {
      if (!moduleFound.value || !currentModule.value) return [];
      const rawList = tm(`panel.docs.modules.${slug.value}.sections`);
      if (!Array.isArray(rawList)) return [];
      const moduleSnippets = DOC_SECTION_SNIPPETS[currentModule.value.slug] || {};
      return rawList.map((raw, index) => {
        const inlineCode = resolveString(raw.code);
        const inlineLang = resolveString(raw.codeLang) || "bash";
        const snippet = inlineCode ? { lang: inlineLang, code: inlineCode } : moduleSnippets[index] || null;
        return {
          title: resolveString(raw.title),
          paragraphs: Array.isArray(raw.paragraphs) ? raw.paragraphs.map(resolveString).filter(Boolean) : [],
          items: Array.isArray(raw.items) ? raw.items.map(resolveString).filter(Boolean) : [],
          snippet
        };
      });
    });
    useJsonLd(
      "panel-doc",
      computed(() => {
        if (!moduleFound.value || !currentModule.value) return null;
        const docPath = localePath(`/docs/${slug.value}`);
        const title = t(`panel.docs.modules.${slug.value}.title`);
        const description = t(`panel.docs.modules.${slug.value}.desc`);
        return [
          {
            "@type": "TechArticle",
            "@id": `${docPath}#article`,
            headline: title,
            description,
            mainEntityOfPage: docPath
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "GoPanel", item: localePath("/") },
              { "@type": "ListItem", position: 2, name: t("panel.docs.title"), item: localePath("/docs") },
              { "@type": "ListItem", position: 3, name: title, item: docPath }
            ]
          }
        ];
      })
    );
    useSeoMeta({
      title: () => moduleFound.value ? `${t(`panel.docs.modules.${slug.value}.title`)} - GoPanel` : t("panel.docs.notFoundTitle"),
      description: () => moduleFound.value ? t(`panel.docs.modules.${slug.value}.desc`) : t("panel.docs.notFoundDesc")
    });
    useHead(() => !moduleFound.value ? { meta: [{ name: "robots", content: "noindex,follow" }] } : {});
    const copiedIndex = ref(null);
    watch(slug, () => {
      copiedIndex.value = null;
    });
    const openDemo = () => {
      return;
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_3$1;
      const _component_UIcon = _sfc_main$10;
      const _component_UButton = _sfc_main$X;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-gray-50 selection:bg-blue-100" }, _attrs))}><section class="max-w-[1400px] mx-auto px-6 py-12 lg:py-16"><div class="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10"><aside class="lg:col-span-4 xl:col-span-3"><div class="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-7 sticky top-24">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/docs"),
        class: "inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-blue-600 transition-colors mb-6"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:arrow-left-bold",
              class: "w-4 h-4"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(_ctx.$t("panel.docs.backToDocs"))}`);
          } else {
            return [
              createVNode(_component_UIcon, {
                name: "ph:arrow-left-bold",
                class: "w-4 h-4"
              }),
              createTextVNode(" " + toDisplayString(_ctx.$t("panel.docs.backToDocs")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="space-y-6"><!--[-->`);
      ssrRenderList(unref(DOC_GROUPS), (group) => {
        _push(`<div><div class="text-xs font-bold text-gray-400 uppercase tracking-wider px-2.5 mb-2 flex items-center gap-1.5">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: group.icon,
          class: "w-3.5 h-3.5 text-gray-400"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t(`panel.docs.groups.${group.key}.title`))}</div><nav class="space-y-1 text-sm"><!--[-->`);
        ssrRenderList(group.modules, (item) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: item.slug,
            to: unref(localePath)(`/docs/${item.slug}`),
            class: [
              "flex items-center gap-2.5 px-2.5 py-2 rounded-xl transition-colors",
              item.slug === unref(slug) ? "bg-blue-50 text-blue-700 font-bold" : "hover:bg-gray-50 text-gray-700"
            ]
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: item.icon,
                  class: ["w-4 h-4 shrink-0", item.slug === unref(slug) ? "text-blue-600" : "text-gray-400"]
                }, null, _parent2, _scopeId));
                _push2(`<span class="truncate"${_scopeId}>${ssrInterpolate(_ctx.$t(`panel.docs.modules.${item.slug}.title`))}</span>`);
              } else {
                return [
                  createVNode(_component_UIcon, {
                    name: item.icon,
                    class: ["w-4 h-4 shrink-0", item.slug === unref(slug) ? "text-blue-600" : "text-gray-400"]
                  }, null, 8, ["name", "class"]),
                  createVNode("span", { class: "truncate" }, toDisplayString(_ctx.$t(`panel.docs.modules.${item.slug}.title`)), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></nav></div>`);
      });
      _push(`<!--]--></div><div class="mt-7 pt-6 border-t border-gray-100"><div class="text-sm font-bold text-gray-900 mb-3">${ssrInterpolate(_ctx.$t("panel.docs.shortcuts"))}</div><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">`);
      _push(ssrRenderComponent(_component_UButton, {
        to: unref(localePath)("/licenses"),
        size: "md",
        class: "rounded-xl bg-white text-blue-600 border border-blue-600 hover:bg-blue-700 hover:text-white transition-all font-bold justify-center"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("panel.docs.licensesBtn"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("panel.docs.licensesBtn")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UButton, {
        onClick: openDemo,
        size: "md",
        class: "rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20 transition-all font-bold justify-center"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("panel.docs.demoBtn"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("panel.docs.demoBtn")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div></aside><div class="lg:col-span-8 xl:col-span-7 space-y-8 min-w-0">`);
      if (unref(moduleFound) && unref(currentModule)) {
        _push(`<!--[--><div class="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 sm:p-10"><div class="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600 mb-4">${ssrInterpolate(_ctx.$t(`panel.docs.groups.${unref(currentModule).group}.title`))}</div><div class="flex items-start gap-4"><div class="${ssrRenderClass([[unref(currentModule).iconBg, unref(currentModule).iconBorder], "w-14 h-14 rounded-2xl border flex items-center justify-center shrink-0"])}">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: unref(currentModule).icon,
          class: ["w-7 h-7", unref(currentModule).iconColor]
        }, null, _parent));
        _push(`</div><div><h1 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900">${ssrInterpolate(_ctx.$t(`panel.docs.modules.${unref(slug)}.title`))}</h1><p class="text-gray-600 leading-relaxed mt-2">${ssrInterpolate(_ctx.$t(`panel.docs.modules.${unref(slug)}.desc`))}</p></div></div><p class="text-gray-600 leading-relaxed mt-6 pt-6 border-t border-gray-100">${ssrInterpolate(_ctx.$t(`panel.docs.modules.${unref(slug)}.intro`))}</p>`);
        if (unref(sections).length) {
          _push(`<div class="xl:hidden mt-6 pt-5 border-t border-gray-100"><div class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2.5">${ssrInterpolate(_ctx.$t("panel.docs.onThisPage"))}</div><div class="flex flex-wrap gap-2"><!--[-->`);
          ssrRenderList(unref(sections), (section, index) => {
            _push(`<a${ssrRenderAttr("href", `#section-${index}`)} class="px-3 py-1.5 rounded-xl bg-gray-50 hover:bg-blue-50 text-xs font-semibold text-gray-700 hover:text-blue-700 border border-gray-100 transition-colors">${ssrInterpolate(index + 1)}. ${ssrInterpolate(section.title)}</a>`);
          });
          _push(`<!--]--></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><!--[-->`);
        ssrRenderList(unref(sections), (section, index) => {
          _push(`<div${ssrRenderAttr("id", `section-${index}`)} class="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 sm:p-10 scroll-mt-28"><div class="flex items-center gap-3 mb-4"><span class="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 text-xs font-extrabold flex items-center justify-center shrink-0">${ssrInterpolate(index + 1)}</span><h2 class="text-xl font-extrabold text-gray-900">${ssrInterpolate(section.title)}</h2></div><div class="space-y-3"><!--[-->`);
          ssrRenderList(section.paragraphs, (paragraph, pIndex) => {
            _push(`<p class="text-gray-600 leading-relaxed">${ssrInterpolate(paragraph)}</p>`);
          });
          _push(`<!--]--></div>`);
          if (section.items.length) {
            _push(`<ul class="mt-5 space-y-2.5 rounded-2xl bg-gray-50 border border-gray-100 p-5"><!--[-->`);
            ssrRenderList(section.items, (bullet, bIndex) => {
              _push(`<li class="flex items-start gap-2.5 text-sm text-gray-700 leading-relaxed">`);
              _push(ssrRenderComponent(_component_UIcon, {
                name: "ph:check-circle-duotone",
                class: "w-4 h-4 text-blue-600 shrink-0 mt-1"
              }, null, _parent));
              _push(`<span>${ssrInterpolate(bullet)}</span></li>`);
            });
            _push(`<!--]--></ul>`);
          } else {
            _push(`<!---->`);
          }
          if (section.snippet) {
            _push(`<div class="mt-5 bg-[#0D1117] rounded-xl border border-gray-800 shadow-lg overflow-hidden"><div class="bg-[#161B22] px-4 py-2.5 flex items-center justify-between border-b border-gray-800"><span class="text-xs text-gray-400 font-mono">${ssrInterpolate(section.snippet.lang)}</span><button type="button" class="text-xs text-gray-300 hover:text-white transition-colors flex items-center gap-1 px-2 py-1 rounded hover:bg-white/10">`);
            _push(ssrRenderComponent(_component_UIcon, {
              name: "ph:copy-duotone",
              class: "w-4 h-4"
            }, null, _parent));
            _push(` ${ssrInterpolate(unref(copiedIndex) === index ? _ctx.$t("panel.common.copied") : _ctx.$t("panel.common.copy"))}</button></div><pre class="p-5 font-mono text-xs sm:text-sm text-gray-200 overflow-x-auto leading-relaxed">${ssrInterpolate(section.snippet.code)}</pre></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        });
        _push(`<!--]--><div class="grid grid-cols-1 sm:grid-cols-2 gap-4">`);
        if (unref(prevModule)) {
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: unref(localePath)(`/docs/${unref(prevModule).slug}`),
            class: "group rounded-2xl border border-gray-100 bg-white p-5 hover:border-blue-200 hover:shadow-md transition-all"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<div class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1"${_scopeId}>${ssrInterpolate(_ctx.$t("panel.docs.prevModule"))}</div><div class="font-bold text-gray-900 group-hover:text-blue-600 transition-colors"${_scopeId}>${ssrInterpolate(_ctx.$t(`panel.docs.modules.${unref(prevModule).slug}.title`))}</div>`);
              } else {
                return [
                  createVNode("div", { class: "text-xs font-bold text-gray-400 uppercase tracking-wider mb-1" }, toDisplayString(_ctx.$t("panel.docs.prevModule")), 1),
                  createVNode("div", { class: "font-bold text-gray-900 group-hover:text-blue-600 transition-colors" }, toDisplayString(_ctx.$t(`panel.docs.modules.${unref(prevModule).slug}.title`)), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<div></div>`);
        }
        if (unref(nextModule)) {
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: unref(localePath)(`/docs/${unref(nextModule).slug}`),
            class: "group rounded-2xl border border-gray-100 bg-white p-5 sm:text-right hover:border-blue-200 hover:shadow-md transition-all"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<div class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1"${_scopeId}>${ssrInterpolate(_ctx.$t("panel.docs.nextModule"))}</div><div class="font-bold text-gray-900 group-hover:text-blue-600 transition-colors"${_scopeId}>${ssrInterpolate(_ctx.$t(`panel.docs.modules.${unref(nextModule).slug}.title`))}</div>`);
              } else {
                return [
                  createVNode("div", { class: "text-xs font-bold text-gray-400 uppercase tracking-wider mb-1" }, toDisplayString(_ctx.$t("panel.docs.nextModule")), 1),
                  createVNode("div", { class: "font-bold text-gray-900 group-hover:text-blue-600 transition-colors" }, toDisplayString(_ctx.$t(`panel.docs.modules.${unref(nextModule).slug}.title`)), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div><!--]-->`);
      } else {
        _push(`<div class="bg-white rounded-3xl border border-gray-100 shadow-sm p-16 text-center">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:magnifying-glass-duotone",
          class: "w-16 h-16 text-gray-300 mx-auto mb-4"
        }, null, _parent));
        _push(`<h1 class="text-xl font-bold text-gray-900 mb-2">${ssrInterpolate(_ctx.$t("panel.docs.notFoundTitle"))}</h1><p class="text-gray-500 mb-6">${ssrInterpolate(_ctx.$t("panel.docs.notFoundDesc"))}</p>`);
        _push(ssrRenderComponent(_component_UButton, {
          to: unref(localePath)("/docs"),
          variant: "soft"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("panel.docs.backToDocs"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("panel.docs.backToDocs")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      }
      _push(`</div>`);
      if (unref(moduleFound) && unref(sections).length) {
        _push(`<aside class="hidden xl:block xl:col-span-2"><div class="sticky top-24 bg-white rounded-3xl border border-gray-100 shadow-sm p-5"><div class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">${ssrInterpolate(_ctx.$t("panel.docs.onThisPage"))}</div><nav class="space-y-1.5 text-xs"><!--[-->`);
        ssrRenderList(unref(sections), (section, index) => {
          _push(`<a${ssrRenderAttr("href", `#section-${index}`)} class="block py-1.5 px-2.5 rounded-lg text-gray-600 hover:text-blue-600 hover:bg-blue-50/60 font-medium leading-snug transition-colors">${ssrInterpolate(index + 1)}. ${ssrInterpolate(section.title)}</a>`);
        });
        _push(`<!--]--></nav></div></aside>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/panel/pages/docs/[slug].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_slug_-CiNpKwaB.mjs.map
