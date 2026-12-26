var W=Object.defineProperty;var I=(T,S)=>W(T,"name",{value:S,configurable:!0});import{g as q,u as j,C as V,ao as z,aF as K,B as Q,H as X,_ as Y,c as J}from"./server.mjs";import{defineComponent as Z,computed as v,ref as _,watch as ee,mergeProps as te,unref as s,withCtx as $,createVNode as y,createTextVNode as D,toDisplayString as x,useSSRContext as oe}from"vue";import{ssrRenderAttrs as se,ssrRenderComponent as d,ssrInterpolate as a,ssrRenderList as h,ssrRenderClass as ae,ssrRenderAttr as O}from"vue/server-renderer";import{u as ne}from"./useLocaleRouter-W-nBsEFN.mjs";import{D as k,a as le}from"./docs-catalog-D09CTp_o.mjs";import{b as re}from"./useJsonLd-D-LZxLjb.mjs";import"../nitro/nitro.mjs";import"drizzle-orm";import"node:crypto";import"node:zlib";import"@adonisjs/hash";import"@adonisjs/hash/drivers/scrypt";import"zod";import"node:fs/promises";import"node:path";import"node:http2";import"node:fs";import"crypto";import"@nuxthub/blob";import"node:http";import"node:https";import"node:events";import"node:buffer";import"node:async_hooks";import"postgres";import"drizzle-orm/postgres-js";import"drizzle-orm/d1";import"node:module";import"drizzle-orm/pg-core";import"drizzle-orm/sqlite-core";import"drizzle-orm/mysql-core";import"maxmind";import"node:os";import"fs";import"path";import"node:url";import"@iconify/utils";import"consola";import"node:child_process";import"yaml";import"node:dns/promises";import"node:net";import"vue-router";import"perfect-debounce";import"@vue/shared";import"@iconify/vue";import"tailwindcss/colors";import"@vueuse/core";import"@vueuse/shared";import"tailwind-variants";import"@iconify/utils/lib/css/icon";import"../routes/renderer.mjs";import"vue-bundle-renderer/runtime";import"unhead/server";import"devalue";import"unhead/plugins";import"unhead/utils";import"./useProductPricing-B_kt_nao.mjs";import"./useCurrencyFormat-Gk700AhJ.mjs";const ie={install:{0:{lang:"bash",code:`# Linux (amd64 / arm64) & macOS interactive installer
bash <(curl -fsSL https://gopanel.run)`},1:{lang:"powershell",code:`# Windows 10 1809+ (Build 17763+) 64-bit PowerShell (HTTPS + SHA-256 verified)
irm https://gopanel.run/install.ps1 | iex

# Custom port, install directory, offline package, or telemetry opt-out
$env:GOPANEL_TELEMETRY = "off"
.\\install.ps1 -InstallDir "$env:USERPROFILE\\.gopanel" -Port 5470 -User admin`},2:{lang:"bash",code:`# Pre-fill defaults & install from a local offline package
CONFIG_INSTALL_DIR=/opt/gopanel \\
CONFIG_PORT=5470 \\
CONFIG_USER=admin \\
CONFIG_SAFE_ENTER=myentry88 \\
CONFIG_INSTALL_GPAGENT=true \\
LOCAL_PACKAGE=./gopanel-linux-amd64.tar.gz \\
bash ./install.sh`},3:{lang:"bash",code:`# Disable anonymous install/upgrade telemetry via environment variable
GOPANEL_TELEMETRY=off bash <(curl -fsSL https://gopanel.run)
# or: DO_NOT_TRACK=1 bash <(curl -fsSL https://gopanel.run)

# Persistent opt-out file (preserved across upgrades)
sudo touch /opt/gopanel/telemetry_disabled`}},cli:{0:{lang:"text",code:`gopanel   (non-root service user)  -> Web UI, Fiber API, Code, Flow, SQLite (<base_dir>/db/gopanel.db)
gpc       (/usr/local/bin/gpc)     -> Audited root helper over local Unix socket / GoPanelGPC service
gp-agent  (<base_dir>/gp-agent)    -> Embedded Caddy gateway (CAP_NET_BIND_SERVICE) & host daemon supervision`},1:{lang:"bash",code:`sudo gpc panel status              # Service state (add --json for machine output)
sudo gpc panel info                # Service name, Main PID, base_dir, conf.yaml & pidfile
sudo gpc panel user-info           # Login URL, safe entrance, listen port & admin account
sudo gpc panel start | stop | restart
sudo gpc panel uninstall           # Cleanly remove gopanel, gp-agent & gpc services`},2:{lang:"bash",code:`# Reset super-admin password interactively (hidden TTY input, never exposed in argv)
sudo gpc panel reset-password

# Reset a specific panel account by email
sudo gpc panel reset-password ops@example.com

# Show current safe entrance & port directly from conf.yaml
sudo /opt/gopanel/gopanel -s -c /opt/gopanel/conf.yaml`},3:{lang:"bash",code:`# Custom upgrade check & app catalog endpoints
export GOPANEL_UPGRADE_URL="https://hoxi.dev/api/releases/check"
export GOPANEL_APP_REPO_URL="https://gopanel.cn/api/panel/apps"

# Re-run installer on an existing host to trigger transactional in-place upgrade
bash <(curl -fsSL https://gopanel.run)`}},clients:{0:{lang:"bash",code:`# Inspect active Web Control Plane URL, Safe Entrance, and admin account
sudo gpc panel user-info

# Read listen port and Safe Entrance directly from conf.yaml
sudo /opt/gopanel/gopanel -s -c /opt/gopanel/conf.yaml`},2:{lang:"text",code:`Web Console -> System / Mobile Devices -> Issue Pairing Code
  -> Scan QR or enter one-time code in GoPanel Mobile
  -> Device receives scoped MobileDeviceAuth credential (revocable anytime)`}},ai:{1:{lang:"text",code:`Project Repository (/srv/projects/my-saas)
  \u251C\u2500\u2500 main worktree (clean baseline)
  \u2514\u2500\u2500 managed session worktree -> AI edits, git status/diff, quality checks
        \u2514\u2500\u2500 Structured Delivery Job -> merge / resolve conflicts / push / revert`},2:{lang:"bash",code:`# Example project quality gate commands configured in Code Project Settings
npm run lint && npm run test:unit && npm run build
go vet ./... && go test -race ./...`}},pipeline:{0:{lang:"yaml",code:`# Typical Pipeline stage flow with Runner preset detection
stages:
  - checkout_git_source
  - install_and_cache_deps
  - lint_and_unit_test
  - build_immutable_artifact   # container image or static archive
  - publish_versioned_release  # immutable Release ID for Flow / rollback`},2:{lang:"text",code:`SUPER / ADMIN : create, update, delete pipelines, detect runner presets, publish Releases
SUB_ADMIN     : list pipelines, trigger/stop runs, inspect build records & live logs`}},flow:{0:{lang:"text",code:`Code Verified Commit / Git Source
  -> Pipeline Build & Immutable Release Artifact
  -> Preview Environment Auto-Deploy & Smoke Check
  -> Production Approval Gate (Web or Mobile)
  -> Transactional Cutover (Container Image / Static Archive + Pre-Backup)
  -> Runtime Health Watch & One-Click Rollback`}},website:{0:{lang:"text",code:`Public Traffic (80 / 443)
  -> gp-agent Embedded Caddy (transactional config reload & auto TLS)
       \u251C\u2500\u2500 Static Directory   (/opt/gopanel/www/...)
       \u251C\u2500\u2500 Reverse Proxy      (http://127.0.0.1:3000)
       \u251C\u2500\u2500 Container App      (versioned deploy + snapshot switch)
       \u2514\u2500\u2500 Website Tunnel     (remote intranet loopback over WSS)`},2:{lang:"json",code:`{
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
}`},3:{lang:"http",code:`# Local / Container Inbox: write <eventId>.tmp -> fsync -> atomic rename to <eventId>.ready
# Cross-Host Remote Hook (<= 32 KB body, +/- 5 min clock window, <= 60 req/min):
POST /api/website-diagnostics/17/events
X-GoPanel-Timestamp: 1795939200
X-GoPanel-Nonce: 9f82c1a4b7d6e30511a2
X-GoPanel-Signature: <hex(hmac_sha256(secret, "timestamp\\nnonce\\nPOST\\nrequestPath\\nsha256(body)"))>`}},certificate:{1:{lang:"text",code:`HTTP-01 : Public port 80 reachable -> Caddy serves ACME HTTP challenge automatically
DNS-01  : Cloud DNS API (Alibaba Cloud / Tencent Cloud / Cloudflare / Huawei Cloud / AWS)
          -> Supports wildcard (*.example.com) & intranet-only servers without port 80`},2:{lang:"text",code:"ACME Issue / Daily Auto-Renewal -> Update Local Caddy TLS -> Execute CDN Push Rules -> Stream Logs"}},container:{0:{lang:"bash",code:`# Rootless Podman user socket path managed by GoPanel on Linux
unix:///run/user/<uid>/podman/podman.sock

# Verify linger & user-level Podman socket status
loginctl show-user gopanel -p Linger
sudo -u gopanel XDG_RUNTIME_DIR=/run/user/$(id -u gopanel) systemctl --user status podman.socket`},1:{lang:"text",code:`Built-in One-Click Runtime Repairs:
- podman.socket & systemd user linger
- /etc/subuid & /etc/subgid namespace mappings (100000-165535)
- unqualified-search-registries = ["docker.io"] short-name resolution
- OCI runtime compatibility pin (crun >= 1.14 or runc drop-in)
- podman-compose / Docker Compose & port conflict checks`}},database:{1:{lang:"sql",code:`-- Run inside GoPanel SQL Console: inspect slow queries or table metadata
SELECT pid, usename, state, query_start, query
FROM pg_stat_activity
WHERE state <> 'idle'
ORDER BY query_start ASC;`},3:{lang:"redis",code:`# Built-in Redis Workbench Command Console examples
INFO memory
SCAN 0 MATCH session:* COUNT 100
TTL session:user:42`}},tunnel:{1:{lang:"text",code:`Intranet Service (127.0.0.1:8080, zero inbound ports)
  -> Intranet GoPanel Tunnel Client (outbound WSS, 10-min one-time pairing code)
  -> Public GoPanel (HTTPS + Caddy TLS + Domain Routing)
  -> Visitors access https://app.example.com (HTTP / HTTPS / SSE / WebSocket)`},3:{lang:"http",code:`# Hoxi Desktop registers publicId = "hoxi-gateway" on the tunnel client
# Mobile reaches Hoxi Desktop through the authenticated public GoPanel relay:
GET /api/tunnel/hoxi-nodes/:nodeId/proxy/*`}},node:{1:{lang:"text",code:`Mode 1: Read-Only Summary Token  -> GET /api/node/summary (metrics & health only, no control)
Mode 2: Remote Controlled Proxy  -> /api/node-proxy/:id/* & /api/node-proxy-ws/:id/*
                                    (admin JWT + one-time stream ticket for WS terminal & logs)`}},security:{1:{lang:"text",code:`Signals (Web / Auth / SSH / Host) -> Structured Security Event -> AI Risk Triage
  -> Proposed Remediation Action -> Human Approval (Web / Mobile) -> Audited Execution`},2:{lang:"bash",code:`# Firewalld baseline ports automatically allowed on Linux (including rootless Polkit rule)
firewall-cmd --zone=public --list-services   # ssh http https
firewall-cmd --zone=public --list-ports      # 5470/tcp`}},backup:{0:{lang:"text",code:`Supported Backup Storage Accounts:
Local Disk | Amazon S3 | Alibaba Cloud OSS | Tencent COS | Qiniu KODO | MinIO | SFTP | WebDAV | OneDrive`},1:{lang:"bash",code:`# Option A: Peer-to-peer online migration from Panel UI (Preflight -> Chunked Push -> Apply)
# Option B: Offline archive restore on the target server via CLI
sudo /opt/gopanel/gopanel --migrate-restore /root/gopanel-migration-20261129.tar.gz -c /opt/gopanel/conf.yaml
sudo gpc panel restart`},3:{lang:"bash",code:`# Copy your server's anonymous install_id to bind external offline monitoring at gopanel.cn / gopanel.dev
cat /opt/gopanel/install_id`}}},G=Z({__name:"[slug]",__ssrInlineRender:!0,setup(T){const S=q(),{localePath:c}=ne(),{t:f,tm:F,rt:H}=j(),w=I(t=>{if(typeof t=="string")return t;if(t==null)return"";try{return String(H(t))}catch{return String(t)}},"resolveString"),r=v(()=>{const t=S.params.slug;return Array.isArray(t)?String(t.filter(Boolean).at(-1)||""):String(t||"")}),u=v(()=>k.find(t=>t.slug===r.value)||null),g=v(()=>!!u.value);if(!g.value){const t=V();t&&z(t,404)}const P=v(()=>k.findIndex(t=>t.slug===r.value)),R=v(()=>P.value>0?k[P.value-1]:null),A=v(()=>P.value>=0&&P.value<k.length-1?k[P.value+1]:null),C=v(()=>{if(!g.value||!u.value)return[];const t=F(`panel.docs.modules.${r.value}.sections`);if(!Array.isArray(t))return[];const e=ie[u.value.slug]||{};return t.map((n,E)=>{const b=w(n.code),p=w(n.codeLang)||"bash",L=b?{lang:p,code:b}:e[E]||null;return{title:w(n.title),paragraphs:Array.isArray(n.paragraphs)?n.paragraphs.map(w).filter(Boolean):[],items:Array.isArray(n.items)?n.items.map(w).filter(Boolean):[],snippet:L}})});re("panel-doc",v(()=>{if(!g.value||!u.value)return null;const t=c(`/docs/${r.value}`),e=f(`panel.docs.modules.${r.value}.title`),n=f(`panel.docs.modules.${r.value}.desc`);return[{"@type":"TechArticle","@id":`${t}#article`,headline:e,description:n,mainEntityOfPage:t},{"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"GoPanel",item:c("/")},{"@type":"ListItem",position:2,name:f("panel.docs.title"),item:c("/docs")},{"@type":"ListItem",position:3,name:e,item:t}]}]})),K({title:I(()=>g.value?`${f(`panel.docs.modules.${r.value}.title`)} - GoPanel`:f("panel.docs.notFoundTitle"),"title"),description:I(()=>g.value?f(`panel.docs.modules.${r.value}.desc`):f("panel.docs.notFoundDesc"),"description")}),Q(()=>g.value?{}:{meta:[{name:"robots",content:"noindex,follow"}]});const N=_(null);return ee(r,()=>{N.value=null}),(t,e,n,E)=>{const b=X,p=Y,L=J;e(`<div${se(te({class:"min-h-screen bg-slate-50/50 selection:bg-blue-100 selection:text-blue-900"},E))}><section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10"><div class="grid grid-cols-1 lg:grid-cols-12 gap-7"><aside class="lg:col-span-4 xl:col-span-3"><div class="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 sticky top-20">`),e(d(b,{to:s(c)("/docs"),class:"inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-blue-600 transition-colors mb-6"},{default:$((l,o,m,i)=>{if(o)o(d(p,{name:"ph:arrow-left-bold",class:"w-4 h-4"},null,m,i)),o(` ${a(t.$t("panel.docs.backToDocs"))}`);else return[y(p,{name:"ph:arrow-left-bold",class:"w-4 h-4"}),D(" "+x(t.$t("panel.docs.backToDocs")),1)]}),_:1},n)),e('<div class="space-y-6"><!--[-->'),h(s(le),l=>{e('<div><div class="text-xs font-bold text-gray-400 uppercase tracking-wider px-2.5 mb-2 flex items-center gap-1.5">'),e(d(p,{name:l.icon,class:"w-3.5 h-3.5 text-gray-400"},null,n)),e(` ${a(t.$t(`panel.docs.groups.${l.key}.title`))}</div><nav class="space-y-1 text-sm"><!--[-->`),h(l.modules,o=>{e(d(b,{key:o.slug,to:s(c)(`/docs/${o.slug}`),class:["flex items-center gap-2.5 px-2.5 py-2 rounded-xl transition-colors",o.slug===s(r)?"bg-blue-50 text-blue-700 font-bold":"hover:bg-gray-50 text-gray-700"]},{default:$((m,i,U,M)=>{if(i)i(d(p,{name:o.icon,class:["w-4 h-4 shrink-0",o.slug===s(r)?"text-blue-600":"text-gray-400"]},null,U,M)),i(`<span class="truncate"${M}>${a(t.$t(`panel.docs.modules.${o.slug}.title`))}</span>`);else return[y(p,{name:o.icon,class:["w-4 h-4 shrink-0",o.slug===s(r)?"text-blue-600":"text-gray-400"]},null,8,["name","class"]),y("span",{class:"truncate"},x(t.$t(`panel.docs.modules.${o.slug}.title`)),1)]}),_:2},n))}),e("<!--]--></nav></div>")}),e(`<!--]--></div><div class="mt-6 pt-5 border-t border-slate-100"><div class="text-sm font-semibold text-slate-900 mb-3">${a(t.$t("panel.docs.shortcuts"))}</div><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">`),e(d(b,{to:s(c)("/licenses"),class:"inline-flex items-center justify-center h-9 px-4 rounded-lg bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 hover:text-slate-900 transition-colors text-sm font-medium"},{default:$((l,o,m,i)=>{if(o)o(`${a(t.$t("panel.docs.licensesBtn"))}`);else return[D(x(t.$t("panel.docs.licensesBtn")),1)]}),_:1},n)),e(`<a href="https://demo.gopanel.run/" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center h-9 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 text-white transition-colors text-sm font-medium">${a(t.$t("panel.docs.demoBtn"))}</a></div></div></div></aside><div class="lg:col-span-8 xl:col-span-7 space-y-6 min-w-0">`),s(g)&&s(u)?(e(`<!--[--><div class="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8"><div class="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 mb-4">${a(t.$t(`panel.docs.groups.${s(u).group}.title`))}</div><div class="flex items-start gap-3.5"><div class="${ae([[s(u).iconBg,s(u).iconBorder],"w-10 h-10 rounded-xl border flex items-center justify-center shrink-0"])}">`),e(d(p,{name:s(u).icon,class:["w-5 h-5",s(u).iconColor]},null,n)),e(`</div><div><h1 class="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">${a(t.$t(`panel.docs.modules.${s(r)}.title`))}</h1><p class="text-sm sm:text-base text-slate-600 leading-relaxed mt-1.5">${a(t.$t(`panel.docs.modules.${s(r)}.desc`))}</p></div></div><p class="text-sm sm:text-base text-slate-600 leading-relaxed mt-5 pt-5 border-t border-slate-100">${a(t.$t(`panel.docs.modules.${s(r)}.intro`))}</p>`),s(C).length?(e(`<div class="xl:hidden mt-6 pt-5 border-t border-gray-100"><div class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2.5">${a(t.$t("panel.docs.onThisPage"))}</div><div class="flex flex-wrap gap-2"><!--[-->`),h(s(C),(l,o)=>{e(`<a${O("href",`#section-${o}`)} class="px-3 py-1.5 rounded-xl bg-gray-50 hover:bg-blue-50 text-xs font-semibold text-gray-700 hover:text-blue-700 border border-gray-100 transition-colors">${a(o+1)}. ${a(l.title)}</a>`)}),e("<!--]--></div></div>")):e("<!---->"),e("</div><!--[-->"),h(s(C),(l,o)=>{e(`<div${O("id",`section-${o}`)} class="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 scroll-mt-20"><div class="flex items-center gap-3 mb-4"><span class="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 text-xs font-extrabold flex items-center justify-center shrink-0">${a(o+1)}</span><h2 class="text-xl font-extrabold text-gray-900">${a(l.title)}</h2></div><div class="space-y-3"><!--[-->`),h(l.paragraphs,(m,i)=>{e(`<p class="text-gray-600 leading-relaxed">${a(m)}</p>`)}),e("<!--]--></div>"),l.items.length?(e('<ul class="mt-5 space-y-2.5 rounded-2xl bg-gray-50 border border-gray-100 p-5"><!--[-->'),h(l.items,(m,i)=>{e('<li class="flex items-start gap-2.5 text-sm text-gray-700 leading-relaxed">'),e(d(p,{name:"ph:check-circle-duotone",class:"w-4 h-4 text-blue-600 shrink-0 mt-1"},null,n)),e(`<span>${a(m)}</span></li>`)}),e("<!--]--></ul>")):e("<!---->"),l.snippet?(e(`<div class="mt-5 bg-[#0D1117] rounded-xl border border-gray-800 shadow-lg overflow-hidden"><div class="bg-[#161B22] px-4 py-2.5 flex items-center justify-between border-b border-gray-800"><span class="text-xs text-gray-400 font-mono">${a(l.snippet.lang)}</span><button type="button" class="text-xs text-gray-300 hover:text-white transition-colors flex items-center gap-1 px-2 py-1 rounded hover:bg-white/10">`),e(d(p,{name:"ph:copy-duotone",class:"w-4 h-4"},null,n)),e(` ${a(s(N)===o?t.$t("panel.common.copied"):t.$t("panel.common.copy"))}</button></div><pre class="p-5 font-mono text-xs sm:text-sm text-gray-200 overflow-x-auto leading-relaxed">${a(l.snippet.code)}</pre></div>`)):e("<!---->"),e("</div>")}),e('<!--]--><div class="grid grid-cols-1 sm:grid-cols-2 gap-4">'),s(R)?e(d(b,{to:s(c)(`/docs/${s(R).slug}`),class:"group rounded-2xl border border-gray-100 bg-white p-5 hover:border-blue-200 hover:shadow-md transition-all"},{default:$((l,o,m,i)=>{if(o)o(`<div class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1"${i}>${a(t.$t("panel.docs.prevModule"))}</div><div class="font-bold text-gray-900 group-hover:text-blue-600 transition-colors"${i}>${a(t.$t(`panel.docs.modules.${s(R).slug}.title`))}</div>`);else return[y("div",{class:"text-xs font-bold text-gray-400 uppercase tracking-wider mb-1"},x(t.$t("panel.docs.prevModule")),1),y("div",{class:"font-bold text-gray-900 group-hover:text-blue-600 transition-colors"},x(t.$t(`panel.docs.modules.${s(R).slug}.title`)),1)]}),_:1},n)):e("<div></div>"),s(A)?e(d(b,{to:s(c)(`/docs/${s(A).slug}`),class:"group rounded-2xl border border-gray-100 bg-white p-5 sm:text-right hover:border-blue-200 hover:shadow-md transition-all"},{default:$((l,o,m,i)=>{if(o)o(`<div class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1"${i}>${a(t.$t("panel.docs.nextModule"))}</div><div class="font-bold text-gray-900 group-hover:text-blue-600 transition-colors"${i}>${a(t.$t(`panel.docs.modules.${s(A).slug}.title`))}</div>`);else return[y("div",{class:"text-xs font-bold text-gray-400 uppercase tracking-wider mb-1"},x(t.$t("panel.docs.nextModule")),1),y("div",{class:"font-bold text-gray-900 group-hover:text-blue-600 transition-colors"},x(t.$t(`panel.docs.modules.${s(A).slug}.title`)),1)]}),_:1},n)):e("<!---->"),e("</div><!--]-->")):(e('<div class="bg-white rounded-2xl border border-slate-200/80 p-12 text-center">'),e(d(p,{name:"ph:magnifying-glass-duotone",class:"w-12 h-12 text-slate-300 mx-auto mb-3.5"},null,n)),e(`<h1 class="text-xl font-bold text-gray-900 mb-2">${a(t.$t("panel.docs.notFoundTitle"))}</h1><p class="text-gray-500 mb-6">${a(t.$t("panel.docs.notFoundDesc"))}</p>`),e(d(L,{to:s(c)("/docs"),variant:"soft"},{default:$((l,o,m,i)=>{if(o)o(`${a(t.$t("panel.docs.backToDocs"))}`);else return[D(x(t.$t("panel.docs.backToDocs")),1)]}),_:1},n)),e("</div>")),e("</div>"),s(g)&&s(C).length?(e(`<aside class="hidden xl:block xl:col-span-2"><div class="sticky top-20 bg-white rounded-2xl border border-slate-200/80 p-4"><div class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">${a(t.$t("panel.docs.onThisPage"))}</div><nav class="space-y-1.5 text-xs"><!--[-->`),h(s(C),(l,o)=>{e(`<a${O("href",`#section-${o}`)} class="block py-1.5 px-2.5 rounded-lg text-gray-600 hover:text-blue-600 hover:bg-blue-50/60 font-medium leading-snug transition-colors">${a(o+1)}. ${a(l.title)}</a>`)}),e("<!--]--></nav></div></aside>")):e("<!---->"),e("</div></section></div>")}}}),B=G.setup;G.setup=(T,S)=>{const c=oe();return(c.modules||(c.modules=new Set)).add("themes/panel/pages/docs/[slug].vue"),B?B(T,S):void 0};export{G as default};
//# sourceMappingURL=_slug_-CrN9d0yz.mjs.map
