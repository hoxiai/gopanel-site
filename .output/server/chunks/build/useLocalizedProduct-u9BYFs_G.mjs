import { toValue } from 'vue';
import { u as useI18n } from './server.mjs';

const useLocalizedProduct = () => {
  const { locale } = useI18n();
  const getLocalizedProduct = (product) => {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i;
    const rawProduct = toValue(product);
    if (!rawProduct) return null;
    const productCopy = JSON.parse(JSON.stringify(rawProduct));
    if (typeof productCopy.features === "string") {
      try {
        productCopy.features = JSON.parse(productCopy.features);
      } catch (e) {
        productCopy.features = [];
      }
    }
    if (typeof productCopy.metaData === "string") {
      try {
        productCopy.metaData = JSON.parse(productCopy.metaData);
      } catch (e) {
        productCopy.metaData = {};
      }
    }
    const currentLocale = toValue(locale);
    if (!((_b = (_a = productCopy.metaData) == null ? void 0 : _a.translations) == null ? void 0 : _b[currentLocale])) {
      if (typeof ((_c = productCopy.metaData) == null ? void 0 : _c.plan_features) === "string") {
        try {
          productCopy.metaData.plan_features = JSON.parse(productCopy.metaData.plan_features);
        } catch (e) {
        }
      }
      return productCopy;
    }
    const trans = productCopy.metaData.translations[currentLocale];
    let parsedPlanFeatures = trans.plan_features;
    if (!parsedPlanFeatures || Array.isArray(parsedPlanFeatures) && parsedPlanFeatures.length === 0) {
      parsedPlanFeatures = (_d = productCopy.metaData) == null ? void 0 : _d.plan_features;
    }
    if (typeof parsedPlanFeatures === "string") {
      try {
        parsedPlanFeatures = JSON.parse(parsedPlanFeatures);
      } catch (e) {
      }
    }
    return {
      ...productCopy,
      name: trans.name || productCopy.name,
      title: trans.title || productCopy.title,
      description: trans.description || productCopy.description,
      content: trans.content || productCopy.content,
      metaData: {
        ...productCopy.metaData,
        plan_badge: trans.plan_badge || ((_e = productCopy.metaData) == null ? void 0 : _e.plan_badge),
        plan_features: parsedPlanFeatures,
        tldr: trans.tldr || ((_f = productCopy.metaData) == null ? void 0 : _f.tldr),
        keySpecs: Array.isArray(trans.keySpecs) && trans.keySpecs.length ? trans.keySpecs : (_g = productCopy.metaData) == null ? void 0 : _g.keySpecs,
        faqs: Array.isArray(trans.faqs) && trans.faqs.length ? trans.faqs : (_h = productCopy.metaData) == null ? void 0 : _h.faqs,
        relatedLinks: Array.isArray(trans.relatedLinks) && trans.relatedLinks.length ? trans.relatedLinks : (_i = productCopy.metaData) == null ? void 0 : _i.relatedLinks
      }
    };
  };
  return {
    getLocalizedProduct
  };
};

export { useLocalizedProduct as u };
//# sourceMappingURL=useLocalizedProduct-u9BYFs_G.mjs.map
