const SETTINGS_NAV_TABS = [
  { id: "general", labelKey: "admin.settings.page.nav_general", icon: "ph:browser-fill", permission: "settings" },
  { id: "localization", labelKey: "admin.settings.page.nav_localization", icon: "ph:translate-fill", permission: "settings" },
  { id: "seo", labelKey: "admin.settings.page.nav_seo", icon: "ph:magnifying-glass-fill", permission: "settings" },
  { id: "checkout", labelKey: "admin.settings.page.nav_checkout", icon: "ph:shopping-cart-fill", permission: "settings" },
  { id: "topup", labelKey: "admin.settings.page.nav_topup", icon: "ph:wallet-fill", permission: "settings" },
  { id: "email", labelKey: "admin.settings.page.nav_email", icon: "ph:envelope-fill", permission: "settings" },
  { id: "sms", labelKey: "admin.settings.page.nav_sms", icon: "ph:chat-teardrop-text-fill", permission: "settings" },
  { id: "company", labelKey: "admin.settings.page.nav_company", icon: "ph:buildings-fill", permission: "settings" },
  { id: "automations", labelKey: "admin.settings.page.nav_automations", icon: "ph:lightning-fill", permission: "settings" },
  { id: "scheduler", labelKey: "admin.settings.page.nav_scheduler", icon: "ph:clock-countdown-fill", permission: "system" },
  { id: "users", labelKey: "admin.nav.manages", icon: "ph:users-four", route: "/admin/settings/manages", permission: "admins" },
  { id: "authorization", labelKey: "admin.settings.page.nav_authorization", icon: "ph:key-fill", route: "/admin/settings/authorization", permission: ["settings", "admins"] },
  { id: "themes", labelKey: "admin.nav.themes", icon: "ph:sparkle-duotone", route: "/admin/settings/themes", permission: "settings" },
  { id: "extensions", labelKey: "admin.nav.extensions", icon: "ph:puzzle-piece-fill", route: "/admin/settings/extensions", permission: "settings" },
  { id: "product-presets", labelKey: "admin.settings.presets.nav", icon: "ph:list-plus-fill", route: "/admin/settings/product-presets", permission: "settings" },
  { id: "releases", labelKey: "admin.nav.releases", icon: "ph:rocket-launch-fill", route: "/admin/settings/releases", permission: "releases" }
];
const isSettingsTabId = (value) => typeof value === "string" && SETTINGS_NAV_TABS.some((tab) => !tab.route && tab.id === value);

export { SETTINGS_NAV_TABS as S, isSettingsTabId as i };
//# sourceMappingURL=nav-tabs-CPHZ_61Y.mjs.map
