import{Y as U,G as H,u as W,cB as j,cx as q,a0 as z,i as V,a3 as Y,d as K}from"./BqGIQI7H.js";import{D as Q,a as C}from"./5LAR6v8l.js";import{m as X,w as J,c as l,a9 as t,a7 as u,au as _,u as o,F as h,ac as f,aa as s,aG as I,ab as T,at as O,o as a,aE as w,a as b,x as Z}from"./CTTch6IO.js";import"./nr3ZW0GE.js";import"./DpSqjn9J.js";import"./CfYFMnge.js";const ee={install:{0:{lang:"bash",code:`# Linux (amd64 / arm64) & macOS interactive installer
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
cat /opt/gopanel/install_id`}}},te={class:"min-h-screen bg-gray-50 selection:bg-blue-100"},oe={class:"max-w-[1400px] mx-auto px-6 py-12 lg:py-16"},se={class:"grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10"},ae={class:"lg:col-span-4 xl:col-span-3"},ne={class:"bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-7 sticky top-24"},le={class:"space-y-6"},re={class:"text-xs font-bold text-gray-400 uppercase tracking-wider px-2.5 mb-2 flex items-center gap-1.5"},ie={class:"space-y-1 text-sm"},de={class:"truncate"},ce={class:"mt-7 pt-6 border-t border-gray-100"},ue={class:"text-sm font-bold text-gray-900 mb-3"},pe={class:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5"},ge={class:"lg:col-span-8 xl:col-span-7 space-y-8 min-w-0"},me={class:"bg-white rounded-3xl border border-gray-100 shadow-sm p-8 sm:p-10"},he={class:"inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600 mb-4"},be={class:"flex items-start gap-4"},ye={class:"text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900"},xe={class:"text-gray-600 leading-relaxed mt-2"},_e={class:"text-gray-600 leading-relaxed mt-6 pt-6 border-t border-gray-100"},fe={key:0,class:"xl:hidden mt-6 pt-5 border-t border-gray-100"},ve={class:"text-xs font-bold text-gray-400 uppercase tracking-wider mb-2.5"},we={class:"flex flex-wrap gap-2"},ke=["href"],Se=["id"],Pe={class:"flex items-center gap-3 mb-4"},Ce={class:"w-7 h-7 rounded-lg bg-blue-50 text-blue-600 text-xs font-extrabold flex items-center justify-center shrink-0"},Te={class:"text-xl font-extrabold text-gray-900"},Ae={class:"space-y-3"},Ee={key:0,class:"mt-5 space-y-2.5 rounded-2xl bg-gray-50 border border-gray-100 p-5"},Ie={key:1,class:"mt-5 bg-[#0D1117] rounded-xl border border-gray-800 shadow-lg overflow-hidden"},Re={class:"bg-[#161B22] px-4 py-2.5 flex items-center justify-between border-b border-gray-800"},Le={class:"text-xs text-gray-400 font-mono"},$e=["onClick"],De={class:"p-5 font-mono text-xs sm:text-sm text-gray-200 overflow-x-auto leading-relaxed"},Oe={class:"grid grid-cols-1 sm:grid-cols-2 gap-4"},Ge={class:"text-xs font-bold text-gray-400 uppercase tracking-wider mb-1"},Ne={class:"font-bold text-gray-900 group-hover:text-blue-600 transition-colors"},Be={key:1},Me={class:"text-xs font-bold text-gray-400 uppercase tracking-wider mb-1"},Fe={class:"font-bold text-gray-900 group-hover:text-blue-600 transition-colors"},Ue={key:1,class:"bg-white rounded-3xl border border-gray-100 shadow-sm p-16 text-center"},He={class:"text-xl font-bold text-gray-900 mb-2"},We={class:"text-gray-500 mb-6"},je={key:0,class:"hidden xl:block xl:col-span-2"},qe={class:"sticky top-24 bg-white rounded-3xl border border-gray-100 shadow-sm p-5"},ze={class:"text-xs font-bold text-gray-400 uppercase tracking-wider mb-3"},Ve={class:"space-y-1.5 text-xs"},Ye=["href"],ot=X({__name:"[slug]",setup(Ke){const G=U(),{localePath:g}=H(),{t:y,tm:N,rt:B}=W(),k=e=>{if(typeof e=="string")return e;if(e==null)return"";try{return String(B(e))}catch{return String(e)}},d=b(()=>{const e=G.params.slug;return Array.isArray(e)?String(e.filter(Boolean).at(-1)||""):String(e||"")}),p=b(()=>C.find(e=>e.slug===d.value)||null),x=b(()=>!!p.value),S=b(()=>C.findIndex(e=>e.slug===d.value)),R=b(()=>S.value>0?C[S.value-1]:null),L=b(()=>S.value>=0&&S.value<C.length-1?C[S.value+1]:null),P=b(()=>{if(!x.value||!p.value)return[];const e=N(`panel.docs.modules.${d.value}.sections`);if(!Array.isArray(e))return[];const m=ee[p.value.slug]||{};return e.map((i,c)=>{const v=k(i.code),r=k(i.codeLang)||"bash",n=v?{lang:r,code:v}:m[c]||null;return{title:k(i.title),paragraphs:Array.isArray(i.paragraphs)?i.paragraphs.map(k).filter(Boolean):[],items:Array.isArray(i.items)?i.items.map(k).filter(Boolean):[],snippet:n}})});j("panel-doc",b(()=>{if(!x.value||!p.value)return null;const e=g(`/docs/${d.value}`),m=y(`panel.docs.modules.${d.value}.title`),i=y(`panel.docs.modules.${d.value}.desc`);return[{"@type":"TechArticle","@id":`${e}#article`,headline:m,description:i,mainEntityOfPage:e},{"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"GoPanel",item:g("/")},{"@type":"ListItem",position:2,name:y("panel.docs.title"),item:g("/docs")},{"@type":"ListItem",position:3,name:m,item:e}]}]})),q({title:()=>x.value?`${y(`panel.docs.modules.${d.value}.title`)} - GoPanel`:y("panel.docs.notFoundTitle"),description:()=>x.value?y(`panel.docs.modules.${d.value}.desc`):y("panel.docs.notFoundDesc")}),z(()=>x.value?{}:{meta:[{name:"robots",content:"noindex,follow"}]});const A=Z(null);let $=null;J(d,()=>{A.value=null});const M=async(e,m)=>{if(!(typeof window>"u")){try{await navigator.clipboard.writeText(e)}catch{const c=document.createElement("textarea");c.value=e,c.style.position="fixed",c.style.opacity="0",document.body.appendChild(c),c.focus(),c.select(),document.execCommand("copy"),document.body.removeChild(c)}A.value=m,$&&clearTimeout($),$=setTimeout(()=>{A.value=null},1400)}},F=()=>{typeof window>"u"||window.open("https://demo.gopanel.run/","_blank","noopener,noreferrer")};return(e,m)=>{const i=V,c=Y,v=K;return a(),l("div",te,[t("section",oe,[t("div",se,[t("aside",ae,[t("div",ne,[u(c,{to:o(g)("/docs"),class:"inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-blue-600 transition-colors mb-6"},{default:_(()=>[u(i,{name:"ph:arrow-left-bold",class:"w-4 h-4"}),w(" "+s(e.$t("panel.docs.backToDocs")),1)]),_:1},8,["to"]),t("div",le,[(a(!0),l(h,null,f(o(Q),r=>(a(),l("div",{key:r.key},[t("div",re,[u(i,{name:r.icon,class:"w-3.5 h-3.5 text-gray-400"},null,8,["name"]),w(" "+s(e.$t(`panel.docs.groups.${r.key}.title`)),1)]),t("nav",ie,[(a(!0),l(h,null,f(r.modules,n=>(a(),O(c,{key:n.slug,to:o(g)(`/docs/${n.slug}`),class:I(["flex items-center gap-2.5 px-2.5 py-2 rounded-xl transition-colors",n.slug===o(d)?"bg-blue-50 text-blue-700 font-bold":"hover:bg-gray-50 text-gray-700"])},{default:_(()=>[u(i,{name:n.icon,class:I(["w-4 h-4 shrink-0",n.slug===o(d)?"text-blue-600":"text-gray-400"])},null,8,["name","class"]),t("span",de,s(e.$t(`panel.docs.modules.${n.slug}.title`)),1)]),_:2},1032,["to","class"]))),128))])]))),128))]),t("div",ce,[t("div",ue,s(e.$t("panel.docs.shortcuts")),1),t("div",pe,[u(v,{to:o(g)("/licenses"),size:"md",class:"rounded-xl bg-white text-blue-600 border border-blue-600 hover:bg-blue-700 hover:text-white transition-all font-bold justify-center"},{default:_(()=>[w(s(e.$t("panel.docs.licensesBtn")),1)]),_:1},8,["to"]),u(v,{onClick:F,size:"md",class:"rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20 transition-all font-bold justify-center"},{default:_(()=>[w(s(e.$t("panel.docs.demoBtn")),1)]),_:1})])])])]),t("div",ge,[o(x)&&o(p)?(a(),l(h,{key:0},[t("div",me,[t("div",he,s(e.$t(`panel.docs.groups.${o(p).group}.title`)),1),t("div",be,[t("div",{class:I(["w-14 h-14 rounded-2xl border flex items-center justify-center shrink-0",[o(p).iconBg,o(p).iconBorder]])},[u(i,{name:o(p).icon,class:I(["w-7 h-7",o(p).iconColor])},null,8,["name","class"])],2),t("div",null,[t("h1",ye,s(e.$t(`panel.docs.modules.${o(d)}.title`)),1),t("p",xe,s(e.$t(`panel.docs.modules.${o(d)}.desc`)),1)])]),t("p",_e,s(e.$t(`panel.docs.modules.${o(d)}.intro`)),1),o(P).length?(a(),l("div",fe,[t("div",ve,s(e.$t("panel.docs.onThisPage")),1),t("div",we,[(a(!0),l(h,null,f(o(P),(r,n)=>(a(),l("a",{key:n,href:`#section-${n}`,class:"px-3 py-1.5 rounded-xl bg-gray-50 hover:bg-blue-50 text-xs font-semibold text-gray-700 hover:text-blue-700 border border-gray-100 transition-colors"},s(n+1)+". "+s(r.title),9,ke))),128))])])):T("",!0)]),(a(!0),l(h,null,f(o(P),(r,n)=>(a(),l("div",{id:`section-${n}`,key:n,class:"bg-white rounded-3xl border border-gray-100 shadow-sm p-8 sm:p-10 scroll-mt-28"},[t("div",Pe,[t("span",Ce,s(n+1),1),t("h2",Te,s(r.title),1)]),t("div",Ae,[(a(!0),l(h,null,f(r.paragraphs,(E,D)=>(a(),l("p",{key:D,class:"text-gray-600 leading-relaxed"},s(E),1))),128))]),r.items.length?(a(),l("ul",Ee,[(a(!0),l(h,null,f(r.items,(E,D)=>(a(),l("li",{key:D,class:"flex items-start gap-2.5 text-sm text-gray-700 leading-relaxed"},[u(i,{name:"ph:check-circle-duotone",class:"w-4 h-4 text-blue-600 shrink-0 mt-1"}),t("span",null,s(E),1)]))),128))])):T("",!0),r.snippet?(a(),l("div",Ie,[t("div",Re,[t("span",Le,s(r.snippet.lang),1),t("button",{type:"button",class:"text-xs text-gray-300 hover:text-white transition-colors flex items-center gap-1 px-2 py-1 rounded hover:bg-white/10",onClick:E=>M(r.snippet.code,n)},[u(i,{name:"ph:copy-duotone",class:"w-4 h-4"}),w(" "+s(o(A)===n?e.$t("panel.common.copied"):e.$t("panel.common.copy")),1)],8,$e)]),t("pre",De,s(r.snippet.code),1)])):T("",!0)],8,Se))),128)),t("div",Oe,[o(R)?(a(),O(c,{key:0,to:o(g)(`/docs/${o(R).slug}`),class:"group rounded-2xl border border-gray-100 bg-white p-5 hover:border-blue-200 hover:shadow-md transition-all"},{default:_(()=>[t("div",Ge,s(e.$t("panel.docs.prevModule")),1),t("div",Ne,s(e.$t(`panel.docs.modules.${o(R).slug}.title`)),1)]),_:1},8,["to"])):(a(),l("div",Be)),o(L)?(a(),O(c,{key:2,to:o(g)(`/docs/${o(L).slug}`),class:"group rounded-2xl border border-gray-100 bg-white p-5 sm:text-right hover:border-blue-200 hover:shadow-md transition-all"},{default:_(()=>[t("div",Me,s(e.$t("panel.docs.nextModule")),1),t("div",Fe,s(e.$t(`panel.docs.modules.${o(L).slug}.title`)),1)]),_:1},8,["to"])):T("",!0)])],64)):(a(),l("div",Ue,[u(i,{name:"ph:magnifying-glass-duotone",class:"w-16 h-16 text-gray-300 mx-auto mb-4"}),t("h1",He,s(e.$t("panel.docs.notFoundTitle")),1),t("p",We,s(e.$t("panel.docs.notFoundDesc")),1),u(v,{to:o(g)("/docs"),variant:"soft"},{default:_(()=>[w(s(e.$t("panel.docs.backToDocs")),1)]),_:1},8,["to"])]))]),o(x)&&o(P).length?(a(),l("aside",je,[t("div",qe,[t("div",ze,s(e.$t("panel.docs.onThisPage")),1),t("nav",Ve,[(a(!0),l(h,null,f(o(P),(r,n)=>(a(),l("a",{key:n,href:`#section-${n}`,class:"block py-1.5 px-2.5 rounded-lg text-gray-600 hover:text-blue-600 hover:bg-blue-50/60 font-medium leading-snug transition-colors"},s(n+1)+". "+s(r.title),9,Ye))),128))])])])):T("",!0)])])])}}});export{ot as default};
