import { component$ } from "@builder.io/qwik";
import { PhoneFrame } from "../phone-frame/phone-frame";
import { GlobeIcon, GooglePlayIcon } from "../icons/icons";

export const DownloadCta = component$(() => {
  return (
    <section
      id="download"
      class="bg-primary text-primary-content overflow-hidden"
    >
      <div class="relative mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div
          class="bg-primary-content/10 pointer-events-none absolute top-8 -left-20 h-64 w-64 rounded-full"
          aria-hidden="true"
        ></div>
        <div
          class="bg-primary-content/10 pointer-events-none absolute top-1/2 right-0 h-80 w-80 -translate-y-1/2 rounded-full"
          aria-hidden="true"
        ></div>
        <div
          class="bg-primary-content/5 pointer-events-none absolute right-1/4 bottom-0 h-40 w-40 rounded-full"
          aria-hidden="true"
        ></div>

        <div class="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-12 lg:flex-row lg:items-end lg:justify-center lg:gap-25">
          <div class="max-w-xl py-16 text-center lg:py-20 lg:pb-24 lg:text-left">
            <h2 class="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Start your shared budget today
            </h2>
            <p class="text-primary-content/90 mt-4 text-lg sm:text-xl">
              Free on Android and the web. Invite your people in a minute.
            </p>
            <div class="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <a
                href="https://play.google.com/store/apps/details?id=com.airshade.zherani"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-neutral gap-2"
              >
                <GooglePlayIcon />
                <span>Get it on Google Play</span>
              </a>
              <a
                href="https://app.zherani.my.id"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-outline border-primary-content text-primary-content hover:border-primary-content hover:bg-primary-content/10 hover:text-primary-content gap-2"
              >
                <GlobeIcon />
                <span>Open in browser</span>
              </a>
            </div>
            <p class="text-primary-content/70 mt-5 text-sm">
              Free plan · Premium monthly or yearly, on Android and web
            </p>
          </div>

          <div class="relative flex justify-center lg:justify-end">
            <div
              class="bg-primary-content/10 pointer-events-none absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full lg:right-8 lg:left-auto lg:translate-x-0"
              aria-hidden="true"
            ></div>
            <PhoneFrame
              src="/imgs/screens/history.webp"
              alt="Zherani history calendar with daily totals and a monthly summary"
              class="relative z-10 mb-[-6rem] lg:mb-[-8rem]"
              sizeClass="w-[240px] sm:w-[260px] lg:w-[280px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
});
