import { defineComponent, ref, withAsyncContext, computed, resolveDirective, mergeProps, withCtx, createVNode, unref, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, watch, Fragment, renderList, renderSlot, toValue, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrGetDirectiveProps, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderSlot } from 'vue/server-renderer';
import useEmblaCarousel from 'embla-carousel-vue';
import { u as useI18n, $ as useLocalePath, aq as useFetch, bm as useSeoMeta, n as _sfc_main$J, e as _sfc_main$E, aj as __nuxt_component_3$2, b8 as __nuxt_component_0$2, aM as __nuxt_component_0, v as useLocale, j as useAppConfig, k as useComponentUI, X as useForwardProps, r as reactivePick, t as tv, P as Primitive, a as useToast } from './server.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import { _ as __nuxt_component_5 } from './PaymentModal-D-LVCt9_.mjs';
import { useRoute } from 'vue-router';
import { u as useLocalizedProduct } from './useLocalizedProduct-u9BYFs_G.mjs';
import { u as useProductPricing } from './useProductPricing-zZlkxtKu.mjs';
import { u as useCurrencyFormat } from './useCurrencyFormat-Gk700AhJ.mjs';
import { u as usePageResourceState } from './usePageResourceState-D-JSWunS.mjs';
import { a as useProductJsonLd } from './useJsonLd-CxANjFRi.mjs';
import { cW as normalizeGeoKeySpecs, cX as normalizeGeoFaqs, cY as normalizeGeoRelatedLinks } from '../nitro/nitro.mjs';
import 'tailwind-variants';
import '@iconify/vue';
import '@iconify/utils/lib/css/icon';
import 'perfect-debounce';
import '@floating-ui/vue';
import 'aria-hidden';
import '@tanstack/vue-table';
import '@tanstack/vue-virtual';
import '@vue/shared';
import 'framesync';
import 'popmotion';
import 'style-value-types';
import 'tailwindcss/colors';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/plugins';
import 'unhead/utils';
import './PaymentWorkspace-ULzyszQt.mjs';
import './useLocaleRouter-UBdtSMsn.mjs';
import './qrcodeSvg-BjzdfNLt.mjs';
import './usePageFailureLog-CCJ-2hvv.mjs';
import 'drizzle-orm';
import 'node:crypto';
import 'node:zlib';
import '@adonisjs/hash';
import '@adonisjs/hash/drivers/scrypt';
import 'node:http2';
import 'node:fs';
import 'zod';
import 'node:fs/promises';
import 'node:path';
import 'crypto';
import '@nuxthub/blob';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:async_hooks';
import 'postgres';
import 'drizzle-orm/postgres-js';
import 'drizzle-orm/d1';
import 'node:module';
import 'mysql2/promise';
import 'drizzle-orm/mysql2';
import 'drizzle-orm/pg-core';
import 'drizzle-orm/sqlite-core';
import 'drizzle-orm/mysql-core';
import 'maxmind';
import 'node:os';
import 'fs';
import 'path';
import 'node:url';
import '@iconify/utils';
import 'consola';
import 'node:child_process';
import 'process';
import 'buffer';
import 'node:dns/promises';
import 'node:net';

