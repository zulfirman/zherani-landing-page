import { component$ } from "@builder.io/qwik";
import { PlusIcon } from "~/components/art/art";
import { t } from "~/i18n/t";
import { UI_FAQ } from "~/types/i18n";

export const Faq = component$(() => (
  <section class="sec wrap ask-q" id="faq" aria-labelledby="h-faq">
    <h2 id="h-faq">{t(UI_FAQ.TITLE)}</h2>
    <div class="faq">
      {[
        [t(UI_FAQ.COST_Q), t(UI_FAQ.COST_A)],
        [t(UI_FAQ.WHAT_Q), t(UI_FAQ.WHAT_A)],
        [t(UI_FAQ.IPHONE_Q), t(UI_FAQ.IPHONE_A)],
        [t(UI_FAQ.SHARING_Q), t(UI_FAQ.SHARING_A)],
        [t(UI_FAQ.SEPARATE_Q), t(UI_FAQ.SEPARATE_A)],
        [t(UI_FAQ.OVER_Q), t(UI_FAQ.OVER_A)],
        [t(UI_FAQ.CURRENCY_Q), t(UI_FAQ.CURRENCY_A)],
        [t(UI_FAQ.PREMIUM_Q), t(UI_FAQ.PREMIUM_A)],
        [t(UI_FAQ.DATA_Q), t(UI_FAQ.DATA_A)],
      ].map(([question, answer]) => (
        <details key={question}>
          <summary>
            <span>{question}</span>
            <PlusIcon />
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  </section>
));
