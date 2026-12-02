const gettingStarted = {
  install: {
    title: "Quick Install & Platforms",
    desc: "Install GoPanel on Linux (rootless Podman or Docker), macOS, and Windows, with offline archives and telemetry controls.",
    intro: "GoPanel ships as a self-contained Go binary with embedded web assets across 64-bit x86_64 (amd64) and aarch64 (arm64) architectures. 32-bit systems and armv7 are not supported.",
    sections: [
      {
        title: "Interactive setup on Linux & macOS",
        paragraphs: [
          "install.sh runs an interactive wizard that confirms the install directory, listen port, admin username, password, random Safe Entrance, gp-agent installation, and Linux runtime user. Always invoke it with bash process substitution so standard input stays attached to your terminal.",
          "On a fresh Linux server without Docker, the installer recommends creating a dedicated unprivileged user (gopanel under /opt/gopanel by default) and automatically configures rootless Podman 5+, user-level podman.socket, subuid/subgid mappings, and Polkit firewall rules. Hosts with Docker pre-installed automatically run in root mode for seamless Docker compatibility."
        ],
        items: [
          "Linux production hosts require systemd and automatically register gpc.service, gopanel.service, and gp-agent.service.",
          "macOS installs under ~/.gopanel for the invoking user and provisions Podman, podman-compose, and Podman machine via Homebrew.",
          "Every remote archive undergoes strict HTTPS validation, SHA-256 verification (with GitHub Release API digest fallback), and path-traversal checks."
        ]
      },
      {
        title: "Native Windows PowerShell installation",
        paragraphs: [
          "64-bit Windows 10 1809 (Build 17763) and newer can install GoPanel in one command via install.ps1. By default it deploys into .gopanel under your user profile and registers a user startup launcher.",
          "The Windows build supports the full Web console, ConPTY-backed native AI coding terminals, Docker/Podman container management, and the GoPanelGPC privileged service (registered as a Windows service when run as Administrator)."
        ],
        items: [
          "Customize setup with -InstallDir, -Port, -User, -Password, -SafeEnter, -PackagePath, and -NoStart parameters.",
          "Enforces strict SHA-256 verification, tightened init.yaml ACL permissions, transactional gpc.exe rollback, and automatic GitCode mirror fallback to GitHub.",
          "For public production web hosting with systemd daemons and embedded Caddy, deploy GoPanel on a Linux server."
        ]
      },
      {
        title: "Environment variables & offline packages",
        paragraphs: [
          "For standardized provisioning or air-gapped networks, pre-populate defaults with environment variables and explicitly pass a SHA-256 verified archive via LOCAL_PACKAGE (Linux/macOS) or -PackagePath (Windows) to skip remote downloads\u2014untrusted archives in the current working directory are never loaded implicitly.",
          "When install.sh detects an existing gopanel binary, conf.yaml, or db directory in the target path, it switches into in-place upgrade mode and preserves your existing credentials, Safe Entrance, and SQLite data."
        ],
        items: [
          "Core init variables: CONFIG_INSTALL_DIR, CONFIG_PORT (default 5470), CONFIG_USER, CONFIG_PASSWORD, and CONFIG_SAFE_ENTER.",
          "Component & offline variables: CONFIG_INSTALL_GPAGENT (true/false) and LOCAL_PACKAGE (path to a local tar.gz archive).",
          "Mainland China networks automatically prefer accelerated mirror endpoints and fall back to official GitHub releases on download failure."
        ]
      },
      {
        title: "Telemetry, heartbeat & privacy controls",
        paragraphs: [
          "By default, install and upgrade events send a single pseudonymous record (random install_id, version, OS, CPU arch, and container runtime). The server logs request IP and city-level region for version distribution with a 90-day retention cap and never collects hostnames, usernames, or panel business data.",
          "The 5-minute periodic online heartbeat is OFF by default (opt-in) and activates only when explicitly enabled in System Settings, via GOPANEL_HEARTBEAT=on, or by creating <install_dir>/heartbeat_enabled. Disabling telemetry also stops upgrade installId reporting and App Store download callbacks."
        ],
        items: [
          'Set GOPANEL_TELEMETRY=off or DO_NOT_TRACK=1 during installation (shell environment on Linux/macOS or $env:GOPANEL_TELEMETRY="off" in Windows PowerShell) to write telemetry_disabled automatically.',
          "On an existing installation, toggle telemetry or heartbeat live in System Settings, or create an empty <install_dir>/telemetry_disabled file to opt out permanently.",
          "Release checks query the hoxi.dev release center by default; both release and App Store catalog URLs can be redirected via GOPANEL_UPGRADE_URL and GOPANEL_APP_REPO_URL."
        ]
      }
    ]
  },
  cli: {
    title: "Architecture & CLI Ops (gpc / gopanel)",
    desc: "Understand how gopanel, gpc, and gp-agent split privileges, and manage services, credentials, passwords, and upgrades from the CLI.",
    intro: "GoPanel separates the web control plane, the audited root helper, and the host gateway agent into three focused binaries\u2014keeping daily operations unprivileged while giving operators fast, deterministic CLI recovery tools.",
    sections: [
      {
        title: "Three-binary least-privilege architecture",
        paragraphs: [
          "The main gopanel binary serves the Web console, Fiber API, Code workspace, Flow engine, and core SQLite database (<base_dir>/db/gopanel.db), running under an unprivileged service user in recommended Linux deployments.",
          "Privileged host actions are isolated inside /usr/local/bin/gpc, which only accepts requests over a local socket from root or the owner of base_dir. Meanwhile, gp-agent runs the embedded Caddy web gateway (binding 80/443 via CAP_NET_BIND_SERVICE) and host daemon supervision."
        ],
        items: [
          "Directory ownership guard: base_dir retains runtime-user ownership with 2775 setgid permissions, plus a one-click owner check/repair in System Settings.",
          "Single database source of truth: both runtime and CLI resolve <base_dir>/db/gopanel.db from GOPANEL_BASE_DIR, GPC_BASE_DIR, or system.base_dir in conf.yaml.",
          "Modular footprint: you can skip gp-agent on dev-only hosts that do not host public Caddy websites."
        ]
      },
      {
        title: "Service lifecycle & access lookup with gpc panel",
        paragraphs: [
          "/usr/local/bin/gpc provides unified service management from any SSH session. If you forget the listen port, Safe Entrance slug, or admin account, run gpc panel user-info to print a clean summary immediately.",
          "Automation scripts can append --json to status, info, and user-info for structured machine output. Even if gpc.service is stopped, gpc panel uninstall automatically falls back to direct in-process cleanup of services and binaries."
        ],
        items: [
          "Health & metadata: gpc panel status and gpc panel info (service unit, Main PID, base_dir, conf.yaml, and pidfile).",
          "Access summary: gpc panel user-info (Login URL, Safe Entrance, listen port, admin username, and SQLite file status).",
          "Lifecycle & removal: gpc panel start / stop / restart, plus clean removal via gpc panel uninstall."
        ]
      },
      {
        title: "Resetting passwords & inspecting security config",
        paragraphs: [
          "Running sudo gpc panel reset-password delegates directly to gopanel --reset-password with your terminal attached: interactive prompts read the new password silently with confirmation so plaintext secrets never appear in process arguments, shell history, or gpc socket logs.",
          "Without an email argument it targets the unique SUPER admin account; pass an explicit account email when multiple admins exist or when resetting a team member. Passwords must be 6 to 72 bytes (matching bcrypt limits)."
        ],
        items: [
          "Supports piped non-interactive input (reads the full line preserving spaces); run sudo gpc panel restart afterward to clear active sessions.",
          "Warns proactively if the target account is currently disabled (status other than 20) so login issues are obvious up front.",
          "Run gopanel -s (or --show-config) with -c conf.yaml to print only the active Security Entry and Server Port."
        ]
      },
      {
        title: "Transactional self-upgrades, rollback & custom mirrors",
        paragraphs: [
          "Whether triggered from System Settings, the Mobile Command Center, or by re-running install.sh, upgrades execute as an atomic transaction: candidate binaries must pass a --version preflight before existing gopanel, gpc, and gp-agent binaries are backed up and swapped.",
          "After restarting services, the upgrader verifies exact binary versions and active service health for up to 10 seconds. Any failure automatically restores the previous binaries, restarts the old version, and retains .bak backups."
        ],
        items: [
          "Override the release metadata endpoint via API_UPGRADE_URL (installer) or GOPANEL_UPGRADE_URL (panel runtime).",
          "Override the App Store repository feed via GOPANEL_APP_REPO_URL for private mirrors.",
          "Full-machine migration archives can also be restored directly via gopanel --migrate-restore <archive>."
        ]
      }
    ]
  },
  clients: {
    title: "Web Control Plane & Mobile Command Center",
    desc: "Operate local and multi-node hosts directly from the embedded Web console, and approve, diff, preview, and deploy from your phone.",
    intro: "GoPanel embeds its entire control plane directly inside the single Go binary\u2014requiring no separate desktop wrapper\u2014and pairs it with a purpose-built Flutter Mobile Command Center designed around decisions, approvals, previews, and incident recovery.",
    sections: [
      {
        title: "Browser-native Web Control Plane for local & production hosts",
        paragraphs: [
          "Every GoPanel binary serves the embedded Vue 3 management console over Fiber HTTP APIs and live WebSocket streams. Reach Linux production hosts over HTTPS with your custom domain, or open the local loopback URL in your browser on macOS and Windows dev workstations.",
          "Because UI assets ship inside the main binary, frontend and backend versions stay strictly synchronized across upgrades\u2014use gpc panel user-info or gopanel -s anytime to inspect the active port, Safe Entrance path, and login URL."
        ],
        items: [
          "Zero extra desktop client needed: use the code editor, AI conversation workspace, terminals, and live container logs in any modern browser.",
          "Random Safe Entrance path plus automatic Caddy HTTPS protect public management endpoints from scanners.",
          "Atomic single-binary upgrades keep Web UI contracts and backend APIs in lockstep without version drift."
        ]
      },
      {
        title: "Multi-node browser hub & strict session isolation",
        paragraphs: [
          "Operators managing multiple staging and production servers do not need to juggle dozens of isolated browser tabs: connect managed nodes to a primary GoPanel hub to monitor health, inspect metrics, and proxy containers or terminals from one console.",
          "All browser sessions enforce strict authentication, CSRF protection, and Same-Origin WebSocket checks, while cross-node streams exchange short-lived one-time Stream Tickets so target credentials stay isolated."
        ],
        items: [
          "Unified fleet console: pair the Web control plane with Multi-Node proxy (commercial Pro module) to manage all hosts from one hub.",
          "Least-privilege node scoping: separate read-only summary tokens from remote-control tokens on every managed server.",
          "Full audit trail: cross-node actions, terminal sessions, and approvals are logged independently on both hub and target hosts."
        ]
      },
      {
        title: "Mobile Command Center: trusted pairing & revocation",
        paragraphs: [
          "GoPanel Mobile authenticates with dedicated per-device credentials (MobileDeviceAuth) rather than storing your master admin password on the phone. Issue a short-lived pairing code in the Web console, then scan or enter it in the app to bind the device.",
          "Every paired phone or tablet appears in the panel device registry and can be revoked individually at any time, immediately invalidating its session, stream tickets, and push token."
        ],
        items: [
          "Server-authoritative state: Web and Mobile share identical contracts for projects, sessions, approvals, and Flow runs\u2014no client-side log guessing.",
          "Switch across registered cluster nodes directly on mobile through the authenticated /mobile/app/node-proxy relay.",
          "Includes an on-demand WebSocket project terminal for emergencies while keeping daily workflows structured and touch-friendly."
        ]
      },
      {
        title: "Mobile approvals, diffs, Flow releases & APNs push",
        paragraphs: [
          "Away from your desk, you can send new instructions to Code sessions, browse files and Git diffs, resolve merge conflicts, run quality checks, open session previews, and approve or roll back Flow production deployments.",
          "Beyond software delivery, Mobile exposes security risk summaries, container start/stop and one-click website publishing, domain binding edits, SSL/database status, one-tap backups, and panel upgrades\u2014backed by real-time APNs push notifications."
        ],
        items: [
          "Unified Attention feed: surfaces pending AI command approvals, production release gates, and active security risks at the top.",
          "Live operation logs: stream backup progress and system upgrade logs directly on your phone.",
          "Granular notification preferences per paired device so only actionable events wake your screen."
        ]
      }
    ]
  }
};

