import { component$ } from "@builder.io/qwik";
import { OutLink, PLAY_URL, WEB_APP_URL } from "~/components/ui/ui";
import { t } from "~/i18n/t";
import { UI_COMMON, UI_FOOTER, UI_NAV } from "~/types/i18n";
import { Brand, sectionLinks } from "./site-header";

const BADGES = [
  {
    label: "Product Hunt",
    href: "https://www.producthunt.com/products/zherani-shared-money-manager/reviews/new?utm_source=badge-product_review&utm_medium=badge&utm_source=badge-zherani-shared-money-manager",
  },
  { label: "Fazier", href: "https://fazier.com/launches/zherani.my.id" },
  { label: "Uneed", href: "https://www.uneed.best/tool/zherani" },
  { label: "LaunchPact", href: "https://www.launchpact.io/p/zherani" },
];

export const SiteFooter = component$(() => (
  <footer>
    <div class="foot">
      <div>
        <Brand href="#top" />
        <small>
          {t(UI_FOOTER.COPYRIGHT, { year: new Date().getFullYear() })}
        </small>
      </div>
      <nav aria-labelledby="f1">
        <h2 id="f1">{t(UI_FOOTER.ON_THIS_PAGE)}</h2>
        <ul>
          <li>
            <a href="#top">{t(UI_NAV.HOME)}</a>
          </li>
          {sectionLinks().map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <nav aria-labelledby="f2">
        <h2 id="f2">{t(UI_FOOTER.GET_ZHERANI)}</h2>
        <ul>
          <li>
            <OutLink href={PLAY_URL}>{t(UI_COMMON.GOOGLE_PLAY)}</OutLink>
          </li>
          <li>
            <OutLink href={WEB_APP_URL}>{t(UI_COMMON.OPEN_IN_BROWSER)}</OutLink>
          </li>
        </ul>
      </nav>
      <nav aria-labelledby="f3">
        <h2 id="f3">{t(UI_FOOTER.FIND_US)}</h2>
        <ul>
          {BADGES.map(({ label, href }) => (
            <li key={href}>
              <OutLink href={href}>{label}</OutLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  </footer>
));
