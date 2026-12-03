import { component$ } from "@builder.io/qwik";

/**
 * Real reviews from Product Hunt and Fazier, trimmed with "…" where shortened.
 * `highlight` must appear word for word in `text`; it gets marked in the card.
 */
const TESTIMONIALS = [
  {
    name: "Elliot Ma",
    text: "Shared money is such an awkward thing to track. Every couple I know is running some mix of a spreadsheet, Venmo screenshots, and ‘I'll get you next time’ — and it always turns into a mild argument eventually. Having one place where you can both just see what's been spent takes the guesswork out of it.",
    highlight: "takes the guesswork out of it",
  },
  {
    name: "Roberto Brogi",
    text: "Framing this around shared workspaces rather than personal finance is the right wedge, since that's the case existing budgeting apps handle worst.",
    highlight: "the right wedge",
  },
  {
    name: "Gal Dayan",
    text: "The real problem Zherani solves is visibility and trust in shared finances. … Having a single source of truth where everyone can see expenses in real-time, categorized and organized, removes the friction that kills collaborative money management.",
    highlight: "visibility and trust in shared finances",
  },
  {
    name: "Hafize",
    text: "The shared workspaces concept is genuinely useful, especially for couples and families who constantly argue over whose turn it is to track the shared credit card bill. Nice execution on making the collaborative angle feel native rather than bolted on.",
    highlight: "feel native rather than bolted on",
  },
] as const;

const AVATAR_COLORS = [
  "bg-primary/15 text-primary",
  "bg-secondary/25 text-base-content",
  "bg-accent/30 text-base-content",
  "bg-info/20 text-base-content",
] as const;

const REVIEW_LINKS = [
  {
    href: "https://www.producthunt.com/products/zherani-shared-money-manager",
    label: "Read reviews on Product Hunt",
  },
  {
    href: "https://fazier.com/launches/zherani-shared-money-manager",
    label: "See Zherani on Fazier",
  },
] as const;

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export const Testimonials = component$(() => {
  return (
    <section id="testimonials" class="bg-base-200">
      <div class="mx-auto max-w-screen-xl px-4 py-20 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <p class="text-primary text-sm font-semibold tracking-wider uppercase">
            Reviews
          </p>
          <h2 class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            What people are saying
          </h2>
          <p class="text-base-content/70 mt-4 text-lg">
            From reviews on Product Hunt and Fazier.
          </p>
        </div>

        <div class="mx-auto mt-14 max-w-5xl columns-1 gap-6 md:columns-2">
          {TESTIMONIALS.map((t, index) => {
            const [before, after] = t.text.split(t.highlight);
            return (
              <figure
                key={t.name}
                class="bg-base-100 ring-base-content/5 mb-6 break-inside-avoid rounded-2xl p-7 shadow-sm ring-1 transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-8"
              >
                <svg
                  viewBox="0 0 32 24"
                  class="text-primary/40 h-6 w-8"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M0 24V14.4C0 6.4 4.3 1.6 12 0l1.4 3.2C9 4.6 6.8 7.4 6.6 11.2H12V24H0zm18 0V14.4C18 6.4 22.3 1.6 30 0l1.4 3.2c-4.4 1.4-6.6 4.2-6.8 8H30V24H18z" />
                </svg>
                <blockquote class="text-base-content/80 mt-5 text-[1.05rem] leading-relaxed">
                  <p>
                    {before}
                    <mark class="bg-primary/15 text-base-content rounded px-1 font-semibold">
                      {t.highlight}
                    </mark>
                    {after}
                  </p>
                </blockquote>
                <figcaption class="border-base-200 mt-6 flex items-center gap-3 border-t pt-5">
                  <span
                    class={[
                      "grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-bold",
                      AVATAR_COLORS[index % AVATAR_COLORS.length],
                    ]}
                    aria-hidden="true"
                  >
                    {initials(t.name)}
                  </span>
                  <span>
                    <span class="text-base-content block font-semibold">
                      {t.name}
                    </span>
                    <span class="text-base-content/60 block text-sm">
                      Launch reviewer
                    </span>
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>

        <div class="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {REVIEW_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              class="link link-hover text-primary font-semibold"
            >
              {link.label} →
            </a>
          ))}
        </div>
      </div>
    </section>
  );
});
