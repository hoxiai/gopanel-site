function resolveShowcaseLocale(locale) {
  const normalized = String(locale || "").trim().toLowerCase();
  if (normalized === "zh" || normalized.startsWith("zh-")) {
    return "zh";
  }
  return "en";
}
function resolveShowcaseImageUrl(sceneId, locale) {
  const lang = resolveShowcaseLocale(locale);
  return `/themes/panel/showcase/${lang}/${sceneId}.webp`;
}
function resolveShowcaseOgImageUrl(locale) {
  const lang = resolveShowcaseLocale(locale);
  return `/themes/panel/showcase/${lang}/og.png`;
}
function resolveShowcaseVideoSources(videoId, locale, cdnBase = "") {
  const lang = resolveShowcaseLocale(locale);
  const trimmedBase = cdnBase.replace(/\/+$/, "");
  const prefix = trimmedBase ? `${trimmedBase}/${lang}/videos` : `/themes/panel/showcase/${lang}/videos`;
  return {
    mp4: `${prefix}/${videoId}.mp4`,
    webm: `${prefix}/${videoId}.webm`
  };
}
const SHOWCASE_SCENES = [
  { id: "dashboard", icon: "ph:squares-four-duotone", width: 3200, height: 2e3 },
  { id: "code", icon: "ph:code-block-duotone", width: 3200, height: 2e3 },
  { id: "flow", icon: "ph:git-branch-duotone", width: 3200, height: 2e3 },
  { id: "website", icon: "ph:globe-hemisphere-west-duotone", width: 3200, height: 2e3 },
  { id: "apps", icon: "ph:storefront-duotone", width: 3200, height: 2e3 },
  { id: "database", icon: "ph:database-duotone", pro: true, width: 3200, height: 2e3 },
  { id: "nodes", icon: "ph:hard-drives-duotone", pro: true, width: 3200, height: 2e3 }
];
const SHOWCASE_VIDEOS = [
  { id: "ai-workflow", icon: "ph:sparkle-duotone", posterScene: "code", durationLabel: "0:11" },
  { id: "app-website", icon: "ph:rocket-launch-duotone", posterScene: "apps", durationLabel: "0:08" },
  { id: "pro-ops", icon: "ph:shield-check-duotone", posterScene: "nodes", durationLabel: "0:08", pro: true }
];
const FEATURED_ECOSYSTEM_APPS = [
  { id: "postgresql", name: "PostgreSQL", categoryKey: "database", icon: "https://cdn.hoxi.dev/gopanel/appstore/icons/postgresql/15392b515335ffd08a5a58cb9ed697772b4cf17f4a6af216900f2c774a951da2.svg" },
  { id: "redis", name: "Redis", categoryKey: "database", icon: "https://cdn.hoxi.dev/gopanel/appstore/icons/redis/8e38cf1a1f6a178411436875f28788557bee404444d544d7ef4afec0aa0a4e7c.svg" },
  { id: "mysql", name: "MySQL", categoryKey: "database", icon: "https://cdn.hoxi.dev/gopanel/appstore/icons/mysql/0ea79a37711ab5450b20e99800366cd224f6abd5715af07e1bf97914d45a85d5.svg" },
  { id: "mongodb", name: "MongoDB", categoryKey: "database", icon: "https://cdn.hoxi.dev/gopanel/appstore/icons/mongodb/8883073943d486b2fa1926d1ddff0c042a9e03de6b7d0ee3e9ab008f4338bbc9.svg" },
  { id: "shopark", name: "ShopArk", categoryKey: "website", icon: "https://cdn.hoxi.dev/gopanel/appstore/icons/shopark/82337b9d6e171709648f22e9fa25090c1e55109994190359e21425efc1357675.svg" },
  { id: "wordpress", name: "WordPress", categoryKey: "website", icon: "https://cdn.hoxi.dev/gopanel/appstore/icons/wordpress/0d45778b7cb89372dd4710f38874c5b87045a8bbc8aba5bb7f40fbaf5fcb8808.svg" },
  { id: "halo", name: "Halo", categoryKey: "website", icon: "https://cdn.hoxi.dev/gopanel/appstore/icons/halo/e80c413550d1b8683d34853303ee7c1922fc25c6d1276546278e64d8d67c4c00.png" },
  { id: "gitea", name: "Gitea", categoryKey: "dev", icon: "https://cdn.hoxi.dev/gopanel/appstore/icons/gitea/6e2da0b8fbd4e0eec778714f5009361eb0a339967e06d265f3d7d0d50418d7c7.svg" },
  { id: "grafana", name: "Grafana", categoryKey: "ops", icon: "https://cdn.hoxi.dev/gopanel/appstore/icons/grafana/8f32897073ee93594ab2339482ef21ca3767044055da89e2baf9066d25592df7.svg" },
  { id: "n8n", name: "n8n", categoryKey: "ai", icon: "https://cdn.hoxi.dev/gopanel/appstore/icons/n8n/45b282108f60b12df6cba68e3fa633d56970eab4d2ac6b1eef43a60b5ea29af5.svg" },
  { id: "ollama", name: "Ollama", categoryKey: "ai", icon: "https://cdn.hoxi.dev/gopanel/appstore/icons/ollama/c2a14336a00c943cbbe1739d4a9d4146b0606c342fd6876defb6e35f918095bf.svg" },
  { id: "uptime-kuma", name: "Uptime Kuma", categoryKey: "ops", icon: "https://cdn.hoxi.dev/gopanel/appstore/icons/uptime-kuma/f3caa8a8bac253a77fa2ae7e7bc9b062b55a006abd787b111533714152ec744c.svg" }
];

export { FEATURED_ECOSYSTEM_APPS as F, SHOWCASE_SCENES as S, SHOWCASE_VIDEOS as a, resolveShowcaseVideoSources as b, resolveShowcaseOgImageUrl as c, resolveShowcaseImageUrl as r };
//# sourceMappingURL=showcase-media-CJICZkOz.mjs.map
