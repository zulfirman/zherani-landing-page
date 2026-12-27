import { component$, Fragment, useStyles$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { LanguageBar } from "~/components/ui/language-bar";
import { SITE_URL, screenFiles } from "~/components/ui/ui";
import type { Language } from "~/i18n/language";
import { currentLanguage, t } from "~/i18n/t";
import { useHeadTexts, useLanguage } from "~/i18n/use-language";
import home from "~/styles/home.css?inline";
import { UI_COMMON, UI_META } from "~/types/i18n";
import { Faq } from "./faq";
import { Hero } from "./hero";
import { NextMonth } from "./next-month";
import { Cast, Price, Reviews } from "./sections";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { Story } from "./story";

// The mascots and the over-budget bar hold still until on screen, then play once.
const PLAY_ON_SCREEN = `(function(){
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.remove('sk-paused');io.unobserve(e.target)}})},{threshold:.4});
document.querySelectorAll('.mas,.ask').forEach(function(m){if(!m.hidden){m.classList.add('sk-paused');io.observe(m)}});
})()`;

export const HomePage = component$<{ offer: Language | null }>((props) => {
  useStyles$(home);
  const language = useLanguage();
  useHeadTexts(() => ({
    title: t(UI_META.HOME_TITLE),
    description: t(UI_META.HOME_DESCRIPTION),
  }));
  return (
    <Fragment key={language}>
      <a class="skip" href="#main">
        {t(UI_COMMON.SKIP)}
      </a>
      {props.offer && props.offer !== language && (
        <LanguageBar lang={props.offer} />
      )}
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Story />
        <Cast />
        <Reviews />
        <Price />
        <Faq />
        <NextMonth />
      </main>
      <SiteFooter />
      <script dangerouslySetInnerHTML={PLAY_ON_SCREEN} />
    </Fragment>
  );
});

export const homeHead: DocumentHead = () => {
  const lang = currentLanguage();
  const title = t(UI_META.HOME_TITLE);
  const description = t(UI_META.HOME_DESCRIPTION);
  const screen = screenFiles("history");
  const image = `${SITE_URL}/imgs/og-${lang}.png`;
  return {
    title,
    meta: [
      { name: "description", content: description },
      { name: "keywords", content: t(UI_META.HOME_KEYWORDS) },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: lang === "id" ? "id_ID" : "en_US" },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1024" },
      { property: "og:image:height", content: "500" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: image },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [
      { rel: "alternate", hreflang: "en", href: `${SITE_URL}/` },
      { rel: "alternate", hreflang: "id", href: `${SITE_URL}/id/` },
      { rel: "alternate", hreflang: "x-default", href: `${SITE_URL}/` },
      {
        rel: "preload",
        href: screen.src,
        as: "image",
        type: "image/webp",
        imagesrcset: screen.srcset,
        imagesizes: screen.sizes,
      },
    ],
  };
};
