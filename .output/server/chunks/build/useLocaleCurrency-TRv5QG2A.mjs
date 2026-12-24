import { computed } from 'vue';
import { u as useI18n, d as useSettings } from './server.mjs';

const normalizeCurrencyCode = (value, fallback = "") => {
  const currency = String(value || "").trim().toUpperCase();
  return /^[A-Z]{3}$/.test(currency) ? currency : fallback;
};
const normalizeLocaleCode = (value) => String(value || "").trim().replace(/_/g, "-").toLowerCase();
const parseBindings = (value) => {
  try {
    const parsed = typeof value === "string" ? JSON.parse(value) : value;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const bindings = {};
    for (const [rawLocale, rawBinding] of Object.entries(parsed)) {
      if (!rawBinding || typeof rawBinding !== "object" || Array.isArray(rawBinding)) continue;
      const locale = normalizeLocaleCode(rawLocale);
      const currency = normalizeCurrencyCode(rawBinding.currency);
      const rate = Number(rawBinding.rate);
      if (locale && currency && Number.isFinite(rate) && rate > 0) {
        bindings[locale] = { currency, rate };
      }
    }
    return bindings;
  } catch {
    return {};
  }
};
const useLocaleCurrency = () => {
  const { locale } = useI18n();
  const { getSetting } = useSettings();
  const baseCurrency = computed(() => normalizeCurrencyCode(getSetting("currency", "USD"), "USD"));
  const bindings = computed(() => parseBindings(getSetting("locale_currency_bindings", "{}")));
  const binding = computed(() => {
    const currentLocale = normalizeLocaleCode(locale.value);
    const language = currentLocale.split("-")[0] || "";
    return bindings.value[currentLocale] || bindings.value[language] || null;
  });
  const currency = computed(() => {
    var _a;
    return ((_a = binding.value) == null ? void 0 : _a.currency) || baseCurrency.value;
  });
  const exchangeRate = computed(() => {
    var _a;
    return currency.value === baseCurrency.value ? 1 : ((_a = binding.value) == null ? void 0 : _a.rate) || 1;
  });
  const convertAmount = (baseAmount) => {
    var _a;
    const amount = Number(baseAmount || 0) * exchangeRate.value;
    let fractionDigits = 2;
    try {
      fractionDigits = (_a = new Intl.NumberFormat(locale.value, {
        style: "currency",
        currency: currency.value
      }).resolvedOptions().maximumFractionDigits) != null ? _a : 2;
    } catch {
    }
    const factor = 10 ** fractionDigits;
    return Math.round((amount + Number.EPSILON) * factor) / factor;
  };
  const formatAmount = (baseAmount) => {
    const amount = convertAmount(baseAmount);
    const isInteger = amount % 1 === 0;
    try {
      return new Intl.NumberFormat(locale.value, {
        style: "currency",
        currency: currency.value,
        minimumFractionDigits: isInteger ? 0 : 2,
        maximumFractionDigits: isInteger ? 0 : 2
      }).format(amount);
    } catch {
      return `${currency.value} ${isInteger ? amount.toString() : amount.toFixed(2)}`;
    }
  };
  return {
    baseCurrency,
    currency,
    exchangeRate,
    convertAmount,
    formatAmount
  };
};

export { useLocaleCurrency as u };
//# sourceMappingURL=useLocaleCurrency-TRv5QG2A.mjs.map
