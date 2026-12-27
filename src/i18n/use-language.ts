import {
  $,
  createContextId,
  isBrowser,
  type Signal,
  useContext,
  useContextProvider,
  useSignal,
  useTask$,
} from "@builder.io/qwik";
import { homeUrl, isHome, type Language } from "./language";
import { currentLanguage, loadLanguage } from "./t";

const LanguageContext = createContextId<Signal<Language>>("zherani.language");

export function useLanguageProvider() {
  const language = useSignal<Language>(currentLanguage());
  useContextProvider(LanguageContext, language);
}

/**
 * The language, as the key of a page's outer Fragment: a switch then draws the
 * whole page again. Without the key Qwik only patches it, and leaves attributes
 * such as aria-label and alt in the old language.
 */
export const useLanguage = () => useContext(LanguageContext).value;

/** The part of the page being read, to put it back in the same place. */
function readingPlace() {
  const blocks = [
    ...document.querySelectorAll<HTMLElement>("main section[id], main div[id]"),
  ];
  const block = blocks
    .filter((el) => el.getBoundingClientRect().top < 120)
    .pop();
  return { id: block?.id, top: block?.getBoundingClientRect().top ?? 0 };
}

/** Loads the visible app screens first, so no phone is empty for a moment. */
function loadVisibleScreens(lang: Language) {
  const loads = [...document.images]
    .filter((img) => {
      const { top, bottom } = img.getBoundingClientRect();
      return img.src.includes("/imgs/app/") && bottom > 0 && top < innerHeight;
    })
    .map((img) => {
      const next = new Image();
      next.sizes = img.sizes;
      next.srcset = img.srcset.replace(/app\/\w+\//g, `app/${lang}/`);
      return next.decode().catch(() => {});
    });
  const limit = new Promise((done) => setTimeout(done, 1000));
  return Promise.race([Promise.all(loads), limit]);
}

/** Changes the language without reloading the page. */
export function useSwitchLanguage() {
  const language = useContext(LanguageContext);
  return $(async (lang: Language) => {
    if (lang === language.value) return;
    await Promise.all([loadLanguage(lang), loadVisibleScreens(lang)]);

    const place = readingPlace();
    const open = [...document.querySelectorAll("details")].map((d) => d.open);
    const old = document.querySelector("main");

    document.cookie = `lang=${lang}; path=/; max-age=31536000; samesite=lax`;
    document.documentElement.lang = lang;
    // Entrances in home.css do not play again.
    document.documentElement.dataset.switched = "";
    if (isHome(location.pathname)) {
      const url = homeUrl(lang) + location.search + location.hash;
      history.replaceState(history.state, "", url);
      document
        .querySelector("link[rel=canonical]")
        ?.setAttribute("href", `https://zherani.my.id${homeUrl(lang)}`);
    }
    language.value = lang;

    // Wait for the new page, then give back what the visitor had.
    for (let i = 0; i < 60 && old?.isConnected; i++) {
      await new Promise(requestAnimationFrame);
    }
    document.querySelectorAll("details").forEach((d, i) => {
      d.open = open[i] ?? false;
      // Fully open at once, or the scroll position below would be off.
      d.getAnimations({ subtree: true }).forEach((a) => a.finish());
    });
    const block = place.id && document.getElementById(place.id);
    if (block) {
      const by = block.getBoundingClientRect().top - place.top;
      scrollBy({ top: by, behavior: "instant" });
    }
    // Phones show only the other language, so focus the one that is there.
    [...document.querySelectorAll<HTMLElement>(".lang a")]
      .sort((a, b) => Number(b.lang === lang) - Number(a.lang === lang))
      .find((a) => a.offsetWidth)
      ?.focus({ preventScroll: true });
  });
}

/** Keeps the tab's title and description in the language of the page. */
export function useHeadTexts(
  read: () => { title: string; description: string },
) {
  const language = useContext(LanguageContext);
  const texts = useSignal(read());
  const now = read();
  if (texts.value.title !== now.title) texts.value = now;
  useTask$(({ track }) => {
    track(language);
    const { title, description } = track(texts);
    if (!isBrowser) return;
    document.title = title;
    document
      .querySelector("meta[name=description]")
      ?.setAttribute("content", description);
  });
}
