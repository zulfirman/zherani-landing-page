import { component$ } from "@builder.io/qwik";

const STEPS = [
  {
    step: "01",
    title: "Create a workspace",
    description:
      "Set one up for your household, a trip, or your business, each with its own accounts, categories and currency.",
  },
  {
    step: "02",
    title: "Invite your people",
    description:
      "Invite your partner, family or roommates by email or link. Everyone sees the same expenses, with who added each one and when.",
  },
  {
    step: "03",
    title: "Track and stay on budget",
    description:
      "Log expenses in seconds and set a monthly limit for each category. If a new expense would push a category over, Zherani asks you to confirm before saving it.",
  },
] as const;

export const HowItWorks = component$(() => {
  return (
    <section id="how-it-works" class="bg-base-200">
      <div class="mx-auto max-w-screen-xl px-4 py-20 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <h2 class="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Up and running in three steps
          </h2>
          <p class="text-base-content/70 mt-4 text-lg">
            Use it on your own, or bring in the people you share money with.
          </p>
        </div>

        <ol class="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {STEPS.map((item) => (
            <li key={item.step} class="relative text-center md:text-left">
              <span class="text-primary text-sm font-bold tracking-wider">
                Step {item.step}
              </span>
              <h3 class="mt-3 text-xl font-semibold sm:text-2xl">
                {item.title}
              </h3>
              <p class="text-base-content/70 mt-3 text-base">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
});
