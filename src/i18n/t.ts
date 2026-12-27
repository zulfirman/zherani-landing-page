import { getLocale } from "@builder.io/qwik";
import en from "./en/translation.json";
import id from "./id/translation.json";
import { normalizeSupportedLanguage, type Language } from "./language";

type Texts = Record<string, Record<string, string>>;

// The server has both languages. The browser starts with none, because the page
// arrives drawn, and loads one when the visitor switches to it.
const texts: Partial<Record<Language, Texts>> = import.meta.env.SSR
  ? { en: en.ui, id: id.ui }
  : {};
let switchedTo: Language | undefined;

/** The language of this request, or the one the visitor switched to. */
export const currentLanguage = () =>
  switchedTo ?? normalizeSupportedLanguage(getLocale("en")) ?? "en";

/** In the browser only: makes t() answer in this language from now on. */
export async function loadLanguage(lang: Language) {
  texts[lang] ??= (
    lang === "id"
      ? await import("./id/translation.json")
      : await import("./en/translation.json")
  ).default.ui;
  switchedTo = lang;
}

/**
 * The text of a key from ~/types/i18n, with {{name}} filled in. Call it while
 * rendering, inside a page wrapped in <Fragment key={useLanguage()}>.
 */
export function t(key: string, vars: Record<string, string | number> = {}) {
  const [, ns, name] = key.split(".");
  return texts[currentLanguage()]![ns][name].replace(
    /{{(\w+)}}/g,
    (_, name: string) => String(vars[name] ?? ""),
  );
}