const aiDelivery = {
  ai: {
    title: "Code AI Development Workspace",
    desc: "Multi-executor AI coding, isolated Git worktrees, approval policies, quality gates, project memory, and structured delivery.",
    intro: "In GoPanel, /docs/ai is not a generic chat sidebar\u2014it is the full self-hosted Code Workspace that connects AI coding executors, isolated Git worktrees, quality gates, human approvals, and structured Git delivery inside one control plane.",
    sections: [
      {
        title: "Multi-executor management & persistent sessions",
        paragraphs: [
          "Code Workspace manages and installs mainstream AI coding CLIs out of the box\u2014including Codex, Claude Code, Grok Build, OpenCode, Antigravity, Aider, and the built-in terminal\u2014while centrally storing provider API accounts and per-session model selection.",
          "Each project maintains long-lived development sessions with full streaming history, native CLI state, file previews, instruction retries, clean stop controls, and session-to-conversation handover."
        ],
        items: [
          "One-click executor installer: track live CLI installation progress or cancel in-flight installs from the UI.",
          "Directory sandbox enforcement: SUB_ADMIN accounts can use Code Workspace while staying strictly confined to authorized project paths.",
          "Built-in System Diagnostics chat: troubleshoot host or panel state with sensitive tokens and headers automatically redacted."
        ]
      },
      {
        title: "Multi-repo discovery, Git worktrees & structured delivery",
        paragraphs: [
          "When creating a project, GoPanel can auto-discover single or multi-repository layouts and verify managed Git credentials. With Git Worktree isolation enabled, each AI session edits code inside its own managed worktree branch without dirtying your main checkout.",
          "Instead of opaque shell scripts, the workbench provides an integrated file browser/editor, Git status, staging, commit history diffs, and a structured Delivery Job workflow covering local sync, merge, interactive conflict resolution, remote push, and revert."
        ],
        items: [
          "Interactive conflict resolution: inspect conflicted files, edit resolutions in the browser, and confirm merge completion safely.",
          "Worktree residue cleanup: scan and clean orphaned worktree directories in one click to reclaim disk space.",
          "Direct Flow handoff: launch live session previews or send a verified session commit straight into a Flow release run."
        ]
      },
      {
        title: "Approval policies, quality gates & Project Memory",
        paragraphs: [
          "Every session runs under an explicit governance policy\u2014Manual Approval, Safe Auto, or Full Auto. Potentially destructive commands pause as structured approval requests that you can approve or reject from Web or Mobile.",
          "Configure project Quality Checks (preflight and on-demand verification commands) alongside persistent Project Memory so architectural conventions and past lessons are extracted, audited, and reused across different AI executors."
        ],
        items: [
          "Run lint, unit test, and build checks inside the session worktree before merging or pushing changes.",
          "Inspect, summarize, extract, or prune Project Memory entries with a dedicated memory audit log.",
          "Pending approvals and stalled runs surface immediately in the global Attention bar and mobile push feed."
        ]
      },
      {
        title: "Controlled database queries, Token tracking & audit",
        paragraphs: [
          "When debugging requires inspecting live schemas or rows, administrators can bind explicit Database Access rules to a Code project\u2014allowing controlled SQL queries inside the session without pasting database passwords into prompts or config files.",
          "Every run records granular Token Usage metrics alongside session Audit Events covering instructions, tool calls, approvals, and Git deliveries for complete operational traceability."
        ],
        items: [
          "Grant or revoke per-project database access at any time from project settings.",
          "Monitor token consumption and runtime state (including Codex runtime diagnostics) per session.",
          "Maintain an end-to-end audit trail from natural-language prompt to merged Git commit."
        ]
      }
    ]
  },
  pipeline: {
    title: "Pipelines & Immutable Releases",
    desc: "Auto-detect runner presets, isolate CI secrets, and publish immutable versioned Release artifacts for repeatable deployments.",
    intro: "GoPanel Pipelines replace ad-hoc SSH rebuilds with deterministic, staged CI builds and immutable Release artifacts\u2014ensuring every deployment promotes a verified build that can be rolled back in seconds.",
    sections: [
      {
        title: "Runner preset auto-detection & staged builds",
        paragraphs: [
          "When creating a pipeline, use Detect Runner Preset to inspect your repository and pre-fill build stages for Node.js, Go, PHP, Python, static frontends, or container image builds.",
          "Keep stages focused\u2014checkout, dependency install, lint/test, package, and artifact archival\u2014so broken commits fail fast with full logs before ever touching a runtime environment."
        ],
        items: [
          "Stream live build output in real time and stop hung or misconfigured runs immediately.",
          "Every execution creates a numbered Pipeline Record capturing trigger source, commit SHA, duration, and status.",
          "Runs natively against your host Rootless Podman or Docker engine without external CI runners."
        ]
      },
      {
        title: "Scoped secrets & immutable Release artifacts",
        paragraphs: [
          "Store registry credentials, API tokens, and build-time environment variables inside Pipeline configuration rather than committing secrets into Git or shell scripts.",
          "Promote successful builds via Publish Release to create an immutable, versioned artifact (container image or static archive). Downstream environments deploy that exact artifact instead of rebuilding in place."
        ],
        items: [
          "Supports both versioned container images and checksummed static site archives.",
          "Browse the Releases ledger to inspect commit provenance and redeploy any known-good build.",
          "Record deletion guards prevent accidental removal of artifacts referenced by active deployments."
        ]
      },
      {
        title: "Role separation: ADMIN authoring vs SUB_ADMIN execution",
        paragraphs: [
          "Pipelines enforce clear role boundaries for teams: only ADMIN and SUPER users can create, edit, force-delete pipelines, run preset detection, or publish official Releases.",
          "SUB_ADMIN team members can view pipelines, trigger runs, stop runs, and inspect build records and logs\u2014enabling self-service builds without exposing secret configs or arbitrary host script editing."
        ],
        items: [
          "Prevents privilege escalation through unauthorized build script modifications.",
          "Includes administrative Force Delete recovery for cleaning up stuck pipeline definitions.",
          "Logs every pipeline edit, run trigger, stop, and release publication in the audit log."
        ]
      },
      {
        title: "How Pipelines and Flow work together",
        paragraphs: [
          "Pipelines solve deterministic build and artifact versioning, while Flow orchestrates environment promotion\u2014connecting a verified Release to preview verification, pre-deploy backups, production approval, and post-deploy health checks.",
          "Use standalone Pipelines for build jobs or utility services, and bind your Pipeline into a Flow for customer-facing web applications and APIs."
        ],
        items: [
          "Pipelines stay environment-agnostic: build once, promote across preview and production.",
          "Flow consumes immutable Pipeline Releases so preview and production run identical code.",
          "Rollbacks switch back to a previous Release immediately without waiting for a fresh compile."
        ]
      }
    ]
  },
  flow: {
    title: "Flow End-to-End App Delivery",
    desc: "Connect Code commits, Pipeline Releases, preview environments, production approvals, backups, and runtime health rollback.",
    intro: "Flow is GoPanel\u2019s continuous delivery backbone: it links Code sessions, Pipelines, Websites, Containers, Backups, and Mobile approvals into a single auditable release state machine.",
    sections: [
      {
        title: "From verified code baseline to production cutover",
        paragraphs: [
          "A Flow definition binds your code source (a verified Code session delivery or Git branch baseline), build Pipeline, optional preview target, production Website/Container target, and pre-deploy backup policy.",
          "Each Flow Run tracks structured progress, timing metrics, and failure context step by step\u2014supporting safe Resume on interrupted stages or clean Rebuild from the pinned source baseline."
        ],
        items: [
          "Start a Flow preview or rollout directly from a Code session or from the Flow dashboard.",
          "Full lineage links every production deployment back to its approval, Release artifact, Git commit, and Code session.",
          "SUB_ADMIN users can trigger runs and inspect metrics; Flow configuration, production approval, deploy, and rollback require ADMIN."
        ]
      },
      {
        title: "Preview auto-deploy & production approval gates",
        paragraphs: [
          "Once the Pipeline produces a Release artifact, Flow can automatically deploy it to an isolated Preview environment so you can test real routes, UI flows, and API behavior in a browser.",
          "Before touching live traffic, Flow pauses at an explicit Production Approval gate (Approve / Reject Production). Nothing reaches production without human sign-off from the Web console or Mobile Command Center."
        ],
        items: [
          "Eliminates works-on-my-machine surprises by promoting the exact previewed artifact.",
          "Cancel in-progress runs or reject substandard release candidates with a recorded reason.",
          "Pending production approvals trigger real-time Attention badges and mobile push alerts."
        ]
      },
      {
        title: "Transactional cutover, pre-backups & instant rollback",
        paragraphs: [
          "Production cutover is transactional for both container-image apps and static-archive sites: archives extract into a staged release directory and clean up automatically on failure, while container app switches wrap state updates in a database transaction with automatic rollback on error.",
          "When pre-deploy backups are linked, Flow snapshots your database or site before switching traffic; if anything misbehaves afterward, trigger Rollback to restore the previous known-good Release."
        ],
        items: [
          "Zero half-deployed directories: failed extractions or image pulls leave the current live version untouched.",
          "Every deployment records its release pointer for deterministic one-click rollback.",
          "Codifies backup -> change -> verify -> rollback into a repeatable one-screen workflow."
        ]
      },
      {
        title: "Runtime health monitoring & closed-loop recovery",
        paragraphs: [
          "After cutover, Flow tracks Runtime Health Events for the target service\u2014correlating active HTTP probes, container health status, and Website Smart Diagnostics signals against the newly deployed Release.",
          "If error rates spike or probes fail after a release, operators immediately see the regression in Flow health views and on Mobile, making it trivial to roll back first and hand the diagnostic bundle back to Code."
        ],
        items: [
          "View deployment frequency, lead time, and rollback metrics per Flow or across all Flows.",
          "Correlates post-release incidents directly with the exact Release ID that introduced them.",
          "Closes the loop across Code -> Pipeline -> Preview -> Production -> Diagnostics."
        ]
      }
    ]
  }
};

