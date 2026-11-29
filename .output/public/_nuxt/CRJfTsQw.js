import{Y as W,G as H,u as j,cc as q,c8 as z,j as V,a3 as K,d as Q}from"./CDiuLBq-.js";import{D as C,a as X}from"./s-H9hyNq.js";import{m as Y,c as l,ah as t,a7 as p,as as x,u as o,F as h,ay as _,ai as s,aG as I,au as P,ar as O,o as n,aE as v,a as G,x as J}from"./BalTViiK.js";import"./DGuwjjjZ.js";import"./C3zinu_D.js";import"./CfYFMnge.js";const Z={install:{0:{lang:"bash",code:`# Linux (amd64 / arm64) & macOS interactive installer
bash <(curl -fsSL https://gopanel.run)`},1:{lang:"powershell",code:`# Windows 10 1809+ (Build 17763+) 64-bit PowerShell
irm https://gopanel.run/install.ps1 | iex

# Custom port, install directory, or local archive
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
bash <(curl -fsSL https://gopanel.run)`}},clients:{0:{lang:"bash",code:`# Build native Wails v2 desktop bundle (macOS / Linux / Windows)
./build-desktop.sh
./build-desktop.sh -platform darwin/arm64

# Desktop server connection profiles & state
cat ~/.gopanel/desktop.json`},2:{lang:"text",code:`Web Console -> System / Mobile Devices -> Issue Pairing Code
  -> Scan QR or enter one-time code in GoPanel Mobile
  -> Device receives scoped MobileDeviceAuth credential (revocable anytime)`}},ai:{1:{lang:"text",code:`Project Repository (/srv/projects/my-saas)
  ├── main worktree (clean baseline)
  └── managed session worktree -> AI edits, git status/diff, quality checks
        └── Structured Delivery Job -> merge / resolve conflicts / push / revert`},2:{lang:"bash",code:`# Example project quality gate commands configured in Code Project Settings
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
       ├── Static Directory   (/opt/gopanel/www/...)
       ├── Reverse Proxy      (http://127.0.0.1:3000)
       ├── Container App      (versioned deploy + snapshot switch)
       └── Website Tunnel     (remote intranet loopback over WSS)`},2:{lang:"json",code:`{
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
cat /opt/gopanel/install_id`}}},ee={class:"min-h-screen bg-gray-50 selection:bg-blue-100"},te={class:"max-w-[1400px] mx-auto px-6 py-12 lg:py-16"},oe={class:"grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10"},se={class:"lg:col-span-4 xl:col-span-3"},ne={class:"bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-7 sticky top-24"},ae={class:"space-y-6"},le={class:"text-xs font-bold text-gray-400 uppercase tracking-wider px-2.5 mb-2 flex items-center gap-1.5"},re={class:"space-y-1 text-sm"},ie={class:"truncate"},de={class:"mt-7 pt-6 border-t border-gray-100"},ce={class:"text-sm font-bold text-gray-900 mb-3"},pe={class:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5"},ue={class:"lg:col-span-8 xl:col-span-7 space-y-8 min-w-0"},ge={class:"bg-white rounded-3xl border border-gray-100 shadow-sm p-8 sm:p-10"},me={class:"inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600 mb-4"},he={class:"flex items-start gap-4"},be={class:"text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900"},ye={class:"text-gray-600 leading-relaxed mt-2"},xe={class:"text-gray-600 leading-relaxed mt-6 pt-6 border-t border-gray-100"},_e={key:0,class:"xl:hidden mt-6 pt-5 border-t border-gray-100"},fe={class:"text-xs font-bold text-gray-400 uppercase tracking-wider mb-2.5"},ve={class:"flex flex-wrap gap-2"},we=["href"],ke=["id"],Se={class:"flex items-center gap-3 mb-4"},Ce={class:"w-7 h-7 rounded-lg bg-blue-50 text-blue-600 text-xs font-extrabold flex items-center justify-center shrink-0"},Pe={class:"text-xl font-extrabold text-gray-900"},Te={class:"space-y-3"},Ae={key:0,class:"mt-5 space-y-2.5 rounded-2xl bg-gray-50 border border-gray-100 p-5"},Ie={key:1,class:"mt-5 bg-[#0D1117] rounded-xl border border-gray-800 shadow-lg overflow-hidden"},Le={class:"bg-[#161B22] px-4 py-2.5 flex items-center justify-between border-b border-gray-800"},Re={class:"text-xs text-gray-400 font-mono"},$e=["onClick"],Ee={class:"p-5 font-mono text-xs sm:text-sm text-gray-200 overflow-x-auto leading-relaxed"},De={class:"grid grid-cols-1 sm:grid-cols-2 gap-4"},Oe={class:"text-xs font-bold text-gray-400 uppercase tracking-wider mb-1"},Ge={class:"font-bold text-gray-900 group-hover:text-blue-600 transition-colors"},Ne={key:1},Be={class:"text-xs font-bold text-gray-400 uppercase tracking-wider mb-1"},Me={class:"font-bold text-gray-900 group-hover:text-blue-600 transition-colors"},Fe={key:1,class:"bg-white rounded-3xl border border-gray-100 shadow-sm p-16 text-center"},Ue={class:"text-xl font-bold text-gray-900 mb-2"},We={class:"text-gray-500 mb-6"},He={key:0,class:"hidden xl:block xl:col-span-2"},je={class:"sticky top-24 bg-white rounded-3xl border border-gray-100 shadow-sm p-5"},qe={class:"text-xs font-bold text-gray-400 uppercase tracking-wider mb-3"},ze={class:"space-y-1.5 text-xs"},Ve=["href"],tt=Y({__name:"[slug]",setup(Ke){const N=W(),{localePath:g}=H(),{t:b,tm:B,rt:M}=j(),w=e=>{if(typeof e=="string")return e;if(e==null)return"";try{return String(M(e))}catch{return String(e)}},T=N.params.slug,c=Array.isArray(T)?String(T[T.length-1]||""):String(T||""),u=C.find(e=>e.slug===c),y=!!u,k=C.findIndex(e=>e.slug===c),L=k>0?C[k-1]:null,R=k>=0&&k<C.length-1?C[k+1]:null,S=G(()=>{if(!y||!u)return[];const e=B(`panel.docs.modules.${c}.sections`);if(!Array.isArray(e))return[];const m=Z[u.slug]||{};return e.map((i,d)=>{const f=w(i.code),r=w(i.codeLang)||"bash",a=f?{lang:r,code:f}:m[d]||null;return{title:w(i.title),paragraphs:Array.isArray(i.paragraphs)?i.paragraphs.map(w).filter(Boolean):[],items:Array.isArray(i.items)?i.items.map(w).filter(Boolean):[],snippet:a}})});q("panel-doc",G(()=>{if(!y||!u)return null;const e=g(`/docs/${c}`),m=b(`panel.docs.modules.${c}.title`),i=b(`panel.docs.modules.${c}.desc`);return[{"@type":"TechArticle","@id":`${e}#article`,headline:m,description:i,mainEntityOfPage:e},{"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"GoPanel",item:g("/")},{"@type":"ListItem",position:2,name:b("panel.docs.title"),item:g("/docs")},{"@type":"ListItem",position:3,name:m,item:e}]}]})),z({title:()=>y?`${b(`panel.docs.modules.${c}.title`)} - GoPanel`:b("panel.docs.notFoundTitle"),description:()=>b(y?`panel.docs.modules.${c}.desc`:"panel.docs.notFoundDesc"),robots:()=>y?"index,follow":"noindex,follow"});const $=J(null);let E=null;const F=async(e,m)=>{if(!(typeof window>"u")){try{await navigator.clipboard.writeText(e)}catch{const d=document.createElement("textarea");d.value=e,d.style.position="fixed",d.style.opacity="0",document.body.appendChild(d),d.focus(),d.select(),document.execCommand("copy"),document.body.removeChild(d)}$.value=m,E&&clearTimeout(E),E=setTimeout(()=>{$.value=null},1400)}},U=()=>{typeof window>"u"||window.open("https://demo.gopanel.run/","_blank")};return(e,m)=>{const i=V,d=K,f=Q;return n(),l("div",ee,[t("section",te,[t("div",oe,[t("aside",se,[t("div",ne,[p(d,{to:o(g)("/docs"),class:"inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-blue-600 transition-colors mb-6"},{default:x(()=>[p(i,{name:"ph:arrow-left-bold",class:"w-4 h-4"}),v(" "+s(e.$t("panel.docs.backToDocs")),1)]),_:1},8,["to"]),t("div",ae,[(n(!0),l(h,null,_(o(X),r=>(n(),l("div",{key:r.key},[t("div",le,[p(i,{name:r.icon,class:"w-3.5 h-3.5 text-gray-400"},null,8,["name"]),v(" "+s(e.$t(`panel.docs.groups.${r.key}.title`)),1)]),t("nav",re,[(n(!0),l(h,null,_(r.modules,a=>(n(),O(d,{key:a.slug,to:o(g)(`/docs/${a.slug}`),class:I(["flex items-center gap-2.5 px-2.5 py-2 rounded-xl transition-colors",a.slug===o(c)?"bg-blue-50 text-blue-700 font-bold":"hover:bg-gray-50 text-gray-700"])},{default:x(()=>[p(i,{name:a.icon,class:I(["w-4 h-4 shrink-0",a.slug===o(c)?"text-blue-600":"text-gray-400"])},null,8,["name","class"]),t("span",ie,s(e.$t(`panel.docs.modules.${a.slug}.title`)),1)]),_:2},1032,["to","class"]))),128))])]))),128))]),t("div",de,[t("div",ce,s(e.$t("panel.docs.shortcuts")),1),t("div",pe,[p(f,{to:o(g)("/licenses"),size:"md",class:"rounded-xl bg-white text-blue-600 border border-blue-600 hover:bg-blue-700 hover:text-white transition-all font-bold justify-center"},{default:x(()=>[v(s(e.$t("panel.docs.licensesBtn")),1)]),_:1},8,["to"]),p(f,{onClick:U,size:"md",class:"rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20 transition-all font-bold justify-center"},{default:x(()=>[v(s(e.$t("panel.docs.demoBtn")),1)]),_:1})])])])]),t("main",ue,[o(y)&&o(u)?(n(),l(h,{key:0},[t("div",ge,[t("div",me,s(e.$t(`panel.docs.groups.${o(u).group}.title`)),1),t("div",he,[t("div",{class:I(["w-14 h-14 rounded-2xl border flex items-center justify-center shrink-0",[o(u).iconBg,o(u).iconBorder]])},[p(i,{name:o(u).icon,class:I(["w-7 h-7",o(u).iconColor])},null,8,["name","class"])],2),t("div",null,[t("h1",be,s(e.$t(`panel.docs.modules.${o(c)}.title`)),1),t("p",ye,s(e.$t(`panel.docs.modules.${o(c)}.desc`)),1)])]),t("p",xe,s(e.$t(`panel.docs.modules.${o(c)}.intro`)),1),o(S).length?(n(),l("div",_e,[t("div",fe,s(e.$t("panel.docs.onThisPage")),1),t("div",ve,[(n(!0),l(h,null,_(o(S),(r,a)=>(n(),l("a",{key:a,href:`#section-${a}`,class:"px-3 py-1.5 rounded-xl bg-gray-50 hover:bg-blue-50 text-xs font-semibold text-gray-700 hover:text-blue-700 border border-gray-100 transition-colors"},s(a+1)+". "+s(r.title),9,we))),128))])])):P("",!0)]),(n(!0),l(h,null,_(o(S),(r,a)=>(n(),l("div",{id:`section-${a}`,key:a,class:"bg-white rounded-3xl border border-gray-100 shadow-sm p-8 sm:p-10 scroll-mt-28"},[t("div",Se,[t("span",Ce,s(a+1),1),t("h2",Pe,s(r.title),1)]),t("div",Te,[(n(!0),l(h,null,_(r.paragraphs,(A,D)=>(n(),l("p",{key:D,class:"text-gray-600 leading-relaxed"},s(A),1))),128))]),r.items.length?(n(),l("ul",Ae,[(n(!0),l(h,null,_(r.items,(A,D)=>(n(),l("li",{key:D,class:"flex items-start gap-2.5 text-sm text-gray-700 leading-relaxed"},[p(i,{name:"ph:check-circle-duotone",class:"w-4 h-4 text-blue-600 shrink-0 mt-1"}),t("span",null,s(A),1)]))),128))])):P("",!0),r.snippet?(n(),l("div",Ie,[t("div",Le,[t("span",Re,s(r.snippet.lang),1),t("button",{type:"button",class:"text-xs text-gray-300 hover:text-white transition-colors flex items-center gap-1 px-2 py-1 rounded hover:bg-white/10",onClick:A=>F(r.snippet.code,a)},[p(i,{name:"ph:copy-duotone",class:"w-4 h-4"}),v(" "+s(o($)===a?e.$t("panel.common.copied"):e.$t("panel.common.copy")),1)],8,$e)]),t("pre",Ee,s(r.snippet.code),1)])):P("",!0)],8,ke))),128)),t("div",De,[o(L)?(n(),O(d,{key:0,to:o(g)(`/docs/${o(L).slug}`),class:"group rounded-2xl border border-gray-100 bg-white p-5 hover:border-blue-200 hover:shadow-md transition-all"},{default:x(()=>[t("div",Oe,s(e.$t("panel.docs.prevModule")),1),t("div",Ge,s(e.$t(`panel.docs.modules.${o(L).slug}.title`)),1)]),_:1},8,["to"])):(n(),l("div",Ne)),o(R)?(n(),O(d,{key:2,to:o(g)(`/docs/${o(R).slug}`),class:"group rounded-2xl border border-gray-100 bg-white p-5 sm:text-right hover:border-blue-200 hover:shadow-md transition-all"},{default:x(()=>[t("div",Be,s(e.$t("panel.docs.nextModule")),1),t("div",Me,s(e.$t(`panel.docs.modules.${o(R).slug}.title`)),1)]),_:1},8,["to"])):P("",!0)])],64)):(n(),l("div",Fe,[p(i,{name:"ph:magnifying-glass-duotone",class:"w-16 h-16 text-gray-300 mx-auto mb-4"}),t("h1",Ue,s(e.$t("panel.docs.notFoundTitle")),1),t("p",We,s(e.$t("panel.docs.notFoundDesc")),1),p(f,{to:o(g)("/docs"),variant:"soft"},{default:x(()=>[v(s(e.$t("panel.docs.backToDocs")),1)]),_:1},8,["to"])]))]),o(y)&&o(S).length?(n(),l("aside",He,[t("div",je,[t("div",qe,s(e.$t("panel.docs.onThisPage")),1),t("nav",ze,[(n(!0),l(h,null,_(o(S),(r,a)=>(n(),l("a",{key:a,href:`#section-${a}`,class:"block py-1.5 px-2.5 rounded-lg text-gray-600 hover:text-blue-600 hover:bg-blue-50/60 font-medium leading-snug transition-colors"},s(a+1)+". "+s(r.title),9,Ve))),128))])])])):P("",!0)])])])}}});export{tt as default};
