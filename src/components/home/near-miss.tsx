import { $, component$, Slot, useSignal } from "@builder.io/qwik";

interface Texts {
  says: string;
  askSay: string;
  title: string;
  hint: string;
  result: string;
  over: string;
  cancel: string;
  save: string;
  savedSay: string;
  savedText: string;
  cancelledSay: string;
  cancelledText: string;
}

/**
 * The app's over-budget question: pick how the evening ends. The texts come in
 * as props, so the browser never loads the translation files.
 */
export const NearMiss = component$<{ texts: Texts }>(({ texts }) => {
  const choice = useSignal<"ask" | "save" | "cancel">("ask");
  const cancel = $(() => {
    choice.value = "cancel";
  });
  const save = $(() => {
    choice.value = "save";
  });

  return (
    <div class="table">
      <div class="who">
        <p class="say" id="line">
          <span class="vh">{texts.says} </span>
          <span>
            {choice.value === "ask"
              ? texts.askSay
              : choice.value === "save"
                ? texts.savedSay
                : texts.cancelledSay}
          </span>
        </p>
        <div class="pose" hidden={choice.value !== "ask"}>
          <Slot name="ask" />
        </div>
        <div class="pose" hidden={choice.value !== "save"}>
          <Slot name="save" />
        </div>
        <div class="pose" hidden={choice.value !== "cancel"}>
          <Slot name="cancel" />
        </div>
      </div>
      <div class="ask" role="group" aria-labelledby="uh">
        <h4 id="uh">{texts.title}</h4>
        <p>{texts.hint}</p>
        <div class="meter" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <p class="sums" style="margin-top:0">
          <span>{texts.result}</span>
          <span>{texts.over}</span>
        </p>
        <div class="btns" id="choose">
          <button
            class="btn"
            type="button"
            aria-pressed={choice.value === "cancel" ? "true" : "false"}
            onClick$={cancel}
          >
            {texts.cancel}
          </button>
          <button
            class="btn"
            type="button"
            aria-pressed={choice.value === "save" ? "true" : "false"}
            onClick$={save}
          >
            {texts.save}
          </button>
        </div>
        <div class="ends" aria-live="polite">
          {choice.value === "ask"
            ? ""
            : choice.value === "save"
              ? texts.savedText
              : texts.cancelledText}
        </div>
        {/* Without JavaScript home.css hides the buttons; show both endings. */}
        <noscript>
          <p>
            {texts.save}: {texts.savedText}
          </p>
          <p>
            {texts.cancel}: {texts.cancelledText}
          </p>
        </noscript>
      </div>
    </div>
  );
});