const coreServices = {
  website: {
    title: "Websites, Caddy Gateway & Smart Diagnostics",
    desc: "Serve static sites, reverse proxies, container apps, and tunnels via embedded Caddy, and route live errors straight to Code.",
    intro: "GoPanel powers websites through an embedded Caddy gateway inside gp-agent\u2014providing transactional config updates, automatic HTTPS, bot rate-limiting, and a closed-loop Smart Diagnostics pipeline that hands redacted production issues directly to Code.",
    sections: [
      {
        title: "Embedded Caddy transactional gateway & 4 upstream modes",
        paragraphs: [
          "Every site creation or edit runs as a validated Caddy transaction via gp-agent: if an upstream or TLS directive fails validation, GoPanel rolls the config back automatically so a typo never takes down neighboring production domains.",
          "From one Websites console you can host static directories, reverse proxies to local ports (such as 127.0.0.1:3000), panel-managed Container Apps, or remote intranet services exposed over a Website Tunnel."
        ],
        items: [
          "Keep application processes bound to 127.0.0.1 loopback and let Caddy serve as the sole public TLS entry point.",
          "Inspect structured access logs alongside real-time Today IP and request volume breakdowns.",
          "Bind managed ACME or uploaded certificates in one click and enforce HTTP-to-HTTPS redirects."
        ]
      },
      {
        title: "Container app snapshots, version switching & Bot rate limits",
        paragraphs: [
          "For containerized sites managed via App Deploy, GoPanel tracks full deployment history, lets you capture manual Snapshots before risky upgrades, and switches traffic cleanly between historical app versions.",
          "To protect origin resources from aggressive crawlers and AI scrapers, open the Bot Traffic view on any site to audit crawler hits and apply single-site or batch Bot Rate-Limit rules across multiple domains."
        ],
        items: [
          "Monitor App Deploy status, target version, and container readiness from a unified timeline.",
          "Apply batch bot rate limits across dozens of sites simultaneously during scraper traffic spikes.",
          "Publish any running container into a domain-backed website directly from Containers or Mobile."
        ]
      },
      {
        title: "Website Smart Diagnostics & unified redacted event schema",
        paragraphs: [
          "Website Smart Diagnostics combines Caddy gateway errors, scheduled active HTTP Probes, and application-reported events\u2014redacting sensitive fields on ingestion and grouping related failures into structured Issues by fingerprint.",
          "Applications report custom backend or frontend errors using the gopanel.website-diagnostic.v1 JSON schema with a stable per-site eventId for idempotent deduplication. Toggling off a diagnostic source in site settings blocks ingestion across all channels immediately."
        ],
        items: [
          "Configure custom health probes per site and trigger manual probe runs anytime to verify availability.",
          "Automatic privacy scrubbing strips Cookies, Authorization headers, tokens, private keys, and sensitive query params.",
          "Never send passwords, raw request/response bodies, form inputs, or browser localStorage/sessionStorage."
        ]
      },
      {
        title: "Atomic local inbox, cross-host HMAC hooks & Code handoff",
        paragraphs: [
          "Same-host and container apps need zero network tokens: mount only the site tracking/inbox directory with write permission, write <eventId>.tmp, fsync, and atomically rename to <eventId>.ready. Cross-host services post events to /api/website-diagnostics/<websiteId>/events signed with HMAC-SHA256 using a rotatable site Hook Secret.",
          "Browser hooks (Vue errorHandler, React ErrorBoundary, unhandledrejection) must never hold the site Hook Secret\u2014post browser events to your own app endpoint (such as /__gopanel/diagnostics) to validate Origin, rate-limit, and scrub before forwarding. From any aggregated Issue, click Handoff to Code to open a pre-contextualized fix session, then click Verify after deployment."
        ],
        items: [
          "Remote Hook guardrails enforce a 32 KB max body, 5-minute clock skew window, 16+ char unique nonce, and 60 requests/min cap.",
          "Strict sandbox isolation: Code receives only the redacted diagnostic bundle and never mounts live production directories.",
          "Rotate the site Hook Secret anytime in Diagnostics Settings (shown once upon generation)."
        ]
      }
    ]
  },
  certificate: {
    title: "SSL Certificates & CDN Push",
    desc: "Manage ACME accounts, HTTP-01 and 5-cloud DNS-01 issuance, daily auto-renewal, and automated CDN certificate deployment.",
    intro: "GoPanel manages the entire TLS lifecycle natively\u2014without external certbot or acme.sh cron wrappers\u2014covering wildcard DNS-01 validation, automatic local Caddy reloads, and automated push rules for cloud CDNs.",
    sections: [
      {
        title: "ACME accounts & custom certificate hosting",
        paragraphs: [
          "Register one or more ACME accounts under SSL Certificates -> ACME Accounts and reuse them across single-domain, multi-SAN, and wildcard certificates.",
          "For commercial OV/EV certificates or internal enterprise CAs, upload or paste existing PEM certificate chains and private keys to track expiry dates and bind them to sites from the same inventory."
        ],
        items: [
          "Verify domain DNS records before requesting issuance so public ACME validators can reach your target.",
          "Filter certificates by binding status, issuer, renewal policy, and remaining validity days.",
          "Prevent accidental outages with binding checks before deleting certificates attached to live websites."
        ]
      },
      {
        title: "HTTP-01 vs Cloud DNS-01 automatic validation",
        paragraphs: [
          "Use HTTP-01 validation when port 80 on this server is publicly reachable and the domain points directly here. Switch to DNS-01 validation whenever port 80 is blocked, the site sits behind a proxy/tunnel, or you need a wildcard (*.example.com) certificate.",
          "Link cloud credentials under Cloud Accounts\u2014supporting Alibaba Cloud, Tencent Cloud, Cloudflare, Huawei Cloud, and AWS\u2014so GoPanel can create and clean up _acme-challenge TXT records automatically during both initial issuance and renewal."
        ],
        items: [
          "Scope cloud API keys to least-privilege DNS record and CDN certificate permissions only.",
          "Built-in DNS propagation polling waits for authoritative TXT records before notifying the CA.",
          "Manual TXT mode is also available when your DNS registrar does not yet have an API integration."
        ]
      },
      {
        title: "Daily auto-renewal & automated CDN Push Rules",
        paragraphs: [
          "On first startup, GoPanel automatically creates a daily certificate renewal scheduled task that renews expiring auto-renew certificates and reloads local Caddy TLS seamlessly.",
          "To solve the classic outage where the origin certificate renews while the upstream CDN edge expires, configure SSL Push Rules: bind a certificate to your cloud account and target CDN domains so every issuance or renewal automatically deploys the fresh certificate to your CDN (with one-click manual Execute anytime)."
        ],
        items: [
          "Fetch available CDN acceleration domains directly from your linked cloud account to avoid typos.",
          "Track push rule execution counts, last deployment status, and error details per domain.",
          "Combine with Notification Channels so any renewal or CDN push failure alerts your team immediately."
        ]
      },
      {
        title: "Live streaming logs & failure triage",
        paragraphs: [
          "Every certificate action streams real-time logs (/ssl/:id/logs) showing ACME account registration, HTTP/DNS challenge setup, CA verification responses, and downstream CDN push results.",
          "When issuance fails, check the log stream first for proxy interception on /.well-known/acme-challenge/, closed firewall ports 80/443, stale cloud DNS API tokens, or CA rate limits."
        ],
        items: [
          "Domains proxied behind Cloudflare orange-cloud or external CDNs should prefer DNS-01 validation.",
          "Avoid repeated rapid retries on broken DNS records so you do not trip Let\u2019s Encrypt hourly limits.",
          "Test renewal manually from the certificate row after changing DNS providers or CDN settings."
        ]
      }
    ]
  },
  container: {
    title: "Rootless Containers & App Store",
    desc: "Run Rootless Podman 5+ or Docker with built-in one-click runtime repairs, App Store templates, container adoption, and site binding.",
    intro: "GoPanel treats containers as a first-class, least-privilege runtime: fresh Linux servers default to unprivileged Rootless Podman 5+ to contain escape blast radius, while existing Docker hosts remain fully supported.",
    sections: [
      {
        title: "Rootless Podman 5+ vs Docker runtime model",
        paragraphs: [
          "Traditional rootful Docker daemons grant root-equivalent host exposure if a container escapes. Under GoPanel\u2019s recommended Linux service user + Rootless Podman 5+ setup, container root maps to an unprivileged subordinate UID on the host.",
          "Whether connected to unix:///run/user/<uid>/podman/podman.sock or Docker\u2019s daemon socket, GoPanel provides a single interface for containers, Compose stacks, reusable templates, images, registries, networks, and persistent volumes."
        ],
        items: [
          "Full day-2 operations: WebSocket container shell (Exec), live CPU/memory/I/O stats, log streaming, image builds, and tar import/export.",
          "Compose lifecycle: create, syntax-test, update, start/stop stacks, and save custom Compose templates.",
          "Install or configure the container engine directly from Containers -> Engine Status if a host starts bare."
        ]
      },
      {
        title: "Runtime health validation & 6 one-click repairs",
        paragraphs: [
          "Rootless Podman across Linux distros often trips over subtle host quirks\u2014such as Debian 12 shipping crun 1.8 (incompatible with Podman 5 OCI specs), missing /etc/subuid ranges, or disabled systemd user linger.",
          "Both Containers and App Store run automated preflight validation and expose one-click Repair actions so you can fix host runtime issues from the browser without hunting down config files."
        ],
        items: [
          "Socket & session repairs: enable systemd user linger and activate user-level podman.socket plus podman-restart overrides.",
          "Namespace & OCI repairs: provision subuid/subgid ranges and pin a compatible crun (>= 1.14) or runc drop-in.",
          "Registry & Compose repairs: configure docker.io short-name resolution, install podman-compose, and resolve port conflicts."
        ]
      },
      {
        title: "App Store deployments & adopting existing containers",
        paragraphs: [
          "The App Store deploys databases, caches, queues, and self-hosted apps with pre-validated ports, persistent volumes, connection info cards, parameter editing, and live install/runtime log streams.",
          "Already running containers started manually via docker run or compose? Use Adopt Container App (Preview & Adopt) or Orphan Apps Association to bring existing workloads under GoPanel management, upgrades, and backups with zero downtime."
        ],
        items: [
          "Import and install custom Local App packages for internal or air-gapped software catalogs.",
          "Pin critical workloads with Ignore Upgrade while keeping the rest of your catalog synced.",
          "Pre-uninstall dependency checks block accidental removal of databases or services still bound to sites."
        ]
      },
      {
        title: "One-click Bind Website, resource limits & rollbacks",
        paragraphs: [
          "Once a web container is running, click Bind Website from the container row (or Mobile app) to inspect exposed ports and wire up an embedded Caddy reverse-proxy domain with HTTPS automatically.",
          "Set CPU/memory limits and log rotation options for long-running production containers, mount stateful paths on persistent volumes, and snapshot volumes before upgrading image tags."
        ],
        items: [
          "Commit container state to an image, rename containers, prune unused resources, or download archived container logs.",
          "Configure registry mirrors, log drivers, and IPv6 networking directly in Engine Settings.",
          "Receive automated alerts when critical containers exit unexpectedly or fail health checks."
        ]
      }
    ]
  },
  database: {
    title: "Database Manager & Redis Workbench",
    desc: "Auto-discover container databases, edit schemas/rows, run SQL consoles and chunked imports, and manage Redis keys visually.",
    intro: "GoPanel combines credential/backup governance with a built-in visual Database Manager for MySQL, MariaDB, and PostgreSQL plus a full Redis Workbench\u2014so you never need to expose ports 3306, 5432, or 6379 to the public internet.",
    sections: [
      {
        title: "Server registry, container auto-discovery & least privilege",
        paragraphs: [
          "Register local, remote intranet, or containerized MySQL, MariaDB, and PostgreSQL servers in one place. Click Sync Containers to automatically detect running database containers on the host and import their connection endpoints.",
          "Create a dedicated database user per application scoped only to its own schema and allowed source hosts rather than sharing root or postgres superuser credentials across services."
        ],
        items: [
          "Sync pre-existing databases and user accounts from newly registered database servers in one click.",
          "Rotate user passwords, adjust schema privileges, and maintain structured remarks per server, database, and user.",
          "Keep database ports bound to loopback or internal container networks while managing everything over HTTPS."
        ]
      },
      {
        title: "Visual Database Manager & built-in SQL Console",
        paragraphs: [
          "Open Manager on any MySQL, MariaDB, or PostgreSQL database to browse paginated table rows, filter records, and insert, update, or delete rows inline without an external desktop GUI.",
          "Inspect and edit table columns, indexes, options, and ownership; manage database objects including views, stored procedures, functions, triggers, events, and sequences; and execute queries in the integrated SQL Console."
        ],
        items: [
          "Create or drop databases and tables, and inspect per-table row counts and storage footprints.",
          "View active database Processes and terminate stuck locks or runaway slow queries with Kill Process.",
          "Optionally grant scoped Database Access to specific Code projects for governed AI query assistance."
        ]
      },
      {
        title: "Chunked large-file imports, filtered exports & table copy",
        paragraphs: [
          "Standard browser uploads often time out on multi-hundred-megabyte SQL dumps. GoPanel\u2019s Database Manager includes Chunked Import (/database/manager/chunk-import) to upload and restore large SQL/CSV files reliably alongside quick pasted-SQL execution.",
          "When exporting data, choose specific columns, row filters, and structure/data modes to download clean SQL or CSV archives\u2014or use Copy Table and Transfer Table for fast pre-change snapshots and cross-database migrations."
        ],
        items: [
          "Duplicate a table with Copy Table before running risky data backfills or schema changes.",
          "Pair database instances with Scheduled Tasks and off-site S3/OSS backups for automated daily recovery points.",
          "Every schema change, import, export, and process kill is protected by ADMIN authentication and audit logging."
        ]
      },
      {
        title: "Built-in Redis Visual Workbench",
        paragraphs: [
          "For caching, sessions, and queues, open the Redis Workbench to monitor memory usage, connected clients, keyspace counts, and runtime stats on the Overview dashboard.",
          "Browse keys safely using non-blocking cursor SCAN pagination, inspect and edit values across Redis data types, set or clear TTL expirations, rename or delete keys in batch, and run commands in the Redis Command Console."
        ],
        items: [
          "Create new keys with explicit data types and initial TTLs directly from the browser.",
          "Execute diagnostic commands such as INFO, SCAN, TTL, and HGETALL in the built-in console.",
          "Eliminates public Redis exposure while giving developers fast visibility into live cache state."
        ]
      }
    ]
  }
};