const theme = {
  "slots": {
    "root": "relative focus:outline-none",
    "viewport": "overflow-hidden",
    "container": "flex items-start",
    "item": "min-w-0 shrink-0 basis-full",
    "controls": "",
    "arrows": "",
    "prev": "absolute rounded-full",
    "next": "absolute rounded-full",
    "dots": "absolute inset-x-0 -bottom-7 flex flex-wrap items-center justify-center gap-3",
    "dot": [
      "cursor-pointer size-3 bg-accented rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
      "transition"
    ]
  },
  "variants": {
    "orientation": {
      "vertical": {
        "container": "flex-col -mt-4",
        "item": "pt-4",
        "prev": "top-4 sm:-top-12 left-1/2 -translate-x-1/2 rotate-90 rtl:-rotate-90",
        "next": "bottom-4 sm:-bottom-12 left-1/2 -translate-x-1/2 rotate-90 rtl:-rotate-90"
      },
      "horizontal": {
        "container": "flex-row -ms-4",
        "item": "ps-4",
        "prev": "start-4 sm:-start-12 top-1/2 -translate-y-1/2",
        "next": "end-4 sm:-end-12 top-1/2 -translate-y-1/2"
      }
    },
    "active": {
      "true": {
        "dot": "data-[state=active]:bg-inverted"
      }
    }
  }
};
const _sfc_main$2 = {
  __name: "UCarousel",
  __ssrInlineRender: true,
  props: {
    as: { type: null, required: false },
    prev: { type: Object, required: false },
    prevIcon: { type: null, required: false },
    next: { type: Object, required: false },
    nextIcon: { type: null, required: false },
    arrows: { type: Boolean, required: false, default: false },
    dots: { type: Boolean, required: false, default: false },
    orientation: { type: null, required: false, default: "horizontal" },
    items: { type: Array, required: false },
    autoplay: { type: [Boolean, Object], required: false, default: false },
    autoScroll: { type: [Boolean, Object], required: false, default: false },
    autoHeight: { type: [Boolean, Object], required: false, default: false },
    classNames: { type: [Boolean, Object], required: false, default: false },
    fade: { type: [Boolean, Object], required: false, default: false },
    wheelGestures: { type: [Boolean, Object], required: false, default: false },
    class: { type: null, required: false },
    ui: { type: Object, required: false },
    align: { type: [String, Function], required: false, default: "center" },
    containScroll: { type: [Boolean, String], required: false, default: "trimSnaps" },
    slidesToScroll: { type: [String, Number], required: false, default: 1 },
    dragFree: { type: Boolean, required: false, default: false },
    dragThreshold: { type: Number, required: false, default: 10 },
    inViewThreshold: { type: null, required: false, default: 0 },
    loop: { type: Boolean, required: false, default: false },
    skipSnaps: { type: Boolean, required: false, default: false },
    duration: { type: Number, required: false, default: 25 },
    startIndex: { type: Number, required: false, default: 0 },
    watchDrag: { type: [Boolean, Function], required: false, default: true },
    watchResize: { type: [Boolean, Function], required: false, default: true },
    watchSlides: { type: [Boolean, Function], required: false, default: true },
    watchFocus: { type: [Boolean, Function], required: false, default: true },
    active: { type: Boolean, required: false, default: true },
    breakpoints: { type: Object, required: false, default: () => ({}) }
  },
  emits: ["select"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const props = __props;
    const { dir, t } = useLocale();
    const appConfig = useAppConfig();
    const uiProp = useComponentUI("carousel", props);
    const rootProps = useForwardProps(reactivePick(props, "active", "align", "breakpoints", "containScroll", "dragFree", "dragThreshold", "duration", "inViewThreshold", "loop", "skipSnaps", "slidesToScroll", "startIndex", "watchDrag", "watchResize", "watchSlides", "watchFocus"));
    const prevIcon = computed(() => props.prevIcon || (dir.value === "rtl" ? appConfig.ui.icons.arrowRight : appConfig.ui.icons.arrowLeft));
    const nextIcon = computed(() => props.nextIcon || (dir.value === "rtl" ? appConfig.ui.icons.arrowLeft : appConfig.ui.icons.arrowRight));
    const stopAutoplayOnInteraction = computed(() => {
      var _a;
      if (typeof props.autoplay === "boolean") {
        return true;
      }
      return (_a = props.autoplay.stopOnInteraction) != null ? _a : true;
    });
    const stopAutoScrollOnInteraction = computed(() => {
      var _a;
      if (typeof props.autoScroll === "boolean") {
        return true;
      }
      return (_a = props.autoScroll.stopOnInteraction) != null ? _a : true;
    });
    const ui = computed(() => {
      var _a;
      return tv({ extend: tv(theme), ...((_a = appConfig.ui) == null ? void 0 : _a.carousel) || {} })({
        orientation: props.orientation
      });
    });
    const options = computed(() => ({
      ...props.fade ? { align: "center", containScroll: false } : {},
      ...rootProps.value,
      axis: props.orientation === "horizontal" ? "x" : "y",
      direction: dir.value === "rtl" ? "rtl" : "ltr"
    }));
    const plugins = ref([]);
    async function loadPlugins() {
      const emblaPlugins = [];
      if (props.autoplay) {
        const AutoplayPlugin = await import('embla-carousel-autoplay').then((r) => r.default);
        emblaPlugins.push(AutoplayPlugin(typeof props.autoplay === "boolean" ? {} : props.autoplay));
      }
      if (props.autoScroll) {
        const AutoScrollPlugin = await import('embla-carousel-auto-scroll').then((r) => r.default);
        emblaPlugins.push(AutoScrollPlugin(typeof props.autoScroll === "boolean" ? {} : props.autoScroll));
      }
      if (props.autoHeight) {
        const AutoHeightPlugin = await import('embla-carousel-auto-height').then((r) => r.default);
        emblaPlugins.push(AutoHeightPlugin(typeof props.autoHeight === "boolean" ? {} : props.autoHeight));
      }
      if (props.classNames) {
        const ClassNamesPlugin = await import('embla-carousel-class-names').then((r) => r.default);
        emblaPlugins.push(ClassNamesPlugin(typeof props.classNames === "boolean" ? {} : props.classNames));
      }
      if (props.fade) {
        const FadePlugin = await import('embla-carousel-fade').then((r) => r.default);
        emblaPlugins.push(FadePlugin(typeof props.fade === "boolean" ? {} : props.fade));
      }
      if (props.wheelGestures) {
        const { WheelGesturesPlugin } = await Promise.resolve(import('../_/embla-carousel-wheel-gestures.esm.mjs'));
        emblaPlugins.push(WheelGesturesPlugin(typeof props.wheelGestures === "boolean" ? {} : props.wheelGestures));
      }
      plugins.value = emblaPlugins;
    }
    watch(() => [props.autoplay, props.autoScroll, props.autoHeight, props.classNames, props.fade, props.wheelGestures], async () => {
      var _a;
      await loadPlugins();
      (_a = emblaApi.value) == null ? void 0 : _a.reInit(options.value, plugins.value);
    }, { immediate: true });
    const [emblaRef, emblaApi] = useEmblaCarousel(options, plugins);
    watch(options, () => {
      var _a;
      (_a = emblaApi.value) == null ? void 0 : _a.reInit(options.value, plugins.value);
    }, { flush: "post" });
    function stopOnInteraction() {
      var _a, _b, _c, _d;
      if (stopAutoplayOnInteraction.value) {
        (_b = (_a = emblaApi.value) == null ? void 0 : _a.plugins().autoplay) == null ? void 0 : _b.stop();
      }
      if (stopAutoScrollOnInteraction.value) {
        (_d = (_c = emblaApi.value) == null ? void 0 : _c.plugins().autoScroll) == null ? void 0 : _d.stop();
      }
    }
    function scrollPrev() {
      var _a;
      (_a = emblaApi.value) == null ? void 0 : _a.scrollPrev();
      stopOnInteraction();
    }
    function scrollNext() {
      var _a;
      (_a = emblaApi.value) == null ? void 0 : _a.scrollNext();
      stopOnInteraction();
    }
    function scrollTo(index) {
      var _a;
      (_a = emblaApi.value) == null ? void 0 : _a.scrollTo(index);
    }
    function onKeyDown(event) {
      let prevKey;
      let nextKey;
      if (props.orientation === "horizontal") {
        prevKey = dir.value === "ltr" ? "ArrowLeft" : "ArrowRight";
        nextKey = dir.value === "ltr" ? "ArrowRight" : "ArrowLeft";
      } else {
        prevKey = "ArrowUp";
        nextKey = "ArrowDown";
      }
      if (event.key === prevKey) {
        event.preventDefault();
        scrollPrev();
        return;
      }
      if (event.key === nextKey) {
        event.preventDefault();
        scrollNext();
      }
    }
    const canScrollNext = ref(false);
    const canScrollPrev = ref(false);
    const selectedIndex = ref(0);
    const scrollSnaps = ref([]);
    function isCarouselItem(item) {
      return typeof item === "object" && item !== null;
    }
    __expose({
      emblaRef,
      emblaApi
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      _push(ssrRenderComponent(unref(Primitive), mergeProps({
        as: __props.as,
        role: "region",
        "aria-roledescription": "carousel",
        "data-orientation": __props.orientation,
        tabindex: "0",
        "data-slot": "root",
        class: ui.value.root({ class: [(_a = unref(uiProp)) == null ? void 0 : _a.root, props.class] }),
        onKeydown: onKeyDown
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n;
          if (_push2) {
            _push2(`<div data-slot="viewport" class="${ssrRenderClass(ui.value.viewport({ class: (_a2 = unref(uiProp)) == null ? void 0 : _a2.viewport }))}"${_scopeId}><div data-slot="container" class="${ssrRenderClass(ui.value.container({ class: (_b = unref(uiProp)) == null ? void 0 : _b.container }))}"${_scopeId}><!--[-->`);
            ssrRenderList(__props.items, (item, index) => {
              var _a3, _b2;
              _push2(`<div${ssrRenderAttrs(mergeProps({ key: index }, { ref_for: true }, __props.dots ? { role: "tabpanel" } : { "role": "group", "aria-roledescription": "slide" }, {
                "data-slot": "item",
                class: ui.value.item({ class: [(_a3 = unref(uiProp)) == null ? void 0 : _a3.item, isCarouselItem(item) && ((_b2 = item.ui) == null ? void 0 : _b2.item), isCarouselItem(item) && item.class] })
              }))}${_scopeId}>`);
              ssrRenderSlot(_ctx.$slots, "default", {
                item,
                index
              }, null, _push2, _parent2, _scopeId);
              _push2(`</div>`);
            });
            _push2(`<!--]--></div></div>`);
            if (__props.arrows || __props.dots) {
              _push2(`<div data-slot="controls" class="${ssrRenderClass(ui.value.controls({ class: (_c = unref(uiProp)) == null ? void 0 : _c.controls }))}"${_scopeId}>`);
              if (__props.arrows) {
                _push2(`<div data-slot="arrows" class="${ssrRenderClass(ui.value.arrows({ class: (_d = unref(uiProp)) == null ? void 0 : _d.arrows }))}"${_scopeId}>`);
                _push2(ssrRenderComponent(_sfc_main$E, mergeProps({
                  disabled: !canScrollPrev.value,
                  icon: prevIcon.value,
                  color: "neutral",
                  variant: "outline",
                  "aria-label": unref(t)("carousel.prev")
                }, typeof __props.prev === "object" ? __props.prev : void 0, {
                  "data-slot": "prev",
                  class: ui.value.prev({ class: (_e = unref(uiProp)) == null ? void 0 : _e.prev }),
                  onClick: scrollPrev
                }), null, _parent2, _scopeId));
                _push2(ssrRenderComponent(_sfc_main$E, mergeProps({
                  disabled: !canScrollNext.value,
                  icon: nextIcon.value,
                  color: "neutral",
                  variant: "outline",
                  "aria-label": unref(t)("carousel.next")
                }, typeof __props.next === "object" ? __props.next : void 0, {
                  "data-slot": "next",
                  class: ui.value.next({ class: (_f = unref(uiProp)) == null ? void 0 : _f.next }),
                  onClick: scrollNext
                }), null, _parent2, _scopeId));
                _push2(`</div>`);
              } else {
                _push2(`<!---->`);
              }
              if (__props.dots) {
                _push2(`<div role="tablist"${ssrRenderAttr("aria-label", unref(t)("carousel.dots"))} data-slot="dots" class="${ssrRenderClass(ui.value.dots({ class: (_g = unref(uiProp)) == null ? void 0 : _g.dots }))}"${_scopeId}><!--[-->`);
                ssrRenderList(scrollSnaps.value, (_2, index) => {
                  var _a3;
                  _push2(`<button type="button" role="tab"${ssrRenderAttr("aria-label", unref(t)("carousel.goto", { slide: index + 1 }))}${ssrRenderAttr("aria-selected", selectedIndex.value === index)} data-slot="dot" class="${ssrRenderClass(ui.value.dot({ class: (_a3 = unref(uiProp)) == null ? void 0 : _a3.dot, active: selectedIndex.value === index }))}"${ssrRenderAttr("data-state", selectedIndex.value === index ? "active" : void 0)}${_scopeId}></button>`);
                });
                _push2(`<!--]--></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode("div", {
                ref_key: "emblaRef",
                ref: emblaRef,
                "data-slot": "viewport",
                class: ui.value.viewport({ class: (_h = unref(uiProp)) == null ? void 0 : _h.viewport })
              }, [
                createVNode("div", {
                  "data-slot": "container",
                  class: ui.value.container({ class: (_i = unref(uiProp)) == null ? void 0 : _i.container })
                }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(__props.items, (item, index) => {
                    var _a3, _b2;
                    return openBlock(), createBlock("div", mergeProps({ key: index }, { ref_for: true }, __props.dots ? { role: "tabpanel" } : { "role": "group", "aria-roledescription": "slide" }, {
                      "data-slot": "item",
                      class: ui.value.item({ class: [(_a3 = unref(uiProp)) == null ? void 0 : _a3.item, isCarouselItem(item) && ((_b2 = item.ui) == null ? void 0 : _b2.item), isCarouselItem(item) && item.class] })
                    }), [
                      renderSlot(_ctx.$slots, "default", {
                        item,
                        index
                      })
                    ], 16);
                  }), 128))
                ], 2)
              ], 2),
              __props.arrows || __props.dots ? (openBlock(), createBlock("div", {
                key: 0,
                "data-slot": "controls",
                class: ui.value.controls({ class: (_j = unref(uiProp)) == null ? void 0 : _j.controls })
              }, [
                __props.arrows ? (openBlock(), createBlock("div", {
                  key: 0,
                  "data-slot": "arrows",
                  class: ui.value.arrows({ class: (_k = unref(uiProp)) == null ? void 0 : _k.arrows })
                }, [
                  createVNode(_sfc_main$E, mergeProps({
                    disabled: !canScrollPrev.value,
                    icon: prevIcon.value,
                    color: "neutral",
                    variant: "outline",
                    "aria-label": unref(t)("carousel.prev")
                  }, typeof __props.prev === "object" ? __props.prev : void 0, {
                    "data-slot": "prev",
                    class: ui.value.prev({ class: (_l = unref(uiProp)) == null ? void 0 : _l.prev }),
                    onClick: scrollPrev
                  }), null, 16, ["disabled", "icon", "aria-label", "class"]),
                  createVNode(_sfc_main$E, mergeProps({
                    disabled: !canScrollNext.value,
                    icon: nextIcon.value,
                    color: "neutral",
                    variant: "outline",
                    "aria-label": unref(t)("carousel.next")
                  }, typeof __props.next === "object" ? __props.next : void 0, {
                    "data-slot": "next",
                    class: ui.value.next({ class: (_m = unref(uiProp)) == null ? void 0 : _m.next }),
                    onClick: scrollNext
                  }), null, 16, ["disabled", "icon", "aria-label", "class"])
                ], 2)) : createCommentVNode("", true),
                __props.dots ? (openBlock(), createBlock("div", {
                  key: 1,
                  role: "tablist",
                  "aria-label": unref(t)("carousel.dots"),
                  "data-slot": "dots",
                  class: ui.value.dots({ class: (_n = unref(uiProp)) == null ? void 0 : _n.dots })
                }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(scrollSnaps.value, (_2, index) => {
                    var _a3;
                    return openBlock(), createBlock("button", {
                      key: index,
                      type: "button",
                      role: "tab",
                      "aria-label": unref(t)("carousel.goto", { slide: index + 1 }),
                      "aria-selected": selectedIndex.value === index,
                      "data-slot": "dot",
                      class: ui.value.dot({ class: (_a3 = unref(uiProp)) == null ? void 0 : _a3.dot, active: selectedIndex.value === index }),
                      "data-state": selectedIndex.value === index ? "active" : void 0,
                      onClick: ($event) => scrollTo(index)
                    }, null, 10, ["aria-label", "aria-selected", "data-state", "onClick"]);
                  }), 128))
                ], 10, ["aria-label"])) : createCommentVNode("", true)
              ], 2)) : createCommentVNode("", true)
            ];
          }
        }),
        _: 3
      }, _parent));
    };
  }
};
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../node_modules/@nuxt/ui/dist/runtime/components/Carousel.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
function useLike(options) {
  var _a, _b;
  const count = ref((_a = options.initialCount) != null ? _a : 0);
  const hasLiked = ref((_b = options.initialHasLiked) != null ? _b : false);
  const loading = ref(false);
  const isFetched = ref(false);
  const resolvedType = computed(() => String(toValue(options.targetType) || "").trim().toLowerCase());
  const resolvedId = computed(() => String(toValue(options.targetId) || "").trim());
  const fetchStatus = async () => {
    var _a2;
    if (!resolvedType.value || !resolvedId.value) return;
    loading.value = true;
    try {
      const res = await $fetch("/api/likes", {
        params: {
          targetType: resolvedType.value,
          targetId: resolvedId.value
        }
      });
      if (res == null ? void 0 : res.success) {
        count.value = res.count;
        hasLiked.value = res.hasLiked;
        isFetched.value = true;
      }
    } catch (err) {
      (_a2 = options.onError) == null ? void 0 : _a2.call(options, err);
    } finally {
      loading.value = false;
    }
  };
  const toggle = async () => {
    var _a2, _b2;
    if (!resolvedType.value || !resolvedId.value) return;
    if (loading.value) return;
    loading.value = true;
    const prevCount = count.value;
    const prevHasLiked = hasLiked.value;
    if (hasLiked.value) {
      hasLiked.value = false;
      count.value = Math.max(0, count.value - 1);
    } else {
      hasLiked.value = true;
      count.value = count.value + 1;
    }
    try {
      const res = await $fetch("/api/likes/toggle", {
        method: "POST",
        body: {
          targetType: resolvedType.value,
          targetId: resolvedId.value
        }
      });
      if (res == null ? void 0 : res.success) {
        count.value = res.count;
        hasLiked.value = res.hasLiked;
        (_a2 = options.onSuccess) == null ? void 0 : _a2.call(options, res);
      } else {
        count.value = prevCount;
        hasLiked.value = prevHasLiked;
      }
    } catch (err) {
      count.value = prevCount;
      hasLiked.value = prevHasLiked;
      (_b2 = options.onError) == null ? void 0 : _b2.call(options, err);
    } finally {
      loading.value = false;
    }
  };
  return {
    count,
    hasLiked,
    loading,
    isFetched,
    fetchStatus,
    toggle
  };
}
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "LikeButton",
  __ssrInlineRender: true,
  props: {
    targetType: {},
    targetId: {},
    initialCount: { default: 0 },
    initialHasLiked: { type: Boolean, default: false },
    variant: { default: "button" },
    size: { default: "sm" },
    showCount: { type: Boolean, default: true },
    label: { default: "" },
    autoFetch: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    activeIcon: { default: "ph:heart-fill" },
    inactiveIcon: { default: "ph:heart" },
    ariaLabel: { default: "" }
  },
  emits: ["change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const toast = useToast();
    const { t } = useI18n();
    const isAnimating = ref(false);
    const { count, hasLiked, loading } = useLike({
      targetType: () => props.targetType,
      targetId: () => props.targetId,
      initialCount: props.initialCount,
      initialHasLiked: props.initialHasLiked,
      onSuccess: (data) => {
        emit("change", data);
      },
      onError: (err) => {
        var _a;
        toast.add({
          title: t("common.error"),
          description: ((_a = err == null ? void 0 : err.data) == null ? void 0 : _a.statusMessage) || (err == null ? void 0 : err.message) || t("common.error"),
          color: "red",
          icon: "ph:warning-circle"
        });
      }
    });
    watch(() => props.initialCount, (val) => {
      if (val !== void 0) count.value = val;
    });
    watch(() => props.initialHasLiked, (val) => {
      if (val !== void 0) hasLiked.value = val;
    });
    const formattedCount = computed(() => {
      const num = count.value;
      if (num >= 1e6) return (num / 1e6).toFixed(1).replace(/\.0$/, "") + "M";
      if (num >= 1e3) return (num / 1e3).toFixed(1).replace(/\.0$/, "") + "k";
      return String(num);
    });
    const sizeClasses = computed(() => {
      switch (props.size) {
        case "xs":
          return {
            container: "text-xs px-2 py-0.5 gap-1",
            icon: "w-3.5 h-3.5"
          };
        case "md":
          return {
            container: "text-sm px-4 py-2 gap-2",
            icon: "w-5 h-5"
          };
        case "lg":
          return {
            container: "text-base px-5 py-2.5 gap-2.5",
            icon: "w-6 h-6"
          };
        case "sm":
        default:
          return {
            container: "text-xs sm:text-sm px-3 py-1.5 gap-1.5",
            icon: "w-4 h-4"
          };
      }
    });
    const variantClasses = computed(() => {
      if (props.variant === "icon") {
        return hasLiked.value ? "p-1.5 text-rose-500 hover:text-rose-600 dark:text-rose-400 dark:hover:text-rose-300 transition-colors" : "p-1.5 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 transition-colors";
      }
      if (props.variant === "minimal") {
        return hasLiked.value ? "text-rose-500 dark:text-rose-400 hover:opacity-80 transition-opacity" : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors";
      }
      if (props.variant === "badge") {
        return hasLiked.value ? "bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/50 rounded-full font-medium" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 rounded-full";
      }
      return hasLiked.value ? "bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/30 dark:hover:bg-rose-900/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/60 rounded-lg shadow-sm font-medium" : "bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 rounded-lg shadow-sm";
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UIcon = _sfc_main$J;
      _push(`<button${ssrRenderAttrs(mergeProps({
        type: "button",
        "aria-label": __props.ariaLabel || unref(t)("common.like"),
        disabled: __props.disabled || unref(loading),
        class: ["inline-flex items-center justify-center select-none outline-none transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none", [sizeClasses.value.container, variantClasses.value]]
      }, _attrs))} data-v-f08c92ca>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: unref(hasLiked) ? __props.activeIcon : __props.inactiveIcon,
        class: ["shrink-0 transition-transform duration-200", [
          sizeClasses.value.icon,
          isAnimating.value ? "animate-like-bounce" : "",
          unref(hasLiked) ? "text-rose-500 dark:text-rose-400" : "text-slate-400 dark:text-slate-500"
        ]]
      }, null, _parent));
      ssrRenderSlot(_ctx.$slots, "label", {}, () => {
        if (__props.label) {
          _push(`<span class="font-medium text-xs sm:text-sm" data-v-f08c92ca>${ssrInterpolate(__props.label)}</span>`);
        } else {
          _push(`<!---->`);
        }
      }, _push, _parent);
      if (__props.showCount) {
        _push(`<span class="font-mono text-xs sm:text-sm tabular-nums font-medium" data-v-f08c92ca>${ssrInterpolate(formattedCount.value)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</button>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/LikeButton.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_2 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$1, [["__scopeId", "data-v-f08c92ca"]]), { __name: "LikeButton" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[slug]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { locale, t } = useI18n();
    const localePath = useLocalePath();
    const route = useRoute();
    const slugParam = route.params.slug;
    const routeSlug = String(Array.isArray(slugParam) ? slugParam.at(-1) || "" : slugParam || "");
    const quantity = ref(1);
    const { getLocalizedProduct } = useLocalizedProduct();
    const { productQuote, productAmount, formatProductPrice } = useProductPricing();
    const { formatCurrencyAmount } = useCurrencyFormat();
    const { data: productData, status, error, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      `/api/products/${encodeURIComponent(routeSlug)}`,
      {
        transform: (data) => {
          if (data && typeof data.imageUrls === "string") {
            try {
              data.imageUrls = JSON.parse(data.imageUrls);
            } catch (e) {
              data.imageUrls = [];
            }
          }
          return data;
        }
      },
      "$9o_oWQ69Tr"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    const { pending, requestFailed } = usePageResourceState(productData, status, error);
    const product = computed(() => getLocalizedProduct(productData.value));
    const productKeySpecs = computed(() => {
      var _a, _b;
      return normalizeGeoKeySpecs((_b = (_a = product.value) == null ? void 0 : _a.metaData) == null ? void 0 : _b.keySpecs);
    });
    const productFaqs = computed(() => {
      var _a, _b;
      return normalizeGeoFaqs((_b = (_a = product.value) == null ? void 0 : _a.metaData) == null ? void 0 : _b.faqs);
    });
    const productRelatedLinks = computed(() => {
      var _a, _b;
      return normalizeGeoRelatedLinks((_b = (_a = product.value) == null ? void 0 : _a.metaData) == null ? void 0 : _b.relatedLinks);
    });
    useProductJsonLd("core-product", product);
    const primaryProductImage = computed(() => {
      const item = product.value;
      if (!item) return "";
      if (typeof item.imageUrl === "string" && item.imageUrl.trim()) return item.imageUrl.trim();
      if (Array.isArray(item.imageUrls) && typeof item.imageUrls[0] === "string" && item.imageUrls[0].trim()) {
        return item.imageUrls[0].trim();
      }
      return "";
    });
    useSeoMeta({
      title: () => {
        var _a;
        return ((_a = product.value) == null ? void 0 : _a.name) || (typeof t === "function" ? t("site.core.product.notFound") : "Products");
      },
      description: () => {
        var _a, _b, _c;
        return ((_a = product.value) == null ? void 0 : _a.description) || ((_c = (_b = product.value) == null ? void 0 : _b.metaData) == null ? void 0 : _c.tldr) || "";
      },
      ogTitle: () => {
        var _a;
        return ((_a = product.value) == null ? void 0 : _a.name) || (typeof t === "function" ? t("site.core.product.notFound") : "Products");
      },
      ogDescription: () => {
        var _a, _b, _c;
        return ((_a = product.value) == null ? void 0 : _a.description) || ((_c = (_b = product.value) == null ? void 0 : _b.metaData) == null ? void 0 : _c.tldr) || "";
      },
      ogImage: () => primaryProductImage.value || void 0
    });
    const priceQuote = computed(() => product.value ? productQuote(product.value) : null);
    const originalPrice = computed(() => {
      var _a;
      return (_a = priceQuote.value) == null ? void 0 : _a.originalPrice;
    });
    const volumeDiscounts = computed(() => {
      var _a;
      const meta = (_a = product.value) == null ? void 0 : _a.metaData;
      const list = meta == null ? void 0 : meta.volume_discounts;
      if (!Array.isArray(list)) return [];
      return list.filter((tier) => {
        const q = Number(tier.minQuantity || tier.min_quantity);
        const r = Number(tier.discountRate || tier.discount_rate);
        return Number.isFinite(q) && q > 1 && Number.isFinite(r) && r > 0 && r < 1;
      }).sort((a, b) => Number(a.minQuantity || a.min_quantity) - Number(b.minQuantity || b.min_quantity));
    });
    const currentVolumeDiscount = computed(() => {
      const currentQty = quantity.value;
      let bestRate = 1;
      for (const tier of volumeDiscounts.value) {
        const q = Number(tier.minQuantity || tier.min_quantity);
        const r = Number(tier.discountRate || tier.discount_rate);
        if (currentQty >= q && r < bestRate) {
          bestRate = r;
        }
      }
      return bestRate < 1 ? bestRate : null;
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e, _f;
      const _component_UCarousel = _sfc_main$2;
      const _component_UIcon = _sfc_main$J;
      const _component_LikeButton = __nuxt_component_2;
      const _component_PaymentModal = __nuxt_component_5;
      const _component_UButton = _sfc_main$E;
      const _component_NuxtLink = __nuxt_component_3$2;
      const _component_Icon = __nuxt_component_0$2;
      const _component_PageRequestError = __nuxt_component_0;
      const _directive_motion_fade_visible = resolveDirective("motion-fade-visible");
      const _directive_motion_slide_visible_right = resolveDirective("motion-slide-visible-right");
      if (product.value) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" }, _attrs))}><div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20"><div${ssrRenderAttrs(mergeProps({ class: "space-y-4" }, ssrGetDirectiveProps(_ctx, _directive_motion_fade_visible)))}><div class="aspect-[4/3] rounded-3xl overflow-hidden bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 relative group">`);
        if (product.value.imageUrls && product.value.imageUrls.length > 0) {
          _push(ssrRenderComponent(_component_UCarousel, {
            items: product.value.imageUrls,
            ui: { item: "basis-full" },
            class: "w-full h-full",
            arrows: "",
            indicators: ""
          }, {
            default: withCtx(({ item }, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<img${ssrRenderAttr("src", String(item))}${ssrRenderAttr("alt", product.value.name)} class="w-full h-full object-contain hover:scale-105 transition-transform duration-500 cursor-zoom-in" draggable="false"${_scopeId}>`);
              } else {
                return [
                  createVNode("img", {
                    src: String(item),
                    alt: product.value.name,
                    class: "w-full h-full object-contain hover:scale-105 transition-transform duration-500 cursor-zoom-in",
                    draggable: "false"
                  }, null, 8, ["src", "alt"])
                ];
              }
            }),
            _: 1
          }, _parent));
        } else if (product.value.imageUrl) {
          _push(`<img${ssrRenderAttr("src", product.value.imageUrl)}${ssrRenderAttr("alt", product.value.name)} class="w-full h-full object-contain hover:scale-105 transition-transform duration-500 cursor-zoom-in">`);
        } else {
          _push(`<div class="w-full h-full flex items-center justify-center">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:image",
            class: "w-20 h-20 text-gray-400 dark:text-gray-700"
          }, null, _parent));
          _push(`</div>`);
        }
        _push(`</div></div><div${ssrRenderAttrs(mergeProps({ class: "flex flex-col justify-center" }, ssrGetDirectiveProps(_ctx, _directive_motion_slide_visible_right)))}><div class="flex items-start justify-between gap-4 mb-6"><h1 class="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">${ssrInterpolate(product.value.name)}</h1>`);
        _push(ssrRenderComponent(_component_LikeButton, {
          "target-type": "product",
          "target-id": product.value.slug || product.value.id,
          "initial-count": product.value.likes || 0,
          size: "md",
          variant: "button",
          "auto-fetch": ""
        }, null, _parent));
        _push(`</div><div class="border-l-4 border-purple-500 pl-4 mb-6"><div class="flex items-baseline gap-3 flex-wrap"><div class="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">${ssrInterpolate(unref(formatProductPrice)(product.value, 1, currentVolumeDiscount.value || 1))}</div>`);
        if (originalPrice.value) {
          _push(`<div class="text-xl md:text-2xl text-gray-400 dark:text-gray-500 line-through font-medium">${ssrInterpolate(unref(formatCurrencyAmount)(originalPrice.value, (_a = priceQuote.value) == null ? void 0 : _a.currency))}</div>`);
        } else {
          _push(`<!---->`);
        }
        if (originalPrice.value) {
          _push(`<span class="px-2 py-0.5 rounded text-xs font-bold bg-rose-500/10 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/20 dark:border-rose-500/30">${ssrInterpolate(_ctx.$t("site.core.product.savePercent", { percent: Math.round((1 - (((_b = priceQuote.value) == null ? void 0 : _b.unitPrice) || 0) / originalPrice.value) * 100) }))}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
        if (currentVolumeDiscount.value) {
          _push(`<p class="text-xs text-purple-600 dark:text-purple-400 mt-2 font-medium flex items-center gap-1">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:check-circle-bold",
            class: "w-3.5 h-3.5"
          }, null, _parent));
          _push(` ${ssrInterpolate(_ctx.$t("site.core.product.volumeTierApplied", { discount: Math.round((1 - currentVolumeDiscount.value) * 100) }))}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
        if (volumeDiscounts.value.length > 0) {
          _push(`<div class="mb-6 p-4 rounded-2xl bg-purple-50/80 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-500/20"><div class="text-xs font-semibold uppercase tracking-wider text-purple-700 dark:text-purple-300 mb-2.5 flex items-center gap-1.5">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:tag-bold",
            class: "w-3.5 h-3.5 text-purple-600 dark:text-purple-400"
          }, null, _parent));
          _push(` ${ssrInterpolate(_ctx.$t("site.core.product.volumeDiscountsTitle"))}</div><div class="grid grid-cols-2 sm:grid-cols-3 gap-2"><!--[-->`);
          ssrRenderList(volumeDiscounts.value, (tier) => {
            _push(`<div class="${ssrRenderClass([quantity.value >= (tier.minQuantity || tier.min_quantity) ? "border-purple-500 bg-purple-100 dark:bg-purple-500/15 text-purple-950 dark:text-white font-medium ring-1 ring-purple-500/50" : "border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/60 text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-700", "p-2.5 rounded-xl text-xs border transition-all cursor-pointer"])}"><div class="font-bold text-gray-800 dark:text-gray-200">\u2265 ${ssrInterpolate(tier.minQuantity || tier.min_quantity)} ${ssrInterpolate(_ctx.$t("site.core.product.units"))}</div><div class="text-purple-600 dark:text-purple-400 mt-0.5 font-medium">${ssrInterpolate(unref(formatProductPrice)(product.value, 1, tier.discountRate || tier.discount_rate))} <span class="text-[10px] text-purple-500 dark:text-purple-300/80">(-${ssrInterpolate(Math.round((1 - (tier.discountRate || tier.discount_rate)) * 100))}%)</span></div></div>`);
          });
          _push(`<!--]--></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="flex items-center gap-4 mb-8"><div class="flex items-center border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden bg-white dark:bg-transparent"><button class="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors" aria-label="Decrease quantity">-</button><span class="px-4 py-2 border-x border-gray-200 dark:border-gray-700 font-medium text-gray-900 dark:text-white">${ssrInterpolate(quantity.value)}</span><button class="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors" aria-label="Increase quantity">+</button></div></div>`);
        _push(ssrRenderComponent(_component_PaymentModal, {
          "product-id": product.value.id,
          quantity: quantity.value,
          amount: unref(productAmount)(product.value, quantity.value, currentVolumeDiscount.value || 1)
        }, {
          trigger: withCtx(({ loading, open }, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_UButton, {
                color: "primary",
                size: "xl",
                block: "",
                class: "h-16 text-lg font-bold bg-purple-600 hover:bg-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-shadow text-white",
                onClick: open,
                disabled: loading,
                loading
              }, {
                default: withCtx((_, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(_ctx.$t("site.core.product.buyItNow"))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(_ctx.$t("site.core.product.buyItNow")), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_UButton, {
                  color: "primary",
                  size: "xl",
                  block: "",
                  class: "h-16 text-lg font-bold bg-purple-600 hover:bg-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-shadow text-white",
                  onClick: open,
                  disabled: loading,
                  loading
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(_ctx.$t("site.core.product.buyItNow")), 1)
                  ]),
                  _: 1
                }, 8, ["onClick", "disabled", "loading"])
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<div class="mt-3 flex items-center justify-end"><button type="button" class="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors cursor-pointer">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:chats-teardrop-bold",
          class: "w-4 h-4"
        }, null, _parent));
        _push(`<span>${ssrInterpolate(unref(locale).startsWith("zh") ? "\u54A8\u8BE2\u6B64\u5546\u54C1 / \u6279\u91CF\u5B9A\u5236\u8BE2\u4EF7" : "Ask about this product / Bulk inquiry")}</span></button></div></div></div><div class="mt-24 border-t border-gray-200 dark:border-gray-800 pt-16"><div class="grid grid-cols-1 md:grid-cols-3 gap-12"><div class="md:col-span-2 space-y-8">`);
        if ((_d = (_c = product.value.metaData) == null ? void 0 : _c.plan_features) == null ? void 0 : _d.length) {
          _push(`<div><h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:list-checks-bold",
            class: "w-6 h-6 text-purple-600 dark:text-purple-400"
          }, null, _parent));
          _push(` ${ssrInterpolate(_ctx.$t("site.core.product.features") || "\u529F\u80FD\u4E0E\u6743\u76CA")}</h2><div class="bg-gray-50 dark:bg-[#121214] border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8"><ul class="grid grid-cols-1 sm:grid-cols-2 gap-3.5"><!--[-->`);
          ssrRenderList(product.value.metaData.plan_features, (feature, index) => {
            _push(`<li class="flex items-start gap-3">`);
            _push(ssrRenderComponent(_component_UIcon, {
              name: feature.included ? "ph:check-circle-fill" : "ph:x-circle-fill",
              class: ["w-5 h-5 shrink-0 mt-0.5", feature.included ? "text-purple-600 dark:text-purple-400" : "text-gray-400 dark:text-gray-600"]
            }, null, _parent));
            _push(`<span class="${ssrRenderClass([feature.included ? "text-gray-700 dark:text-gray-200 font-medium" : "text-gray-400 dark:text-gray-500 line-through", "text-sm leading-relaxed"])}">${ssrInterpolate(feature.name)}</span></li>`);
          });
          _push(`<!--]--></ul></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div><h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">${ssrInterpolate(_ctx.$t("site.core.product.description"))}</h2><div class="bg-gray-50 dark:bg-[#121214] border border-gray-200 dark:border-gray-800 rounded-2xl p-8">`);
        if ((_e = product.value.metaData) == null ? void 0 : _e.tldr) {
          _push(`<div class="mb-6 rounded-xl border border-purple-500/20 bg-purple-500/5 px-4 py-3 text-sm font-medium text-gray-800 dark:text-gray-200"><span class="font-bold text-purple-600 dark:text-purple-400 mr-1.5">TL;DR:</span> ${ssrInterpolate(product.value.metaData.tldr)}</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="prose prose-gray dark:prose-invert max-w-none">`);
        if (product.value.description) {
          _push(`<p class="text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">${ssrInterpolate(product.value.description)}</p>`);
        } else if (!product.value.content) {
          _push(`<p class="text-gray-400 dark:text-gray-500 italic text-center py-8">${ssrInterpolate(_ctx.$t("site.core.product.noDescription"))}</p>`);
        } else {
          _push(`<!---->`);
        }
        if (product.value.content) {
          _push(`<div class="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">${(_f = product.value.content) != null ? _f : ""}</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div></div>`);
        if (productKeySpecs.value.length) {
          _push(`<div><h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">${ssrInterpolate(unref(locale).startsWith("zh") ? "\u6838\u5FC3\u53C2\u6570\u89C4\u683C" : "Key Specifications")}</h2><div class="bg-gray-50 dark:bg-[#121214] border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden"><dl class="divide-y divide-gray-200 dark:divide-gray-800"><!--[-->`);
          ssrRenderList(productKeySpecs.value, (spec, idx) => {
            _push(`<div class="grid grid-cols-1 sm:grid-cols-3 gap-2 px-6 py-4 text-sm"><dt class="font-semibold text-gray-600 dark:text-gray-400">${ssrInterpolate(spec.label)}</dt><dd class="sm:col-span-2 text-gray-900 dark:text-white font-medium">${ssrInterpolate(spec.value)}</dd></div>`);
          });
          _push(`<!--]--></dl></div></div>`);
        } else {
          _push(`<!---->`);
        }
        if (productFaqs.value.length) {
          _push(`<div><h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">${ssrInterpolate(unref(locale).startsWith("zh") ? "\u5E38\u89C1\u95EE\u9898 (FAQ)" : "Frequently Asked Questions")}</h2><div class="space-y-3"><!--[-->`);
          ssrRenderList(productFaqs.value, (faq, idx) => {
            _push(`<div class="bg-gray-50 dark:bg-[#121214] border border-gray-200 dark:border-gray-800 rounded-2xl p-6"><h3 class="text-base font-bold text-gray-900 dark:text-white mb-2">${ssrInterpolate(faq.question)}</h3><p class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">${ssrInterpolate(faq.answer)}</p></div>`);
          });
          _push(`<!--]--></div></div>`);
        } else {
          _push(`<!---->`);
        }
        if (productRelatedLinks.value.length) {
          _push(`<div><h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">${ssrInterpolate(unref(locale).startsWith("zh") ? "\u76F8\u5173\u6559\u7A0B\u4E0E\u63A8\u8350\u65B9\u6848" : "Related Guides & Products")}</h2><div class="grid grid-cols-1 sm:grid-cols-2 gap-4"><!--[-->`);
          ssrRenderList(productRelatedLinks.value, (link, idx) => {
            _push(ssrRenderComponent(_component_NuxtLink, {
              key: idx,
              to: link.url.startsWith("/") ? unref(localePath)(link.url) : link.url,
              class: "group bg-gray-50 dark:bg-[#121214] border border-gray-200 dark:border-gray-800 hover:border-purple-500/50 rounded-2xl p-5 flex items-center justify-between gap-3 transition-all"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`<div class="min-w-0"${_scopeId}><div class="text-sm font-bold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 truncate"${_scopeId}>${ssrInterpolate(link.title)}</div>`);
                  if (link.price) {
                    _push2(`<div class="text-xs font-semibold text-purple-600 dark:text-purple-400 mt-1"${_scopeId}>${ssrInterpolate(link.price)}</div>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  _push2(`</div>`);
                  _push2(ssrRenderComponent(_component_UIcon, {
                    name: "ph:arrow-up-right-bold",
                    class: "w-4 h-4 text-gray-400 group-hover:text-purple-500 shrink-0"
                  }, null, _parent2, _scopeId));
                } else {
                  return [
                    createVNode("div", { class: "min-w-0" }, [
                      createVNode("div", { class: "text-sm font-bold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 truncate" }, toDisplayString(link.title), 1),
                      link.price ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "text-xs font-semibold text-purple-600 dark:text-purple-400 mt-1"
                      }, toDisplayString(link.price), 1)) : createCommentVNode("", true)
                    ]),
                    createVNode(_component_UIcon, {
                      name: "ph:arrow-up-right-bold",
                      class: "w-4 h-4 text-gray-400 group-hover:text-purple-500 shrink-0"
                    })
                  ];
                }
              }),
              _: 2
            }, _parent));
          });
          _push(`<!--]--></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div><h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">${ssrInterpolate(_ctx.$t("site.core.product.reviews"))} <span class="text-xs bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2 py-1 rounded-full font-medium">0</span></h2><div class="bg-gray-50 dark:bg-[#121214] border border-gray-200 dark:border-gray-800 rounded-2xl p-8 flex flex-col items-center text-center"><p class="text-gray-500 dark:text-gray-400 mb-6">${ssrInterpolate(_ctx.$t("site.core.product.noReviews"))}</p>`);
        _push(ssrRenderComponent(_component_UButton, {
          color: "neutral",
          variant: "solid",
          class: "rounded-full px-6 bg-gray-900 text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
        }, {
          trailing: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, { name: "ph:arrow-right" }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_Icon, { name: "ph:arrow-right" })
              ];
            }
          }),
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("site.core.product.writeReview"))} `);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("site.core.product.writeReview")) + " ", 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div></div></div></div>`);
      } else if (unref(pending)) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex justify-center py-32" }, _attrs))}>`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:spinner-gap-bold",
          class: "w-8 h-8 animate-spin text-purple-500"
        }, null, _parent));
        _push(`</div>`);
      } else if (unref(requestFailed)) {
        _push(ssrRenderComponent(_component_PageRequestError, mergeProps({ retry: unref(refresh) }, _attrs), null, _parent));
      } else {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "text-center py-32" }, _attrs))}><h1 class="text-2xl font-bold text-gray-500 dark:text-gray-400">${ssrInterpolate(_ctx.$t("site.core.product.notFound"))}</h1></div>`);
      }
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("core/pages/products/[slug].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_slug_-fXVbeUCG.mjs.map
