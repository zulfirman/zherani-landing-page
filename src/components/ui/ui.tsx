import type { JSXOutput } from "@builder.io/qwik";
import { GlobeIcon, PlayIcon, SignalIcon } from "~/components/art/art";
import { currentLanguage, t } from "~/i18n/t";
import { UI_COMMON } from "~/types/i18n";

export const SITE_URL = "https://zherani.my.id";
export const PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.airshade.zherani";
export const WEB_APP_URL = "https://app.zherani.my.id";

/** A link that opens a new tab, and says so to screen readers. */
export const OutLink = (props: {
  href: string;
  class?: string;
  children: JSXOutput;
}) => (
  <a
    class={props.class}
    href={props.href}
    target="_blank"
    rel="noopener noreferrer"
  >
    {props.children}
    <span class="vh"> {t(UI_COMMON.NEW_TAB)}</span>
  </a>
);

export const PlayButton = (props: { label: string; alt?: boolean }) => (
  <OutLink class={props.alt ? "btn alt" : "btn"} href={PLAY_URL}>
    <PlayIcon />
    {props.label}
  </OutLink>
);

export const DownloadButtons = () => (
  <div class="btns">
    <PlayButton label={t(UI_COMMON.GET_ON_PLAY)} />
    <OutLink class="btn alt" href={WEB_APP_URL}>
      <GlobeIcon />
      {t(UI_COMMON.OPEN_IN_BROWSER)}
    </OutLink>
  </div>
);

type Screen =
  | "activity"
  | "balances"
  | "bills"
  | "budget"
  | "history"
  | "insights"
  | "share"
  | "transactions";

const SCREEN_HEIGHTS: Record<Screen, number> = {
  activity: 1237,
  balances: 1265,
  bills: 1107,
  budget: 1627,
  history: 967,
  insights: 750,
  share: 1085,
  transactions: 1425,
};

/** The files of one screen: a small phone gets a small image. */
export const screenFiles = (name: Screen) => {
  const path = `/imgs/app/${currentLanguage()}/${name}`;
  return {
    src: `${path}.webp`,
    srcset: `${path}-600.webp 600w, ${path}-800.webp 800w, ${path}.webp 1081w`,
    sizes: "(min-width: 75em) 24rem, 20rem",
  };
};

/** A real screen of the app, in the language of the page. */
export const AppScreen = (props: {
  name: Screen;
  alt: string;
  eager?: boolean;
}) => (
  <img
    {...screenFiles(props.name)}
    alt={props.alt}
    width={1081}
    height={SCREEN_HEIGHTS[props.name]}
    decoding="async"
    loading={props.eager ? undefined : "lazy"}
    fetchPriority={props.eager ? "high" : undefined}
  />
);

export const Phone = (props: {
  name: Screen;
  alt: string;
  eager?: boolean;
}) => (
  <div class="phone">
    <div class="screen">
      <div class="bar9" aria-hidden="true">
        <span>9:41</span>
        <i />
        <SignalIcon />
      </div>
      <AppScreen {...props} />
    </div>
  </div>
);

export const Say = (props: {
  who: "struk" | "nota";
  text: string;
  class?: string;
}) => (
  <p class={["say", props.class]}>
    <span class="vh">
      {t(
        props.who === "struk" ? UI_COMMON.STRUK_SAYS : UI_COMMON.NOTA_SAYS,
      )}{" "}
    </span>
    {props.text}
  </p>
);

/** A page torn from a wall calendar. */
export const Leaf = (props: { top: string; day: string; month: string }) => (
  <p class="leaf">
    <span>{props.top}</span> <b>{props.day}</b>
    <span class="vh"> {props.month}</span>
  </p>
);
