import { component$ } from "@builder.io/qwik";
import { LANGUAGES } from "~/i18n/language";
import { t } from "~/i18n/t";
import { useLanguage } from "~/i18n/use-language";
import { UI_COMMON } from "~/types/i18n";
import { LanguageLink } from "./language-link";

const LANGUAGE_NAMES = { en: "English", id: "Bahasa Indonesia" };

export const LanguageSwitch = component$(() => {
  const current = useLanguage();
  return (
    <div class="lang" role="group" aria-label={t(UI_COMMON.LANGUAGE)}>
      {LANGUAGES.map((lang) => (
        <LanguageLink key={lang} lang={lang} current={lang === current}>
          {lang.toUpperCase()}
          <span class="vh"> {LANGUAGE_NAMES[lang]}</span>
        </LanguageLink>
      ))}
    </div>
  );
});
