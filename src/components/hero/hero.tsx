import { component$ } from "@builder.io/qwik";
import { PhoneFrame } from "../phone-frame/phone-frame";
import { GlobeIcon, GooglePlayIcon } from "../icons/icons";

export const Hero = component$(() => {
  return (
    <section
      id="hero"
      class="from-primary/15 via-base-100 to-base-100 relative overflow-x-hidden bg-linear-to-b"
    >
      <div class="mx-auto max-w-screen-xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div class="mx-auto flex max-w-7xl flex-col items-center gap-12 lg:flex-row lg:items-center lg:justify-center lg:gap-25">
          <div class="max-w-xl text-center lg:text-left">
            <p class="text-primary text-sm font-semibold tracking-wider uppercase">
              Zherani · Shared money manager
            </p>
            <h1 class="text-base-content mt-3 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Track money together with the people you love
            </h1>
            <p class="text-base-content/70 mt-5 text-lg sm:text-xl">
              Share a workspace with your partner, family or roommates. Everyone
              sees each expense the moment it's logged, and Zherani warns you
              before a category goes over budget.
            </p>

            <div class="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <a
                href="https://play.google.com/store/apps/details?id=com.airshade.zherani"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary gap-2"
              >
                <GooglePlayIcon />
                <span>Get it on Google Play</span>
              </a>
              <a
                href="https://app.zherani.my.id"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-outline gap-2"
              >
                <GlobeIcon />
                <span>Open in browser</span>
              </a>
            </div>

            <p class="text-base-content/60 mt-6 text-sm">
              Free plan · Android & web (works on iPhone) · Any currency
            </p>
          </div>

          <div class="flex justify-center lg:justify-end">
            <PhoneFrame
              src="/imgs/screens/transactions.webp"
              alt="Logging an expense in Zherani: pick a workspace, account and category"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
});
