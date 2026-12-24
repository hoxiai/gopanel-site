import { computed, toValue } from 'vue';
import { iF as SEO_LOCALE_LANGUAGE, cW as normalizeGeoKeySpecs, cX as normalizeGeoFaqs, iG as parsePostMetaObject, iH as findPostTranslation, iI as htmlToCleanMarkdown, iJ as normalizeIsoDate, iK as resolvePostAvailableLocales } from '../nitro/nitro.mjs';
import { av as useRoute, u as useI18n, d as useSettings, bi as useEffectiveTheme, $ as useLocalePath, br as resolveSiteBrandLogo, bj as resolveSiteBrandName, ak as useNuxtApp, bt as registerJsonLdSource } from './server.mjs';
import { u as useProductPricing } from './useProductPricing-zZlkxtKu.mjs';

const cleanPlainText = (value) => htmlToCleanMarkdown(value).replace(/\s+/g, " ").trim();
const extractRouteSlug = (raw) => {
  if (Array.isArray(raw)) {
    const parts = raw.map((item) => String(item || "").trim()).filter(Boolean);
    return parts.at(-1) || "";
  }
  return String(raw || "").trim();
};
const derivePostAvailableLocales = (item) => {
  if (!item) return void 0;
  return resolvePostAvailableLocales(item.locale, item.metaData);
};
const resolveEntityMeta = (metaData, currentLocale) => {
  const metaObj = parsePostMetaObject(metaData) || {};
  const transObj = findPostTranslation(metaObj, currentLocale);
  if (transObj) {
    return {
      ...metaObj,
      tldr: transObj.tldr || metaObj.tldr,
      keySpecs: Array.isArray(transObj.keySpecs) && transObj.keySpecs.length ? transObj.keySpecs : metaObj.keySpecs,
      faqs: Array.isArray(transObj.faqs) && transObj.faqs.length ? transObj.faqs : metaObj.faqs
    };
  }
  return metaObj;
};
const useJsonLd = (key, nodes, localeAvailability) => {
  const nuxtApp = useNuxtApp();
  const normalized = computed(() => {
    const value = toValue(nodes);
    return (Array.isArray(value) ? value : value ? [value] : []).filter((node) => node && typeof node === "object" && node["@type"]);
  });
  registerJsonLdSource(nuxtApp, key, () => normalized.value, localeAvailability);
};
const useProductJsonLd = (key, product) => {
  const route = useRoute();
  const { locale } = useI18n();
  const { productQuote } = useProductPricing();
  const { settings } = useSettings();
  const effectiveTheme = useEffectiveTheme();
  const localePath = useLocalePath();
  const unlisted = computed(() => {
    const item = toValue(product);
    return (item == null ? void 0 : item.status) === "hidden" || (item == null ? void 0 : item.status) === "inactive" || (item == null ? void 0 : item.isActive) === false;
  });
  useJsonLd(key, computed(() => {
    var _a;
    const item = toValue(product);
    if (!(item == null ? void 0 : item.name) || unlisted.value) return null;
    const slug = String(item.slug || extractRouteSlug(route.params.slug) || "");
    const path = localePath(`/products/${slug}`);
    const rawFallbackImage = resolveSiteBrandLogo(settings.value, locale.value, effectiveTheme.value).trim();
    const fallbackImage = !/[<>\s]/.test(rawFallbackImage) && (/^https?:\/\//i.test(rawFallbackImage) || rawFallbackImage.startsWith("/")) ? rawFallbackImage : "";
    const images = [
      item.imageUrl,
      ...Array.isArray(item.images) ? item.images : [],
      ...Array.isArray(item.imageUrls) ? item.imageUrls : [],
      ...fallbackImage ? [fallbackImage] : []
    ].map((value) => String(value || "").trim()).filter(Boolean);
    const uniqueImages = [...new Set(images)];
    const name = String(item.name);
    const quote = productQuote({ price: item.price, metaData: item.metaData });
    const inLanguage = SEO_LOCALE_LANGUAGE[locale.value] || locale.value;
    const meta = resolveEntityMeta(item.metaData, locale.value);
    const rawStock = (_a = item.stock) != null ? _a : item.type === "key" ? void 0 : meta.stock;
    const stock = typeof rawStock === "number" || typeof rawStock === "string" && rawStock.trim() ? Number(rawStock) : NaN;
    const availability = !Number.isFinite(stock) || stock < 0 ? void 0 : stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock";
    const keySpecs = normalizeGeoKeySpecs(meta.keySpecs);
    const faqs = normalizeGeoFaqs(meta.faqs);
    const description = String(meta.tldr || item.description || item.content || "").replace(/<[^>]+>/g, " ").trim() || void 0;
    const isSoftware = meta.schemaType === "SoftwareApplication" || ["subscription", "saas", "software"].includes(String(item.type || "").toLowerCase());
    const siteName = resolveSiteBrandName(settings.value, locale.value, effectiveTheme.value, "APay");
    const primaryNode = isSoftware ? {
      "@type": "SoftwareApplication",
      "@id": `${path}#software`,
      url: path,
      name,
      description,
      applicationCategory: cleanPlainText(meta.applicationCategory) || "BusinessApplication",
      operatingSystem: cleanPlainText(meta.operatingSystem) || "Web",
      image: uniqueImages.length ? uniqueImages : void 0,
      inLanguage,
      offers: {
        "@type": "Offer",
        url: path,
        price: quote.amount,
        priceCurrency: quote.currency,
        availability
      }
    } : {
      "@type": "Product",
      "@id": `${path}#product`,
      name,
      description,
      image: uniqueImages.length ? uniqueImages : void 0,
      brand: { "@type": "Brand", name: siteName },
      ...keySpecs.length ? {
        additionalProperty: keySpecs.map((spec) => ({
          "@type": "PropertyValue",
          name: spec.label,
          value: spec.value
        }))
      } : {},
      offers: {
        "@type": "Offer",
        url: path,
        price: quote.amount,
        priceCurrency: quote.currency,
        availability
      }
    };
    const nodes = [
      primaryNode,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: siteName, item: localePath("/") },
          { "@type": "ListItem", position: 2, name, item: path }
        ]
      }
    ];
    if (faqs.length) {
      nodes.push({
        "@type": "FAQPage",
        "@id": `${path}#faq`,
        inLanguage,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer
          }
        }))
      });
    }
    return nodes;
  }), { path: () => route.path, read: () => unlisted.value ? [] : void 0 });
};
const useBlogPostingJsonLd = (key, post, availableLocales) => {
  const route = useRoute();
  const { locale } = useI18n();
  const { settings } = useSettings();
  const effectiveTheme = useEffectiveTheme();
  const localePath = useLocalePath();
  const localeReader = (() => derivePostAvailableLocales(toValue(post)));
  useJsonLd(key, computed(() => {
    const item = toValue(post);
    if (!(item == null ? void 0 : item.title)) return null;
    const slug = String(item.slug || extractRouteSlug(route.params.slug) || "");
    const path = localePath(`/blog/${slug}`);
    const title = String(item.title);
    const inLanguage = SEO_LOCALE_LANGUAGE[locale.value] || locale.value;
    const meta = resolveEntityMeta(item.metaData, locale.value);
    const description = cleanPlainText(meta.tldr || item.description);
    const articleBody = cleanPlainText(item.content).slice(0, 600);
    const faqs = normalizeGeoFaqs(meta.faqs);
    const authorName = cleanPlainText(meta.author);
    const blogListLabel = cleanPlainText(meta.blogListLabel) || (locale.value.startsWith("zh") ? "\u535A\u5BA2" : "Blog");
    const datePublished = normalizeIsoDate(item.createdAt);
    const dateModified = normalizeIsoDate(item.updatedAt) || datePublished;
    const nodes = [
      {
        "@type": "BlogPosting",
        "@id": `${path}#article`,
        headline: title,
        description: description || void 0,
        articleBody: articleBody || void 0,
        image: item.imageUrl || void 0,
        datePublished: datePublished || void 0,
        dateModified: dateModified || void 0,
        ...authorName ? { author: { "@type": "Person", name: authorName } } : {},
        inLanguage,
        mainEntityOfPage: path
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: resolveSiteBrandName(settings.value, locale.value, effectiveTheme.value, "APay"), item: localePath("/") },
          { "@type": "ListItem", position: 2, name: blogListLabel, item: localePath("/blog") },
          { "@type": "ListItem", position: 3, name: title, item: path }
        ]
      }
    ];
    if (faqs.length) {
      nodes.push({
        "@type": "FAQPage",
        "@id": `${path}#faq`,
        inLanguage,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer
          }
        }))
      });
    }
    return nodes;
  }), { path: () => route.path, read: localeReader });
};
const useFaqPageJsonLd = (key, items) => {
  const route = useRoute();
  const { locale } = useI18n();
  useJsonLd(key, computed(() => {
    const rawItems = toValue(items);
    if (!Array.isArray(rawItems) || !rawItems.length) return null;
    const questions = rawItems.flatMap((entry) => {
      var _a, _b;
      if (!entry || typeof entry !== "object") return [];
      const name = cleanPlainText((_a = entry.question) != null ? _a : entry.q);
      const text = cleanPlainText((_b = entry.answer) != null ? _b : entry.a);
      if (!name || !text) return [];
      return [{
        "@type": "Question",
        name,
        acceptedAnswer: {
          "@type": "Answer",
          text
        }
      }];
    });
    if (!questions.length) return null;
    return [{
      "@type": "FAQPage",
      "@id": `${route.path}#faq`,
      inLanguage: SEO_LOCALE_LANGUAGE[locale.value] || locale.value,
      mainEntity: questions
    }];
  }));
};

export { useProductJsonLd as a, useJsonLd as b, useBlogPostingJsonLd as c, useFaqPageJsonLd as u };
//# sourceMappingURL=useJsonLd-CxANjFRi.mjs.map
