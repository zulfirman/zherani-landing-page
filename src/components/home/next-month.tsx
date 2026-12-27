import { component$ } from "@builder.io/qwik";
import { NextMonthLand } from "~/components/art/art";
import { Mascot } from "~/components/mascot/mascot";
import { DownloadButtons, Leaf } from "~/components/ui/ui";
import { t } from "~/i18n/t";
import { UI_CLOSING, UI_STORY } from "~/types/i18n";

export const NextMonth = component$(() => (
  <section class="nov" id="download" aria-labelledby="h-nov">
    <div
      class="sun"
      aria-hidden="true"
      style="width:clamp(6rem,11vw,10rem);right:7%;top:9%"
    />
    <NextMonthLand />
    <div class="nov-in">
      <div class="t">
        <Leaf
          top={t(UI_CLOSING.WEEKDAY)}
          day={t(UI_CLOSING.DAY)}
          month={t(UI_STORY.JANUARY)}
        />
        <h2 id="h-nov">{t(UI_CLOSING.TITLE)}</h2>
        <p>{t(UI_CLOSING.TEXT)}</p>
        <DownloadButtons />
        <p class="fine">{t(UI_CLOSING.FINE)}</p>
      </div>
      <Mascot pose="pairCelebrate" />
    </div>
    <div class="ground" aria-hidden="true" />
  </section>
));
