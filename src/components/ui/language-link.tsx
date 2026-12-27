import { $, component$, Slot, sync$ } from "@builder.io/qwik";
import { useLocation } from "@builder.io/qwik-city";
import { type Language, languageHref } from "~/i18n/language";
import { useSwitchLanguage } from "~/i18n/use-language";

/** Switches in place. Without JavaScript, or in a new tab, it is a plain link. */
export const LanguageLink = component$<{
  lang: Language;
  current?: boolean;
}>(({ lang, current }) => {
  const { url } = useLocation();
  const switchTo = useSwitchLanguage();
  return (
    <a
      href={languageHref(url, lang)}
      lang={lang}
      hreflang={lang}
      rel="nofollow"
      aria-current={current ? "true" : undefined}
      onClick$={[
        sync$((e: MouseEvent) => {
          if (!(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) {
            e.preventDefault();
          }
        }),
        $(async (e: MouseEvent, link: HTMLAnchorElement) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          try {
            await switchTo(lang);
          } catch {
            location.href = link.href;
          }
        }),
      ]}
    >
      <Slot />
    </a>
  );
});
