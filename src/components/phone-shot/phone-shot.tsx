import {
  component$,
  useSignal,
  type QwikIntrinsicElements,
} from "@builder.io/qwik";

/**
 * Shows a 9:16 app screenshot (720×1280 webp in public/imgs/screenshots/).
 * See public/imgs/screenshots/README.md for which file is used where.
 */
export type PhoneShotProps = {
  src: string;
  alt: string;
  class?: string;
  priority?: boolean;
} & Pick<QwikIntrinsicElements["img"], "width" | "height">;

export const PhoneShot = component$<PhoneShotProps>((props) => {
  const failed = useSignal(false);

  return (
    <div
      class={[
        "rounded-box bg-base-300 ring-base-content/10 relative w-[220px] shrink-0 overflow-hidden shadow-lg ring-1 sm:w-[240px] lg:w-[260px]",
        "aspect-[9/16]",
        props.class,
      ]}
    >
      {!failed.value && (
        <img
          src={props.src}
          alt={props.alt}
          width={props.width ?? 720}
          height={props.height ?? 1280}
          class="absolute inset-0 h-full w-full object-cover"
          loading={props.priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={props.priority ? "high" : "low"}
          onError$={() => {
            failed.value = true;
          }}
        />
      )}
      {failed.value && (
        <div class="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center">
          <span class="skeleton absolute inset-0 h-full w-full rounded-none"></span>
          <span class="text-base-content/60 relative z-10 text-xs font-medium">
            {props.alt}
          </span>
        </div>
      )}
    </div>
  );
});
