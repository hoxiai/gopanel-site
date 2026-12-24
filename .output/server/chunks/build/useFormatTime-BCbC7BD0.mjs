import { d as useSettings, ak as useNuxtApp } from './server.mjs';
import { unref } from 'vue';

const useFormatTime = () => {
  const { getSetting } = useSettings();
  const nuxtApp = useNuxtApp();
  const getTimezone = () => getSetting("timezone", "Asia/Shanghai") || "Asia/Shanghai";
  const getLocale = () => {
    var _a;
    return unref((_a = nuxtApp.$i18n) == null ? void 0 : _a.locale) === "en" ? "en-US" : "zh-CN";
  };
  const fmt = (value, opts) => {
    if (value === null || value === void 0 || value === "") return "-";
    const d = value instanceof Date ? value : new Date(value);
    if (isNaN(d.getTime())) return "-";
    try {
      return new Intl.DateTimeFormat(getLocale(), { timeZone: getTimezone(), ...opts }).format(d);
    } catch {
      return new Intl.DateTimeFormat(getLocale(), { timeZone: "UTC", ...opts }).format(d);
    }
  };
  const formatDateTime = (value) => fmt(value, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });
  const formatDate = (value) => fmt(value, { year: "numeric", month: "2-digit", day: "2-digit" });
  const format = (value, opts) => fmt(value, opts);
  const parseDateTimeInTimezone = (value) => {
    const str = String(value != null ? value : "").trim();
    if (!str) return "";
    if (/(?:Z|[+-]\d{2}:?\d{2})$/i.test(str)) {
      const d = new Date(str);
      return isNaN(d.getTime()) ? "" : d.toISOString();
    }
    const match = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2}))?$/.exec(str);
    if (!match) {
      const d = new Date(str);
      return isNaN(d.getTime()) ? "" : d.toISOString();
    }
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const hour = Number(match[4]);
    const minute = Number(match[5]);
    const second = Number(match[6] || 0);
    const wallUtcMs = Date.UTC(year, month - 1, day, hour, minute, second);
    const tz = getTimezone();
    const getOffsetMs = (utcMs) => {
      try {
        const parts = new Intl.DateTimeFormat("en-CA", {
          timeZone: tz,
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hourCycle: "h23"
        }).formatToParts(new Date(utcMs));
        const pick = (type) => {
          var _a;
          return Number(((_a = parts.find((p) => p.type === type)) == null ? void 0 : _a.value) || 0);
        };
        const zonedWallMs = Date.UTC(pick("year"), pick("month") - 1, pick("day"), pick("hour"), pick("minute"), pick("second"));
        return zonedWallMs - utcMs;
      } catch {
        return 0;
      }
    };
    const offset1 = getOffsetMs(wallUtcMs);
    const candidate1 = wallUtcMs - offset1;
    const offset2 = getOffsetMs(candidate1);
    return new Date(wallUtcMs - offset2).toISOString();
  };
  return { formatDateTime, formatDate, format, getTimezone, parseDateTimeInTimezone };
};

export { useFormatTime as u };
//# sourceMappingURL=useFormatTime-BCbC7BD0.mjs.map
