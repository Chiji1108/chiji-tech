export const locales = ["ja", "en"] as const;
export type Locale = (typeof locales)[number];

// Read out after the name of a link that opens in a new tab.
export const newTab: Record<Locale, string> = {
  ja: "別タブで開く",
  en: "opens in a new tab",
};