const networkSecurityOps = {
  tunnel: {
    title: "Intranet Website Tunnel & Remote Relay",
    desc: "Publish loopback HTTP/WS/SSE services from private networks through a public GoPanel Caddy domain with zero inbound ports.",
    intro: "Dual-end GoPanel Website Tunnels let an intranet GoPanel expose local loopback web services through a public HTTPS GoPanel\u2014initiating outbound encrypted WSS connections so your private network opens zero inbound firewall ports.",
    sections: [
      {
        title: "Dual-end tunnel architecture & security boundaries",
        paragraphs: [
          "A public GoPanel acts as the tunnel hub while one or more NAT/intranet GoPanel instances connect outbound over WSS. Domains, TLS certificates, and public Caddy routing remain centrally managed on the public GoPanel.",
          "By design, the tunnel only transports HTTP, HTTPS, Server-Sent Events (SSE), and WebSocket traffic for loopback targets (127.0.0.1, ::1, or localhost). Arbitrary TCP/UDP forwarding, SOCKS proxies, and unauthenticated public relays are not supported."
        ],
        items: [
          "The public GoPanel must serve HTTPS (plaintext HTTP is only permitted for local loopback debugging).",
          "Intranet apps stay bound to localhost and never expose LAN or WAN ports.",
          "Completely self-hosted between your own GoPanel nodes with zero third-party relay lock-in."
        ]
      },
      {
        title: "One-time pairing & binding a public Caddy website",
        paragraphs: [
          "To connect: 1) On the public GoPanel, open Host -> Tunnels -> Local Services & Connections -> Public Controller and issue a one-time pairing code. 2) On the intranet GoPanel, open Intranet Client, enter the public URL, pairing code, and node name, and connect.",
          "3) Declare your local loopback service (protocol, 127.0.0.1, port) under Local Services on the intranet node. 4) Verify the node and synced service appear under Tunnel Nodes on the public panel, then create or edit a Reverse Proxy website with Upstream Source set to Tunnel."
        ],
        items: [
          "Pairing codes expire after 10 minutes and can only be redeemed once to exchange long-lived encrypted credentials.",
          "Point public DNS A/AAAA records at the public GoPanel and issue ACME HTTPS certificates there as usual.",
          "Supports streaming AI responses (SSE) and interactive WebSockets end to end."
        ]
      },
      {
        title: "Credential revocation, stream backpressure & fail-closed routing",
        paragraphs: [
          "Deleting a tunnel node on the public GoPanel immediately revokes its long-lived credential, purges synced service definitions, and drops active WSS connections; reconnecting requires issuing a fresh pairing code.",
          "Editing or removing an intranet service re-syncs automatically. If a referenced remote tunnel service goes offline, the public website returns an explicit unavailable response rather than silently falling back to any stale direct IP."
        ],
        items: [
          "Bounded memory safety: frame sizes, WebSocket messages, and per-stream queues are strictly capped.",
          "Isolated congestion: a slow or stalled stream resets individually without starving sibling requests on the tunnel.",
          "Operators remain responsible for site content, authentication, and compliance in their jurisdiction."
        ]
      },
      {
        title: "Hoxi Desktop remote control relay",
        paragraphs: [
          "The same tunnel transport also powers authenticated mobile control of Hoxi Desktop behind home or office NAT: Hoxi registers on the intranet tunnel client under publicId = hoxi-gateway.",
          "Paired mobile clients call /api/tunnel/hoxi-nodes/:nodeId/proxy/* on the public GoPanel, which relays HTTP requests and SSE streams cleanly to the local Hoxi Desktop gateway."
        ],
        items: [
          "Reuses the encrypted pairing, credential revocation, and bounded streaming engine of Website Tunnels.",
          "Requires zero port forwarding or dynamic DNS on your workstation network.",
          "Monitor both website tunnel nodes and Hoxi Desktop relay nodes from one Tunnel console."
        ]
      }
    ]
  },
  node: {
    title: "Multi-Node Observation & Controlled Proxy",
    desc: "Manage a server fleet from one hub using tiered Read-Only Summary Tokens or Remote Controlled HTTP/WebSocket Proxies.",
    intro: "As your footprint grows beyond a single machine, GoPanel Multi-Node lets one primary control plane monitor health across your fleet and\u2014where explicitly authorized\u2014proxy administrative HTTP actions, remote terminals, and live container logs.",
    sections: [
      {
        title: "Fleet registry, connectivity probes & node switcher",
        paragraphs: [
          "Register remote GoPanel servers under Nodes, run pre-save connectivity checks (Probe Draft), and refresh health and resource summaries across all registered hosts in one click.",
          "For nodes with remote control enabled, use the top-bar Node Switcher to pivot your current console view into a target server\u2019s containers, websites, files, and host metrics without logging in separately."
        ],
        items: [
          "Unified fleet cards show online state, CPU, memory, disk usage, running containers, and GoPanel version.",
          "Compatible with HTTPS endpoints and Safe Entrance-protected remote panels.",
          "Offline node detection integrates with Notification Channels so unreachable hosts trigger immediate alerts."
        ]
      },
      {
        title: "Two-tier trust: Read-Only Token vs Remote Controlled Proxy",
        paragraphs: [
          "Not every server should grant full remote control to a central dashboard. GoPanel separates node access into two independently issued and revocable credentials on each target host: a Local Read-Only Token and a Local Control credential.",
          "Read-Only Tokens expose only the signed /api/node/summary endpoint for metrics and health visibility; Remote Controlled Proxy unlocks full administrative forwarding via /api/node-proxy/:id/* when centralized day-2 management is desired."
        ],
        items: [
          "Target-side autonomy: any node admin can inspect status, rotate, or revoke read-only or control tokens locally.",
          "Dedicated /api/node-proxy prefix prevents route collisions with local control-plane endpoints.",
          "Paired Mobile Command Center devices can also switch across authorized nodes through the hub."
        ]
      },
      {
        title: "WebSocket terminal & container log proxying",
        paragraphs: [
          "GoPanel proxies real-time WebSocket streams (/api/node-proxy-ws/:id/*) so you can open interactive host terminals, container exec shells, and live container logs on remote nodes directly from the primary browser tab.",
          "To keep master tokens out of WebSocket query strings, the browser exchanges its admin JWT for a short-lived one-time Stream Ticket under Same-Origin enforcement, and the hub strips master credentials before bridging upstream."
        ],
        items: [
          "Supports terminal resize events, ANSI color streams, and clean session teardown across nodes.",
          "HostTerminalSameOrigin middleware blocks cross-origin WebSocket hijacking attempts.",
          "Both hub and target node record independent audit trails for proxied operations."
        ]
      },
      {
        title: "Batch node import/export & hub migration",
        paragraphs: [
          "Moving between a local development panel and a cloud hub\u2014or replacing your primary controller\u2014takes seconds with JSON Node Export and Node Import.",
          "Imported node definitions validate URLs and credentials up front, letting you run a batch refresh to verify connectivity across the entire fleet immediately."
        ],
        items: [
          "Treat exported node JSON files as sensitive secrets when they contain active tokens.",
          "Revoke old tokens on decommissioned or unbound target servers as part of offboarding.",
          "Organize servers with clear display names and environment notes for fast incident triage."
        ]
      }
    ]
  },
  security: {
    title: "Host Operations & Security Monitoring",
    desc: "Run baseline audits, SSH hardening, Trivy vulnerability scans, human-approved AI security actions, firewall rules, and safe disk cleanup.",
    intro: "GoPanel unifies proactive host hardening, Trivy OS/container vulnerability management, continuous AI-assisted security event monitoring, firewall governance, and transparent disk/terminal operations without opaque cleanup scripts.",
    sections: [
      {
        title: "Security audits, SSH hardening & Trivy vulnerability patching",
        paragraphs: [
          "Security Audit scans SSH configuration, account policies, exposed ports, file permissions, and runtime baselines\u2014retaining historical audit runs, ignore rules, and one-click SSH hardening (Fix SSH).",
          "Under Vulnerability Management, refresh OS package advisories, apply OS security patches (Patch OS), and install or update Trivy to scan vulnerabilities with asynchronous job tracking."
        ],
        items: [
          "Schedule recurring baseline audits and compare findings across historical runs.",
          "Includes a System Settings base_dir owner check/repair so root-written 0600 logs never block non-root audits.",
          "Every remediation explains exactly what host setting will change before execution."
        ]
      },
      {
        title: "Continuous Security Monitoring, AI triage & approved actions",
        paragraphs: [
          "Security Monitoring correlates anomalies across website traffic, authentication failures, SSH login attempts, and host signals into deduplicated Security Events.",
          "Trigger AI Analysis on any event to summarize root causes and candidate countermeasures\u2014while enforcing a strict approval state machine so remediation Actions only execute after explicit admin approval on Web or Mobile."
        ],
        items: [
          "Concurrency-safe execution lock (executing state) prevents duplicate remediation runs under simultaneous clicks.",
          "High-priority security events appear in the Mobile Command Center for on-the-go review and approval.",
          "Close the lifecycle cleanly by marking investigated events Resolved or Dismissed."
        ]
      },
      {
        title: "Firewall rules, port forwarding & safe disk cleanup",
        paragraphs: [
          "Manage port rules, IP allow/deny rules, NAT port forwarding, and batch firewall toggles from Host -> Firewall. On rootless Linux installs, setup writes a narrow Polkit rule for firewalld and guarantees ssh, http, https, and the panel port remain open.",
          "When disk usage climbs, Disk Manager provides streaming large-file scans (cancellable anytime), file previews, transparent Quick Clean summaries, Auto-Clean schedules, and Deleted-Open file detection for unlinked files still held open by running processes."
        ],
        items: [
          "No black-box rm scripts: every cleanup target shows exact paths and reclaimable byte counts.",
          "Destructive disk cleanups and firewall changes require full ADMIN privileges (blocked for SUB_ADMIN).",
          "Host Monitor tracks CPU, memory, network interface traffic, and disk I/O trends with CPU relief helpers."
        ]
      },
      {
        title: "Audited Web Terminals, daemons & file manager",
        paragraphs: [
          "Host Terminal manages persistent shell sessions with reconnect, stop, and per-session Audit Events so manual CLI interventions remain traceable alongside panel UI logs.",
          "Inspect live processes and listening sockets, configure supervised background Daemons, and manage files (upload/download, code edit, archive extract/compress, search, and chmod/chown) from the built-in File Manager."
        ],
        items: [
          "Centralized Logs viewer unifies panel login, SSH, operation, terminal, and system logs.",
          "Enforces Same-Origin and JWT checks on all host and project WebSocket terminals.",
          "Role-aware path boundaries protect system directories during everyday file maintenance."
        ]
      }
    ]
  },
  backup: {
    title: "Backups, Full-Machine Migration & Alerts",
    desc: "Back up to 9 local/cloud storage targets, migrate entire servers online or via CLI, schedule cronjobs, and bind offline alerts.",
    intro: "Production resilience requires verifiable off-site backups, fast whole-server portability when switching cloud providers, visible cron schedules, and alerting that still works even if an entire machine powers off.",
    sections: [
      {
        title: "Nine backup storage backends & verifiable restores",
        paragraphs: [
          "Configure and test Backup Accounts across Local Disk, Amazon S3, Alibaba Cloud OSS, Tencent COS, Qiniu KODO, MinIO, SFTP, and WebDAV (with automatic bucket discovery for S3-compatible stores).",
          "Create on-demand or scheduled backups for databases, websites, and installed apps, stream live backup logs, download archives locally, and restore either from recorded snapshots or uploaded backup files."
        ],
        items: [
          "Track archive sizes, attach version notes, and prune expired backup records in batch.",
          "Trigger backups directly from Mobile before major releases (protected by per-target concurrency guards).",
          "Rehearse restores periodically on a staging host to validate credentials and recovery time."
        ]
      },
      {
        title: "Full-Server Migration: peer chunked push & CLI restore",
        paragraphs: [
          "Moving an entire GoPanel server no longer means rebuilding sites, certificates, apps, and databases one by one. Full-Server Migration runs a Preflight check and exports a complete migration bundle.",
          "When the new host is reachable over HTTPS, push the migration directly from the old panel via Peer Test -> Chunked Push -> Apply with live status polling; for air-gapped transfers, copy the archive and restore offline via the gopanel CLI."
        ],
        items: [
          "Chunked transfer avoids single-request timeouts on multi-gigabyte site and database bundles.",
          "Offline CLI restore: run gopanel --migrate-restore <archive.tar.gz> -c conf.yaml on the target host, then restart gpc panel.",
          "Verify container health, DNS cutover, and ACME renewal paths after switching traffic."
        ]
      },
      {
        title: "Scheduled Tasks (Cronjob center)",
        paragraphs: [
          "Scheduled Tasks centralizes database backups, website/app backups, daily SSL certificate renewals, log rotation/cleanup, and custom Shell tasks in one auditable scheduler.",
          "Enable or pause jobs anytime, click Run Now for immediate verification, and inspect historical execution records with exit codes and full output logs."
        ],
        items: [
          "Replaces scattered, forgotten user crontabs with a team-visible schedule.",
          "Bind backup jobs directly to remote cloud storage accounts with automatic retention pruning.",
          "Pair with alert channels so failed maintenance jobs surface immediately."
        ]
      },
      {
        title: "Multi-channel alerts & external install_id heartbeat binding",
        paragraphs: [
          "Under System Settings -> Notifications, configure SMTP Email alongside WeCom, DingTalk (with signing secret), Feishu (with signature verification), Bark, Telegram, and custom JSON Webhooks\u2014complete with debounce windows, quiet hours, and recovery notifications across disk, container, node, SSL, Code, and security events.",
          "Because a powered-off or kernel-panicked host cannot send its own alerts, copy your server\u2019s anonymous install_id from System Settings (or <install_dir>/install_id) and bind it in the GoPanel Website Account Center (Monitors -> Bind Server) to receive external cloud alerts whenever server heartbeats stop."
        ],
        items: [
          "Every notification channel includes a one-click Send Test button for instant end-to-end verification.",
          "Saved signing secrets stay masked; leaving the secret blank during channel edits preserves the existing key.",
          "Combines rich in-panel metric alerts with external dead-man-switch heartbeat monitoring."
        ]
      }
    ]
  }
};

