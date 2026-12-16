import { en } from "./en";
import { ur } from "./ur";
import type { Dictionary, Locale } from "./types";

export type { Dictionary, Locale };

const dictionaries: Record<Locale, Dictionary> = {
  en,
  ur,
};

export const DEFAULT_LOCALE: Locale = "en";

export const getDictionary = (locale: Locale = DEFAULT_LOCALE): Dictionary => {
  return dictionaries[locale] ?? dictionaries.en;
};
