import { ir as createPricingContext, gB as quoteProductPrice } from '../nitro/nitro.mjs';
import { u as useI18n, d as useSettings } from './server.mjs';
import { u as useCurrencyFormat } from './useCurrencyFormat-Gk700AhJ.mjs';
import { computed } from 'vue';

const useProductPricing = () => {
  const { locale } = useI18n();
  const { getSetting } = useSettings();
  const { formatCurrencyAmount } = useCurrencyFormat();
  const context = computed(() => createPricingContext(getSetting("currency", "USD"), getSetting("locale_currency_bindings", "{}")));
  const productQuote = (product, quantity = 1, discountRate = 1) => quoteProductPrice(product, locale.value, context.value, quantity, discountRate);
  const productAmount = (product, quantity = 1, discountRate = 1) => productQuote(product, quantity, discountRate).amount;
  const productCurrency = (product) => productQuote(product).currency;
  const formatProductPrice = (product, quantity = 1, discountRate = 1) => {
    const quote = productQuote(product, quantity, discountRate);
    return formatCurrencyAmount(quote.amount, quote.currency);
  };
  return { context, productQuote, productAmount, productCurrency, formatProductPrice };
};

export { useProductPricing as u };
//# sourceMappingURL=useProductPricing-zZlkxtKu.mjs.map
