import { defineComponent, computed, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate } from 'vue/server-renderer';
import { u as useProductPricing } from './useProductPricing-zZlkxtKu.mjs';
import { u as useCurrencyFormat } from './useCurrencyFormat-Gk700AhJ.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ProductPrice",
  __ssrInlineRender: true,
  props: {
    product: {},
    quantity: { default: 1 },
    discountRate: { default: 1 }
  },
  setup(__props) {
    const props = __props;
    const { productQuote } = useProductPricing();
    const { formatCurrencyAmount } = useCurrencyFormat();
    const quote = computed(() => productQuote(props.product, props.quantity, props.discountRate));
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<span${ssrRenderAttrs(_attrs)}>${ssrInterpolate(unref(formatCurrencyAmount)(unref(quote).amount, unref(quote).currency))} `);
      if (unref(quote).originalPrice) {
        _push(`<span class="ml-2 text-[0.6em] font-normal text-gray-500 line-through">${ssrInterpolate(unref(formatCurrencyAmount)(unref(quote).originalPrice * __props.quantity, unref(quote).currency))}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</span>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ProductPrice.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_3 = Object.assign(_sfc_main, { __name: "ProductPrice" });

export { __nuxt_component_3 as _ };
//# sourceMappingURL=ProductPrice-eWiFuHLn.mjs.map
