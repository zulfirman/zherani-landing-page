import { component$ } from "@builder.io/qwik";
import { VoiceTail } from "~/components/art/art";
import { OutLink } from "~/components/ui/ui";
import { t } from "~/i18n/t";
import { UI_CAST, UI_PRICE, UI_REVIEWS } from "~/types/i18n";

export const Cast = component$(() => (
  <section class="sec wrap" id="cast" aria-labelledby="h-cast">
    <h2 id="h-cast">{t(UI_CAST.TITLE)}</h2>
    <p class="under">{t(UI_CAST.NOTE)}</p>
    <dl class="cast">
      {[
        [t(UI_CAST.COUPLES), t(UI_CAST.COUPLES_TEXT)],
        [t(UI_CAST.FAMILIES), t(UI_CAST.FAMILIES_TEXT)],
        [t(UI_CAST.ROOMMATES), t(UI_CAST.ROOMMATES_TEXT)],
        [t(UI_CAST.FRIENDS), t(UI_CAST.FRIENDS_TEXT)],
        [t(UI_CAST.SOLO), t(UI_CAST.SOLO_TEXT)],
        [t(UI_CAST.FREELANCERS), t(UI_CAST.FREELANCERS_TEXT)],
      ].map(([who, text]) => (
        <div key={who}>
          <dt>{who}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  </section>
));

/** Real reviews, trimmed with "…" where shortened. */
export const Reviews = component$(() => (
  <section class="sec wrap" id="reviews" aria-labelledby="h-rev">
    <h2 id="h-rev">{t(UI_REVIEWS.TITLE)}</h2>
    <p class="under">{t(UI_REVIEWS.SOURCE_NOTE)}</p>
    <div class="voices">
      {[
        ["Elliot Ma", t(UI_REVIEWS.ELLIOT), "mint-soft"],
        ["Roberto Brogi", t(UI_REVIEWS.ROBERTO), "gold"],
        ["Gal Dayan", t(UI_REVIEWS.GAL), "blush"],
        ["Hafize", t(UI_REVIEWS.HAFIZE), "sky"],
      ].map(([name, text, color], i) => (
        <figure
          key={name}
          class={`voice v${i + 1}`}
          style={`--bg:var(--${color})`}
        >
          <blockquote>
            <p>{text}</p>
          </blockquote>
          <VoiceTail />
          <figcaption>
            <b>{name}</b> {t(UI_REVIEWS.ROLE)}
          </figcaption>
        </figure>
      ))}
    </div>
    <p class="more">
      <OutLink href="https://www.producthunt.com/products/zherani-shared-money-manager">
        {t(UI_REVIEWS.PRODUCT_HUNT)}
      </OutLink>
      <OutLink href="https://fazier.com/launches/zherani-shared-money-manager">
        {t(UI_REVIEWS.FAZIER)}
      </OutLink>
    </p>
  </section>
));

export const Price = component$(() => {
  const noLimit = t(UI_PRICE.NO_LIMIT);
  // The app's real plan limits: change them here when they change there.
  const rows = [
    [t(UI_PRICE.PEOPLE), "2", "10"],
    [t(UI_PRICE.WORKSPACES), "2", "20"],
    [t(UI_PRICE.WALLETS), "4", "50"],
    [t(UI_PRICE.TRANSACTIONS), t(UI_PRICE.LIMITED), noLimit],
    [t(UI_PRICE.BILLS), "3", noLimit],
    [t(UI_PRICE.AUTOMATIC), "1", noLimit],
    [t(UI_PRICE.INSIGHTS), "7", t(UI_PRICE.ALL_INSIGHTS, { count: 17 })],
    [t(UI_PRICE.ADS), t(UI_PRICE.YES), t(UI_PRICE.NONE)],
  ];
  // The roles keep it a table for screen readers when the CSS restyles it.
  return (
    <section class="sec wrap" id="price" aria-labelledby="h-price">
      <h2 id="h-price">{t(UI_PRICE.TITLE)}</h2>
      <div class="plans">
        <p>{t(UI_PRICE.INTRO)}</p>
        <div class="tb">
          <table role="table" class="plan">
            <caption class="vh">{t(UI_PRICE.CAPTION)}</caption>
            <thead role="rowgroup">
              <tr role="row">
                <td role="cell" />
                <th role="columnheader" scope="col">
                  {t(UI_PRICE.FREE)}
                </th>
                <th role="columnheader" scope="col">
                  {t(UI_PRICE.PREMIUM)}
                </th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {rows.map(([label, free, premium]) => (
                <tr role="row" key={label}>
                  <th role="rowheader" scope="row">
                    {label}
                  </th>
                  <td role="cell">{free}</td>
                  <td role="cell">{premium}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
});
