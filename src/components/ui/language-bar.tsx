import { component$, useSignal } from "@builder.io/qwik";
import { type Language, LANGUAGE_BAR_COOKIE } from "~/i18n/language";
import { LanguageLink } from "./language-link";

// Not in translation.json: a bar is never in the language of its page.
const TEXTS = {
  en: {
    label: "Language suggestion",
    ask: "Prefer English?",
    view: "View in English",
    close: "Close",
  },
  id: {
    label: "Saran bahasa",
    ask: "",
    view: "Lihat dalam Bahasa Indonesia",
    close: "Tutup",
  },
};

/** Offers the page in another language, see offerLanguage for when. */
export const LanguageBar = component$<{ lang: Language }>(({ lang }) => {
  const { label, ask, view, close } = TEXTS[lang];
  const closed = useSignal(false);
  if (closed.value) return null;
  return (
    <aside class="langbar" lang={lang} aria-label={label}>
      {ask && <p>{ask}</p>}
      <LanguageLink lang={lang}>{view}</LanguageLink>
      <button
        type="button"
        aria-label={close}
        onClick$={() => {
          document.cookie = `${LANGUAGE_BAR_COOKIE}=off; path=/; max-age=31536000; samesite=lax`;
          document.querySelector<HTMLElement>(".top .brand")?.focus();
          closed.value = true;
        }}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path
            d="M6 6l12 12M18 6L6 18"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
          />
        </svg>
      </button>
    </aside>
  );
});
