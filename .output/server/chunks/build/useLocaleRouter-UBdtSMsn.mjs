import { $ as useLocalePath, a0 as navigateTo } from './server.mjs';

const useLocaleRouter = () => {
  const resolveLocalePath = useLocalePath();
  const localePath = (target, locale) => {
    const normalizedLocale = typeof locale === "string" ? locale.trim() : "";
    if (typeof target === "string") {
      const normalizedPath = target.startsWith("/") ? target : `/${target}`;
      return normalizedLocale ? resolveLocalePath(normalizedPath, normalizedLocale) : resolveLocalePath(normalizedPath);
    }
    if (target && typeof target === "object" && typeof target.path === "string") {
      const normalizedPath = target.path.startsWith("/") ? target.path : `/${target.path}`;
      return normalizedLocale ? resolveLocalePath({ ...target, path: normalizedPath }, normalizedLocale) : resolveLocalePath({ ...target, path: normalizedPath });
    }
    return normalizedLocale ? resolveLocalePath(target, normalizedLocale) : resolveLocalePath(target);
  };
  const localePush = (target, locale) => {
    return navigateTo(localePath(target, locale));
  };
  return {
    localePush,
    localePath
  };
};

export { useLocaleRouter as u };
//# sourceMappingURL=useLocaleRouter-UBdtSMsn.mjs.map
