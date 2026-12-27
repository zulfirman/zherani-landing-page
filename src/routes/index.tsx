import { component$ } from "@builder.io/qwik";
import { routeLoader$ } from "@builder.io/qwik-city";
import { HomePage, homeHead } from "~/components/home/home";
import { offerLanguage } from "~/i18n/language";

export const useOffer = routeLoader$((ev) => offerLanguage(ev));

export default component$(() => {
  const offer = useOffer();
  return <HomePage offer={offer.value} />;
});
export const head = homeHead;
