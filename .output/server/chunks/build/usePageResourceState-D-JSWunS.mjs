import { computed, watch } from 'vue';
import { ba as useRequestEvent, bu as getPageResourceState, az as useHead, ak as useNuxtApp, aB as setResponseStatus, bv as getPageErrorStatus } from './server.mjs';
import { u as usePageFailureLog } from './usePageFailureLog-CCJ-2hvv.mjs';

const usePageResourceState = (data, status, error) => {
  const event = useRequestEvent();
  const logFailure = usePageFailureLog();
  const state = computed(() => getPageResourceState(status.value, data.value, error.value));
  useHead(() => state.value === "ready" ? {} : {
    meta: [{ name: "robots", content: "noindex,follow" }]
  });
  let lastAppliedStatus = 0;
  const applyResourceState = (value) => {
    if (value === "not-found") {
      if (event && lastAppliedStatus !== 404) {
        lastAppliedStatus = 404;
        setResponseStatus(event, 404);
      }
    } else if (value === "failed") {
      const statusCode = getPageErrorStatus(error.value);
      const httpStatus = statusCode >= 500 ? 503 : statusCode;
      if (lastAppliedStatus !== httpStatus) {
        lastAppliedStatus = httpStatus;
        if (event) setResponseStatus(event, httpStatus);
        logFailure("resource", statusCode, error.value);
      }
    } else {
      lastAppliedStatus = 0;
    }
  };
  watch(state, (value) => {
    applyResourceState(value);
  }, { immediate: true, flush: "sync" });
  if (event) {
    const nuxtApp = useNuxtApp();
    nuxtApp.hooks.hookOnce("app:rendered", () => {
      applyResourceState(state.value);
    });
  }
  return {
    pending: computed(() => state.value === "loading"),
    requestFailed: computed(() => state.value === "failed")
  };
};

export { usePageResourceState as u };
//# sourceMappingURL=usePageResourceState-D-JSWunS.mjs.map
