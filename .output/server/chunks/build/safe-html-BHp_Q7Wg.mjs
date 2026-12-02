const DANGEROUS_TAG_BLOCK_RE = /<(script|style|iframe|object|embed|applet|form|meta|link|base|template|svg|math)\b[^>]*>[\s\S]*?<\/\1\s*>/gi;
const DANGEROUS_OPEN_OR_SELF_CLOSING_RE = /<\/?(script|style|iframe|object|embed|applet|form|input|button|textarea|select|meta|link|base|template|svg|math)(?=[\s/>]|$)[^>]*>?/gi;
const HTML_OPEN_TAG_RE = /<([a-z][a-z0-9:-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/gi;
const URI_ATTR_NAMES = /* @__PURE__ */ new Set(["href", "src", "xlink:href", "action", "formaction", "poster", "background"]);
const ALLOWED_URI_SCHEMES = /* @__PURE__ */ new Set(["http:", "https:", "mailto:", "tel:"]);
function decodeHtmlEntities(raw) {
  const named = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
    colon: ":",
    tab: "	",
    newline: "\n"
  };
  return raw.replace(/&#x([0-9a-f]+);?/gi, (_, hex) => {
    const code = Number.parseInt(hex, 16);
    return Number.isFinite(code) && code >= 0 && code <= 1114111 ? String.fromCodePoint(code) : "";
  }).replace(/&#([0-9]+);?/g, (_, dec) => {
    const code = Number.parseInt(dec, 10);
    return Number.isFinite(code) && code >= 0 && code <= 1114111 ? String.fromCodePoint(code) : "";
  }).replace(/&([a-z]+);?/gi, (full, name) => {
    var _a;
    return (_a = named[name.toLowerCase()]) != null ? _a : full;
  });
}
function isSafeHtmlUri(raw) {
  const normalized = decodeHtmlEntities(raw).replace(/[\u0000-\u0020\u007f]+/g, "");
  if (!normalized) return true;
  if (normalized.startsWith("#") || normalized.startsWith("/") || normalized.startsWith("./") || normalized.startsWith("../")) {
    return true;
  }
  const schemeMatch = normalized.match(/^([a-z][a-z0-9+.-]*:)/i);
  if (!schemeMatch) {
    return !normalized.includes(":");
  }
  return ALLOWED_URI_SCHEMES.has(schemeMatch[1].toLowerCase());
}
function sanitizeTagAttributes(rawAttrs) {
  let i = 0;
  const len = rawAttrs.length;
  const parts = [];
  let selfClosing = false;
  while (i < len) {
    while (i < len && (rawAttrs[i] === "/" || /\s/.test(rawAttrs[i]))) {
      if (rawAttrs[i] === "/") selfClosing = true;
      i++;
    }
    if (i >= len) break;
    selfClosing = false;
    const nameStart = i;
    while (i < len && !/[\s=/>]/.test(rawAttrs[i])) i++;
    const name = rawAttrs.slice(nameStart, i);
    if (!name) {
      i++;
      continue;
    }
    while (i < len && /\s/.test(rawAttrs[i])) i++;
    let hasValue = false;
    let value = "";
    if (i < len && rawAttrs[i] === "=") {
      hasValue = true;
      i++;
      while (i < len && /\s/.test(rawAttrs[i])) i++;
      if (i < len && (rawAttrs[i] === '"' || rawAttrs[i] === "'")) {
        const quote = rawAttrs[i];
        i++;
        const valStart = i;
        while (i < len && rawAttrs[i] !== quote) i++;
        value = rawAttrs.slice(valStart, i);
        if (i < len && rawAttrs[i] === quote) i++;
      } else {
        const valStart = i;
        while (i < len && !/[\s>]/.test(rawAttrs[i])) i++;
        value = rawAttrs.slice(valStart, i);
      }
    }
    const lowerName = name.toLowerCase();
    if (lowerName.startsWith("on") || lowerName === "srcdoc") {
      continue;
    }
    if (URI_ATTR_NAMES.has(lowerName) && hasValue) {
      const safeVal = isSafeHtmlUri(value) ? value : "#";
      parts.push(` ${name}="${safeVal.replace(/"/g, "&quot;")}"`);
      continue;
    }
    if (hasValue) {
      parts.push(` ${name}="${value.replace(/"/g, "&quot;")}"`);
    } else {
      parts.push(` ${name}`);
    }
  }
  return parts.join("") + (selfClosing ? " /" : "");
}
const MAX_SANITIZE_PASSES = 16;
function sanitizeHtml(raw) {
  const input = typeof raw === "string" ? raw : "";
  if (!input) return "";
  let out = input;
  let prev = "";
  for (let pass = 0; pass < MAX_SANITIZE_PASSES && out !== prev; pass++) {
    prev = out;
    out = out.replace(DANGEROUS_TAG_BLOCK_RE, "").replace(DANGEROUS_OPEN_OR_SELF_CLOSING_RE, "").replace(HTML_OPEN_TAG_RE, (_full, tagName, rawAttrs) => {
      return `<${tagName}${sanitizeTagAttributes(rawAttrs)}>`;
    });
  }
  return out;
}
function safeExternalUrl(raw) {
  const text = typeof raw === "string" ? raw.trim() : "";
  if (!text) return "";
  try {
    const parsed = new URL(text);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
  } catch {
  }
  return "";
}
function buildLocalInitialsAvatar(label) {
  const clean = (label || "GP").trim();
  const initials = clean.slice(0, 2).toUpperCase().replace(/[<>&"']/g, "") || "GP";
  let hash = 0;
  for (let i = 0; i < clean.length; i++) {
    hash = (hash << 5) - hash + clean.charCodeAt(i) | 0;
  }
  const palette = ["#2563eb", "#0284c7", "#4f46e5", "#0d9488", "#7c3aed", "#059669"];
  const bg = palette[Math.abs(hash) % palette.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="32" fill="${bg}"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="-apple-system,BlinkMacSystemFont,sans-serif" font-size="24" font-weight="700">${initials}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export { sanitizeHtml as a, buildLocalInitialsAvatar as b, safeExternalUrl as s };
//# sourceMappingURL=safe-html-BHp_Q7Wg.mjs.map
