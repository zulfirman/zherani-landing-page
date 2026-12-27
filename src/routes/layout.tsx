import { component$, Slot, useStyles$ } from "@builder.io/qwik";
import type { RequestHandler } from "@builder.io/qwik-city";
import { handleLanguage } from "~/i18n/language";
import { useLanguageProvider } from "~/i18n/use-language";
import base from "~/styles/base.css?inline";
import fonts from "~/styles/fonts.css?inline";
import mascot from "~/styles/mascot.css?inline";

export const onRequest: RequestHandler = (ev) => handleLanguage(ev);

export default component$(() => {
  useLanguageProvider();
  useStyles$(fonts);
  useStyles$(base);
  useStyles$(mascot);
  return <Slot />;
});
