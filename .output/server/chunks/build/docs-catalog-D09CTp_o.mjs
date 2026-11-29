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
const DOC_GROUPS = GROUP_META.map((group) => ({
  ...group,
  modules: DOC_MODULES.filter((item) => item.group === group.key)
}));
const INSTALL_PLATFORMS = [
  {
    id: "linux",
    lang: "bash",
    prompt: "$",
    command: "bash <(curl -fsSL https://gopanel.run)"
  },
  {
    id: "windows",
    lang: "powershell",
    prompt: "PS>",
    command: "irm https://gopanel.run/install.ps1 | iex"
  },
  {
    id: "unattended",
    lang: "bash",
    prompt: "$",
    command: "GOPANEL_TELEMETRY=off CONFIG_PORT=5470 CONFIG_INSTALL_DIR=/opt/gopanel bash <(curl -fsSL https://gopanel.run)"
  }
];
const CLI_QUICK_COMMANDS = [
  { id: "status", command: "sudo gpc panel status" },
  { id: "userInfo", command: "sudo gpc panel user-info" },
  { id: "resetPassword", command: "sudo gpc panel reset-password" },
  { id: "restart", command: "sudo gpc panel restart" },
  { id: "showConfig", command: "/opt/gopanel/gopanel -s -c /opt/gopanel/conf.yaml" },
  { id: "migrateRestore", command: "/opt/gopanel/gopanel --migrate-restore ./gopanel-migration.tar.gz" }
];

export { CLI_QUICK_COMMANDS as C, DOC_MODULES as D, INSTALL_PLATFORMS as I, DOC_GROUPS as a };
//# sourceMappingURL=docs-catalog-D09CTp_o.mjs.map
