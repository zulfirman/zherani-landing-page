import { component$ } from "@builder.io/qwik";

/**
 * A raw app screen (600×1209 webp in public/imgs/screens/) inside a phone
 * frame drawn with CSS, with a clean status bar in place of the real one.
 */
export type PhoneFrameProps = {
  src: string;
  alt: string;
  class?: string;
  /** Width classes; override to make the phone bigger or smaller. */
  sizeClass?: string;
  priority?: boolean;
};

export const PhoneFrame = component$<PhoneFrameProps>((props) => {
  return (
    <div
      class={[
        "relative shrink-0 rounded-[2.5rem] bg-[#241a26] p-[7px] shadow-2xl ring-1 ring-black/10",
        props.sizeClass ?? "w-[230px] sm:w-[250px] lg:w-[270px]",
        props.class,
      ]}
    >
      <div class="overflow-hidden rounded-[2.1rem] bg-[#fcf7f4]">
        <div
          class="relative flex h-7 items-center justify-between px-6 text-[11px] font-semibold text-[#241a26]"
          aria-hidden="true"
        >
          <span>9:41</span>
          <span class="absolute top-1/2 left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#241a26]"></span>
          <span class="flex items-center gap-1">
            <svg viewBox="0 0 16 12" class="h-2.5 w-3" fill="currentColor">
              <path d="M16 0v12H0z" />
            </svg>
            <svg viewBox="0 0 10 16" class="h-3 w-2" fill="currentColor">
              <rect x="3" y="0" width="4" height="2" rx="0.5" />
              <rect x="0" y="2" width="10" height="14" rx="1.5" />
            </svg>
          </span>
        </div>
        <img
          src={props.src}
          alt={props.alt}
          width={600}
          height={1209}
          class="block h-auto w-full"
          loading={props.priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={props.priority ? "high" : "low"}
        />
      </div>
    </div>
  );
});