const docsEn = {
  modules: {
    ...gettingStarted,
    ...aiDelivery,
    ...coreServices,
    ...networkSecurityOps
  }
};

const DOC_MODULES = [
  // 1. Getting Started & Daily Ops
  {
    slug: "install",
    group: "gettingStarted",
    icon: "ph:rocket-launch-duotone",
    iconBg: "bg-blue-50",
    iconBorder: "border-blue-100",
    iconColor: "text-blue-600"
  },
  {
    slug: "cli",
    group: "gettingStarted",
    icon: "ph:terminal-window-duotone",
    iconBg: "bg-slate-100",
    iconBorder: "border-slate-200",
    iconColor: "text-slate-700"
  },
  {
    slug: "clients",
    group: "gettingStarted",
    icon: "ph:devices-duotone",
    iconBg: "bg-indigo-50",
    iconBorder: "border-indigo-100",
    iconColor: "text-indigo-600"
  },
  // 2. AI R&D & Continuous Delivery
  {
    slug: "ai",
    group: "aiDelivery",
    icon: "ph:sparkle-duotone",
    iconBg: "bg-pink-50",
    iconBorder: "border-pink-100",
    iconColor: "text-pink-600"
  },
  {
    slug: "pipeline",
    group: "aiDelivery",
    icon: "ph:git-branch-duotone",
    iconBg: "bg-cyan-50",
    iconBorder: "border-cyan-100",
    iconColor: "text-cyan-600"
  },
  {
    slug: "flow",
    group: "aiDelivery",
    icon: "ph:flow-arrow-duotone",
    iconBg: "bg-violet-50",
    iconBorder: "border-violet-100",
    iconColor: "text-violet-600"
  },
  // 3. Websites & Core Services
  {
    slug: "website",
    group: "coreServices",
    icon: "ph:globe-hemisphere-west-duotone",
    iconBg: "bg-sky-50",
    iconBorder: "border-sky-100",
    iconColor: "text-sky-600"
  },
  {
    slug: "certificate",
    group: "coreServices",
    icon: "ph:shield-check-duotone",
    iconBg: "bg-emerald-50",
    iconBorder: "border-emerald-100",
    iconColor: "text-emerald-600"
  },
  {
    slug: "container",
    group: "coreServices",
    icon: "ph:cube-duotone",
    iconBg: "bg-amber-50",
    iconBorder: "border-amber-100",
    iconColor: "text-amber-600"
  },
  {
    slug: "database",
    group: "coreServices",
    icon: "ph:database-duotone",
    iconBg: "bg-purple-50",
    iconBorder: "border-purple-100",
    iconColor: "text-purple-600"
  },
  // 4. Networking, Security & Operations
  {
    slug: "tunnel",
    group: "networkSecurityOps",
    icon: "ph:arrows-left-right-duotone",
    iconBg: "bg-teal-50",
    iconBorder: "border-teal-100",
    iconColor: "text-teal-600"
  },
  {
    slug: "node",
    group: "networkSecurityOps",
    icon: "ph:graph-duotone",
    iconBg: "bg-orange-50",
    iconBorder: "border-orange-100",
    iconColor: "text-orange-600"
  },
  {
    slug: "security",
    group: "networkSecurityOps",
    icon: "ph:shield-warning-duotone",
    iconBg: "bg-rose-50",
    iconBorder: "border-rose-100",
    iconColor: "text-rose-600"
  },
  {
    slug: "backup",
    group: "networkSecurityOps",
    icon: "ph:cloud-arrow-up-duotone",
    iconBg: "bg-lime-50",
    iconBorder: "border-lime-200",
    iconColor: "text-lime-700"
  }
];
const GROUP_META = [
  { key: "gettingStarted", icon: "ph:compass-duotone" },
  { key: "aiDelivery", icon: "ph:code-block-duotone" },
  { key: "coreServices", icon: "ph:stack-duotone" },
  { key: "networkSecurityOps", icon: "ph:lock-key-duotone" }
];
GROUP_META.map((group) => ({
  ...group,
  modules: DOC_MODULES.filter((item) => item.group === group.key)
}));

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

