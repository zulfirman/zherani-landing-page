import { component$, Fragment, useStyles$ } from "@builder.io/qwik";
import {
  routeLoader$,
  type DocumentHead,
  useLocation,
} from "@builder.io/qwik-city";
import {
  GlobeIcon,
  InviteDoorway,
  PhoneIcon,
  PlayIcon,
} from "~/components/art/art";
import { Brand } from "~/components/home/site-header";
import { LanguageSwitch } from "~/components/ui/language-switch";
import { Mascot } from "~/components/mascot/mascot";
import {
  OutLink,
  PLAY_URL,
  PlayButton,
  Say,
  SITE_URL,
  WEB_APP_URL,
} from "~/components/ui/ui";
import { currentLanguage, t } from "~/i18n/t";
import { useHeadTexts, useLanguage } from "~/i18n/use-language";
import join from "~/styles/join.css?inline";
import { UI_COMMON, UI_JOIN, UI_META } from "~/types/i18n";

interface WorkspaceInfo {
  workspaceName?: string;
  workspaceOwnerName?: string;
  error?: string;
}

export const useWorkspaceInfo = routeLoader$(async ({ query }) => {
  const token = query.get("token");
  if (!token) {
    return null;
  }

  try {
    const url = `https://api-prod.zherani.my.id/main/v1/apps/workspaces/join/${encodeURIComponent(token)}/public-info`;
    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      if (data.messageKey === "errors.SHARE_LINK_INVALID_OR_EXPIRED") {
        return { error: "EXPIRED" } as WorkspaceInfo;
      }
      return null;
    }

    // API response format has the data in the 'content' field
    return data.content as WorkspaceInfo;
  } catch (e) {
    console.error("Failed to fetch workspace info", e);
    return null;
  }
});

/** The app link only works on Android, so everyone else gets the browser first. */
export const useIsAndroid = routeLoader$(({ request }) =>
  /Android/i.test(request.headers.get("user-agent") ?? ""),
);

/** The tab's title and description, also used when the link is shared. */
function headTexts(token: string | null, workspace: WorkspaceInfo | null) {
  const { workspaceName, workspaceOwnerName } = workspace ?? {};
  if (!token) {
    return {
      title: t(UI_META.MISSING_TITLE),
      description: t(UI_META.MISSING_DESCRIPTION),
    };
  }
  if (workspace?.error === "EXPIRED") {
    return {
      title: t(UI_META.EXPIRED_TITLE),
      description: t(UI_META.EXPIRED_DESCRIPTION),
    };
  }
  return {
    title: workspaceName
      ? t(UI_META.JOIN_TITLE, { workspaceName })
      : t(UI_META.JOIN_TITLE_UNNAMED),
    description:
      workspaceName && workspaceOwnerName
        ? t(UI_META.JOIN_DESCRIPTION, { workspaceName, workspaceOwnerName })
        : t(UI_META.JOIN_DESCRIPTION_UNNAMED),
  };
}

type State = "valid" | "expired" | "missing";

const Ways = (props: { token: string; android: boolean }) => {
  const query = `app/workspaces/join/?token=${encodeURIComponent(props.token)}`;
  const app = (
    <li key="app">
      <a
        class={props.android ? "btn way" : "btn alt way"}
        id="open-in-app"
        href={`zherani://${query}`}
      >
        <PhoneIcon />
        <span>
          <b>{t(UI_JOIN.OPEN_APP)}</b>
          <small>{t(UI_JOIN.OPEN_APP_HINT)}</small>
        </span>
      </a>
    </li>
  );
  const play = (
    <li key="play">
      <OutLink class="btn alt way" href={PLAY_URL}>
        <PlayIcon />
        <span>
          <b>{t(UI_COMMON.GET_ON_PLAY)}</b>
          <small>{t(UI_JOIN.PLAY_HINT)}</small>
        </span>
      </OutLink>
    </li>
  );
  const web = (
    <li key="web">
      <a
        class={props.android ? "btn alt way" : "btn way"}
        id="use-web-version"
        href={`${WEB_APP_URL}/${query}`}
      >
        <GlobeIcon />
        <span>
          <b>{t(UI_JOIN.CONTINUE_BROWSER)}</b>
          <small>{t(UI_JOIN.CONTINUE_BROWSER_HINT)}</small>
        </span>
      </a>
    </li>
  );
  return (
    <ul class="ways" role="list" aria-label={t(UI_JOIN.WAYS_LABEL)}>
      {props.android ? [app, play, web] : [web, play, app]}
    </ul>
  );
};

