function t(o){if(typeof o!="string")return;if(o.startsWith("/api/"))return"anonymous";const i=globalThis.location?.origin;return i&&o.startsWith(`${i}/api/`)?"anonymous":void 0}export{t as c};