const formatCodeFence = (lang, code) => {
  const safeLang = String(lang || "").replace(/[^A-Za-z0-9_+-]/g, "");
  const normalizedCode = String(code || "");
  let maxBackticks = 0;
  for (const match of normalizedCode.matchAll(/`+/g)) {
    if (match[0].length > maxBackticks) maxBackticks = match[0].length;
  }
  const fence = "`".repeat(Math.max(3, maxBackticks + 1));
  return `${fence}${safeLang}
${normalizedCode}
${fence}`;
};
const getSitemapEntries = async (source) => {
  if (source && source !== "panel-docs") return [];
  const modulesMap = docsEn.modules;
  return DOC_MODULES.map((mod) => {
    const doc = modulesMap[mod.slug];
    const snippets = DOC_SECTION_SNIPPETS[mod.slug] || {};
    const sectionBlocks = ((doc == null ? void 0 : doc.sections) || []).map((section, idx) => {
      var _a;
      const snippet = snippets[idx];
      const parts = [
        `### ${idx + 1}. ${section.title}`,
        ...section.paragraphs || [],
        ...((_a = section.items) == null ? void 0 : _a.length) ? section.items.map((item) => `- ${item}`) : [],
        ...snippet ? [formatCodeFence(snippet.lang, snippet.code)] : []
      ];
      return parts.join("\n\n");
    });
    const markdown = [(doc == null ? void 0 : doc.intro) || "", ...sectionBlocks].filter(Boolean).join("\n\n");
    return {
      path: `/docs/${mod.slug}`,
      title: (doc == null ? void 0 : doc.title) || mod.slug,
      section: "GoPanel Documentation",
      description: (doc == null ? void 0 : doc.desc) || "",
      markdown
    };
  });
};

export { getSitemapEntries };
//# sourceMappingURL=seo.mjs.map
