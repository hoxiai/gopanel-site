import { iE as getErrorRequestId } from '../nitro/nitro.mjs';
import { ai as useRouter, j as useAppConfig, ba as useRequestEvent, d as useSettings, bg as createError, bh as useRuntimeConfig } from './server.mjs';

const usePageFailureLog = () => {
  const router = useRouter();
  const config = useRuntimeConfig();
  const version = useAppConfig().appVersion;
  const event = useRequestEvent();
  const { getSetting } = useSettings();
  return (kind, statusCode = 503, error) => {
    console.error("[page-load]", {
      kind,
      statusCode,
      path: router.currentRoute.value.path,
      theme: String(config.public.apayActiveTheme || config.public.devTheme || getSetting("active_theme") || "core"),
      buildId: config.app.buildId,
      version,
      requestId: getErrorRequestId(error) || (event == null ? void 0 : event.context.requestId)
    });
    if (event && error) {
      event.captureError(createError({ statusCode, message: `Page ${kind} failed`, cause: error }), { tags: ["page-load", kind] });
    }
  };
};

export { usePageFailureLog as u };
//# sourceMappingURL=usePageFailureLog-CCJ-2hvv.mjs.map
