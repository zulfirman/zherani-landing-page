import { component$ } from "@builder.io/qwik";
import { PhoneShot } from "../phone-shot/phone-shot";

const SHOTS = [
  {
    src: "/imgs/screenshots/balances.webp",
    alt: "All account balances in one place, with the grand total on top",
  },
  {
    src: "/imgs/screenshots/account-history.webp",
    alt: "An account ledger with the running balance after every transaction",
  },
  {
    src: "/imgs/screenshots/search.webp",
    alt: "Searching transactions by category, member and date range",
  },
  {
    src: "/imgs/screenshots/recurring.webp",
    alt: "Recurring bills that are recorded automatically on schedule",
  },
] as const;

export const Screenshots = component$(() => {
  return (
    <section id="screenshots" class="bg-base-200">
      <div class="mx-auto max-w-screen-xl px-4 py-20 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <h2 class="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            See Zherani in action
          </h2>
          <p class="text-base-content/70 mt-4 text-lg">
            Account balances, ledgers, search and bills that log themselves.
          </p>
        </div>

        <div class="carousel carousel-center mt-14 w-full gap-6 px-2 py-4">
          {SHOTS.map((shot) => (
            <div key={shot.src} class="carousel-item">
              <PhoneShot src={shot.src} alt={shot.alt} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});
