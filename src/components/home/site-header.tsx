import { component$ } from "@builder.io/qwik";
import { LanguageSwitch } from "~/components/ui/language-switch";
import { PlayButton } from "~/components/ui/ui";
import { t } from "~/i18n/t";
import ImgLogo from "~/media/imgs/logo.webp?jsx";
import { UI_COMMON, UI_NAV } from "~/types/i18n";

export const Brand = (props: { href: string; extra?: string }) => (
  <a class="brand" href={props.href}>
    <ImgLogo alt="" sizes="42px" />
    Zherani
    {props.extra && <span class="vh"> {props.extra}</span>}
  </a>
);

/** The page's sections, for the header and the footer. */
export const sectionLinks = () => [
  { href: "#month", label: t(UI_NAV.HOW_IT_WORKS) },
  { href: "#cast", label: t(UI_NAV.WHO_FOR) },
  { href: "#reviews", label: t(UI_NAV.REVIEWS) },
  { href: "#price", label: t(UI_NAV.PRICE) },
  { href: "#faq", label: t(UI_NAV.QUESTIONS) },
];

export const SiteHeader = component$(() => (
  <header class="top">
    <div>
      <Brand href="#top" />
      <nav aria-label={t(UI_NAV.MAIN)}>
        <ul>
          {sectionLinks().map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <LanguageSwitch />
      <PlayButton label={t(UI_COMMON.GOOGLE_PLAY)} />
    </div>
  </header>
));
