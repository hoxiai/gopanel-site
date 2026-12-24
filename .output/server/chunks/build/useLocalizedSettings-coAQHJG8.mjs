import { iy as resolveLocalizedSetting } from '../nitro/nitro.mjs';
import { d as useSettings, u as useI18n } from './server.mjs';

const useLocalizedSettings = () => {
  const { settings } = useSettings();
  const { locale } = useI18n();
  const getLocalizedSetting = (key, defaultValue = "") => {
    return resolveLocalizedSetting(settings.value, key, locale.value, defaultValue);
  };
  return {
    getLocalizedSetting
  };
};

export { useLocalizedSettings as u };
//# sourceMappingURL=useLocalizedSettings-coAQHJG8.mjs.map
