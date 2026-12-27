import { component$ } from "@builder.io/qwik";
import {
  Awning,
  CloudA,
  CloudB,
  Doorway,
  House,
  JarHome,
  JarTrip,
  Rain,
  Rays,
  Tent,
} from "~/components/art/art";
import { Mascot } from "~/components/mascot/mascot";
import { AppScreen, Leaf, Phone, Say } from "~/components/ui/ui";
import { t } from "~/i18n/t";
import { UI_COMMON, UI_STORY } from "~/types/i18n";
import { NearMiss } from "./near-miss";

const Ground = () => <div class="ground" aria-hidden="true" />;

const Setup = () => (
  <div class="row setup" id="d-setup">
    <div class="panel">
      <div class="txt">
        <div class="head">
          <Leaf
            top={t(UI_STORY.SETUP_WEEKDAY)}
            day={t(UI_STORY.SETUP_DAY)}
            month={t(UI_STORY.NOVEMBER)}
          />
          <h3>{t(UI_STORY.SETUP_TITLE)}</h3>
        </div>
        <ol class="steps">
          {[
            [t(UI_STORY.STEP_1_TITLE), t(UI_STORY.STEP_1_TEXT)],
            [t(UI_STORY.STEP_2_TITLE), t(UI_STORY.STEP_2_TEXT)],
            [t(UI_STORY.STEP_3_TITLE), t(UI_STORY.STEP_3_TEXT)],
          ].map(([title, text], i) => (
            <li key={title}>
              <span class="step" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h4>{title}</h4>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
    <div class="panel door">
      <div class="stage">
        <div class="guest">
          <Say who="nota" text={t(UI_STORY.SETUP_SAY)} />
          <div class="doorway">
            <Doorway />
            <Mascot pose="partnerHello" />
          </div>
        </div>
        <div class="inset">
          <AppScreen name="share" alt={t(UI_STORY.SHARE_ALT)} />
        </div>
        <Ground />
      </div>
    </div>
  </div>
);

const Payday = () => (
  <div class="panel burst" id="d-payday">
    <Rays />
    <Ground />
    <div>
      <div class="txt">
        <div class="head">
          <Leaf
            top={t(UI_STORY.PAYDAY_WEEKDAY)}
            day={t(UI_STORY.PAYDAY_DAY)}
            month={t(UI_STORY.DECEMBER)}
          />
          <div>
            <h3>{t(UI_STORY.PAYDAY_TITLE)}</h3>
            <p>{t(UI_STORY.PAYDAY_TEXT)}</p>
          </div>
        </div>
      </div>
      <Mascot pose="pairHighFive" />
    </div>
    <Phone name="balances" alt={t(UI_STORY.BALANCES_ALT)} />
  </div>
);

const Trip = () => (
  <section class="trip" id="d-trip" aria-labelledby="h-trip">
    <div class="river" aria-hidden="true" />
    <div class="trip-in">
      <div class="txt">
        <div class="head">
          <Leaf
            top={t(UI_STORY.TRIP_WEEKDAY)}
            day={t(UI_STORY.TRIP_DAY)}
            month={t(UI_STORY.DECEMBER)}
          />
          <div>
            <h3 id="h-trip">{t(UI_STORY.TRIP_TITLE)}</h3>
            <p>{t(UI_STORY.TRIP_TEXT)}</p>
          </div>
        </div>
      </div>
      <div class="isle home">
        <div class="sun shine" aria-hidden="true" />
        <House />
        <div class="pot">
          <p class="sign">{t(UI_STORY.TRIP_HOME)}</p>
          <JarHome />
        </div>
      </div>
      <div class="isle away">
        <div class="wet" aria-hidden="true">
          <Rain />
          <CloudA />
          <CloudB />
        </div>
        <Tent />
        <div class="who">
          <Say who="struk" text={t(UI_STORY.TRIP_SAY)} />
          <Mascot pose="umbrella" />
        </div>
        <div class="pot">
          <p class="sign">{t(UI_STORY.TRIP_AWAY)}</p>
          <JarTrip />
        </div>
      </div>
    </div>
  </section>
);

const Bills = () => (
  <div class="panel bills" id="d-bills" style="margin-bottom:var(--gap)">
    <Ground />
    <div class="txt">
      <div class="head">
        <Leaf
          top={t(UI_STORY.BILLS_WEEKDAY)}
          day={t(UI_STORY.BILLS_DAY)}
          month={t(UI_STORY.DECEMBER)}
        />
        <div>
          <h3>{t(UI_STORY.BILLS_TITLE)}</h3>
          <p>{t(UI_STORY.BILLS_TEXT)}</p>
        </div>
      </div>
    </div>
    <Mascot pose="reminder" />
    <div class="inset">
      <AppScreen name="bills" alt={t(UI_STORY.BILLS_ALT)} />
    </div>
  </div>
);

const Coffee = () => (
  <div class="panel split" id="d-coffee">
    <div class="half shop">
      <Awning />
      <div class="txt">
        <div class="head">
          <Leaf
            top={t(UI_STORY.COFFEE_WEEKDAY)}
            day={t(UI_STORY.COFFEE_DAY)}
            month={t(UI_STORY.DECEMBER)}
          />
          <div>
            <h3>{t(UI_STORY.COFFEE_TITLE)}</h3>
            <p>{t(UI_STORY.COFFEE_TEXT)}</p>
          </div>
        </div>
      </div>
      <div class="stage">
        <div class="who">
          <Say who="struk" text={t(UI_STORY.COFFEE_SAY)} />
          <Mascot pose="coffee" />
        </div>
        <Phone name="transactions" alt={t(UI_STORY.COFFEE_ALT)} />
        <Ground />
      </div>
    </div>
    <div class="half sofa">
      <div class="txt">
        <h3>{t(UI_STORY.ACTIVITY_TITLE)}</h3>
        <p>{t(UI_STORY.ACTIVITY_TEXT)}</p>
      </div>
      <div class="stage">
        <Phone name="activity" alt={t(UI_STORY.ACTIVITY_ALT)} />
        <div class="who">
          <Say who="nota" class="r" text={t(UI_STORY.ACTIVITY_SAY)} />
          <Mascot pose="partnerIdle" />
        </div>
        <Ground />
      </div>
    </div>
  </div>
);

// Read it into a variable first: Qwik turns a call inside a prop into a getter and
// reads it later, without the language of the request.
const nearMissTexts = () => ({
  says: t(UI_COMMON.STRUK_SAYS),
  askSay: t(UI_STORY.ASK_SAY),
  title: t(UI_STORY.ASK_TITLE),
  hint: t(UI_STORY.ASK_HINT),
  result: t(UI_STORY.ASK_RESULT),
  over: t(UI_STORY.ASK_OVER),
  cancel: t(UI_STORY.ASK_CANCEL),
  save: t(UI_STORY.ASK_SAVE),
  savedSay: t(UI_STORY.SAVED_SAY),
  savedText: t(UI_STORY.SAVED_TEXT),
  cancelledSay: t(UI_STORY.CANCELLED_SAY),
  cancelledText: t(UI_STORY.CANCELLED_TEXT),
});

const Limit = () => {
  const texts = nearMissTexts();
  return (
    <div class="row near" id="d-dinner">
      <div class="panel miss">
        <div class="txt">
          <div class="head">
            <Leaf
              top={t(UI_STORY.LIMIT_WEEKDAY)}
              day={t(UI_STORY.LIMIT_DAY)}
              month={t(UI_STORY.DECEMBER)}
            />
            <div>
              <h3>{t(UI_STORY.LIMIT_TITLE)}</h3>
              <p>{t(UI_STORY.LIMIT_TEXT)}</p>
            </div>
          </div>
        </div>
        <NearMiss texts={texts}>
          <div q:slot="ask">
            <Mascot pose="worried" />
          </div>
          <div q:slot="save">
            <Mascot pose="salute" />
          </div>
          <div q:slot="cancel">
            <Mascot pose="love" />
          </div>
        </NearMiss>
      </div>
      <div class="panel bud">
        <div class="txt">
          <h4>{t(UI_STORY.BUDGET_TITLE)}</h4>
          <p>{t(UI_STORY.BUDGET_TEXT)}</p>
        </div>
        <div class="stage">
          <Phone name="budget" alt={t(UI_STORY.BUDGET_ALT)} />
        </div>
      </div>
    </div>
  );
};

const SoFar = () => (
  <div class="panel end" id="d-sofar">
    <Ground />
    <div class="in">
      <div class="txt">
        <h3>{t(UI_STORY.SOFAR_TITLE)}</h3>
        <p>{t(UI_STORY.SOFAR_TEXT)}</p>
        <p>{t(UI_STORY.SOFAR_PLANS)}</p>
      </div>
      <Mascot pose="report" />
      <Phone name="insights" alt={t(UI_STORY.SOFAR_ALT)} />
    </div>
  </div>
);

export const Story = component$(() => {
  const nov = t(UI_STORY.NOV);
  const dec = t(UI_STORY.DEC);
  const days = [
    ["#d-setup", nov, t(UI_STORY.SETUP_DAY), t(UI_STORY.SETUP_SHORT)],
    ["#d-payday", dec, t(UI_STORY.PAYDAY_DAY), t(UI_STORY.PAYDAY_SHORT)],
    ["#d-trip", dec, t(UI_STORY.TRIP_DAY), t(UI_STORY.TRIP_SHORT)],
    ["#d-bills", dec, t(UI_STORY.BILLS_DAY), t(UI_STORY.BILLS_SHORT)],
    ["#d-coffee", dec, t(UI_STORY.COFFEE_DAY), t(UI_STORY.COFFEE_SHORT)],
    ["#d-dinner", dec, t(UI_STORY.LIMIT_DAY), t(UI_STORY.LIMIT_SHORT)],
  ];
  return (
    <>
      <section class="sec wrap" id="month" aria-labelledby="h-month">
        <div class="month">
          <h2 id="h-month">{t(UI_STORY.TITLE)}</h2>
          <p>{t(UI_STORY.INTRO)}</p>
        </div>
        <nav aria-label={t(UI_STORY.DAYS_LABEL)}>
          <ol class="days">
            {days.map(([href, month, day, label]) => (
              <li key={href}>
                <a href={href}>
                  <span class="leaf">
                    <span>{month}</span> <b>{day}</b>
                  </span>
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <Setup />
        <Payday />
      </section>
      <Trip />
      <section class="wrap" aria-label={t(UI_STORY.REST_LABEL)}>
        <Bills />
        <Coffee />
        <Limit />
        <SoFar />
      </section>
    </>
  );
});