const Scene = (props: { state: State }) => {
  if (props.state === "valid") {
    return (
      <div class="stage">
        <Say who="nota" text={t(UI_JOIN.SAY)} />
        <div class="doorway">
          <InviteDoorway />
          <Mascot pose="partnerHello" />
        </div>
        <div class="ground" aria-hidden="true" />
      </div>
    );
  }
  const expired = props.state === "expired";
  return (
    <div class="stage">
      <Say
        who="struk"
        text={t(expired ? UI_JOIN.EXPIRED_SAY : UI_JOIN.MISSING_SAY)}
      />
      <Mascot class="alone" pose={expired ? "sleeping" : "searching"} />
      <div class="ground" aria-hidden="true" />
    </div>
  );
};

export default component$(() => {
  useStyles$(join);
  const workspace = useWorkspaceInfo();
  const isAndroid = useIsAndroid();
  const { url } = useLocation();

  const token = url.searchParams.get("token");
  const language = useLanguage();
  useHeadTexts(() => headTexts(token, workspace.value));
  const { workspaceName, workspaceOwnerName } = workspace.value ?? {};
  const state: State = !token
    ? "missing"
    : workspace.value?.error === "EXPIRED"
      ? "expired"
      : "valid";

  const title = {
    valid: workspaceName
      ? t(UI_JOIN.TITLE, { workspaceName })
      : t(UI_JOIN.TITLE_UNNAMED),
    expired: t(UI_JOIN.EXPIRED_TITLE),
    missing: t(UI_JOIN.MISSING_TITLE),
  }[state];

  return (
    <Fragment key={language}>
      <a class="skip" href="#note">
        {t(UI_JOIN.SKIP)}
      </a>
      <main id="main">
        <div class="scene" data-s={state}>
          <Brand href="/" extra={t(UI_JOIN.HOME_PAGE)} />
          <LanguageSwitch />
          <Scene state={state} />
        </div>
        <section class="note" id="note" tabIndex={-1} aria-labelledby="h1">
          <h1 id="h1">{title}</h1>
          <p class="lead">
            {state !== "valid" ? (
              t(
                state === "expired"
                  ? UI_JOIN.EXPIRED_TEXT
                  : UI_JOIN.MISSING_TEXT,
              )
            ) : workspaceName && workspaceOwnerName ? (
              <>
                <b>{workspaceOwnerName}</b> {t(UI_JOIN.INVITED)}
              </>
            ) : (
              t(UI_JOIN.INVITED_UNNAMED)
            )}
          </p>
          {state === "valid" ? (
            <Ways token={token!} android={isAndroid.value} />
          ) : (
            <div class="btns">
              <a class="btn" href="/">
                {t(UI_JOIN.GO_HOME)}
              </a>
              <PlayButton alt label={t(UI_COMMON.GET_ON_PLAY)} />
            </div>
          )}
        </section>
      </main>
    </Fragment>
  );
});

export const head: DocumentHead = ({ resolveValue, url }) => {
  const { title, description } = headTexts(
    url.searchParams.get("token"),
    resolveValue(useWorkspaceInfo),
  );
  const image = `${SITE_URL}/imgs/og-${currentLanguage()}.png`;

  return {
    title,
    meta: [
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: image },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
  };
};
