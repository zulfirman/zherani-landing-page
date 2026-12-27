import { component$ } from "@builder.io/qwik";
import { HeroLand } from "~/components/art/art";
import { Mascot } from "~/components/mascot/mascot";
import { DownloadButtons, Phone } from "~/components/ui/ui";
import { t } from "~/i18n/t";
import { UI_HERO } from "~/types/i18n";

export const Hero = component$(() => (
  <section class="cover" id="top" aria-labelledby="h1">
    <div
      class="sun"
      aria-hidden="true"
      style="width:clamp(17rem,38vw,34rem);right:6%;top:9%"
    />
    <HeroLand />
    <div class="cover-in">
      <div class="cover-t">
        <h1 id="h1">{t(UI_HERO.TITLE)}</h1>
        <p class="lead">{t(UI_HERO.LEAD)}</p>
        <DownloadButtons />
        <p class="fine">{t(UI_HERO.FINE)}</p>
      </div>
      <div class="stage on">
        <Phone name="history" alt={t(UI_HERO.SCREEN_ALT)} eager />
        <Mascot pose="together" />
      </div>
    </div>
    <div class="ground" aria-hidden="true" />
  </section>
));
