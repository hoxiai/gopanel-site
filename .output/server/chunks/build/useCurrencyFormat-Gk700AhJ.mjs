import { u as useI18n } from './server.mjs';

const normalizeCurrencyCode = (value) => {
  const currency = String(value || "").trim().toUpperCase();
  return /^[A-Z]{3}$/.test(currency) ? currency : "USD";
};
const useCurrencyFormat = () => {
  const { locale } = useI18n();
  const formatCurrencyAmount = (amountValue, currencyValue) => {
    const amount = Number(amountValue || 0);
    const currency = normalizeCurrencyCode(currencyValue);
    try {
      return new Intl.NumberFormat(locale.value, {
        style: "currency",
        currency
      }).format(Number.isFinite(amount) ? amount : 0);
    } catch {
      return `${currency} ${(Number.isFinite(amount) ? amount : 0).toFixed(2)}`;
    }
  };
  const formatCurrencyTotals = (values, emptyCurrency) => {
    if (!Array.isArray(values) || values.length === 0) {
      return emptyCurrency ? formatCurrencyAmount(0, emptyCurrency) : "\u2014";
    }
    return values.filter((item) => item && typeof item === "object").map((item) => formatCurrencyAmount(item.amount, item.currency)).join(" + ");
  };
  return { formatCurrencyAmount, formatCurrencyTotals };
};

export { useCurrencyFormat as u };
//# sourceMappingURL=useCurrencyFormat-Gk700AhJ.mjs.map
