import { component$ } from "@builder.io/qwik";

/**
 * Example ways people use Zherani. These are scenarios, not reviews:
 * real reviews live in the Testimonials section.
 */
const USE_CASES = [
  {
    who: "Couples",
    title: "One household budget",
    text: "Share one budget with your partner and see who spent what as it happens. No more arguing over receipts in the chat.",
  },
  {
    who: "Families",
    title: "Everyone on the same page",
    text: "Track income and daily spending in one workspace, so the whole family can see where the monthly budget stands.",
  },
  {
    who: "Roommates",
    title: "Shared costs in the open",
    text: "Log rent, utilities and groceries together, so everyone can see what the household spends.",
  },
  {
    who: "Friends",
    title: "Trips and events",
    text: "Give a trip or an event its own workspace and log shared costs as you go, without a spreadsheet.",
  },
  {
    who: "Individuals",
    title: "Better habits",
    text: "Get a warning before an expense pushes you over budget, not after the money is already gone.",
  },
  {
    who: "Freelancers",
    title: "Work and personal, apart",
    text: "Keep freelance income and personal spending in separate workspaces, each with its own accounts.",
  },
] as const;

export const UseCases = component$(() => {
  return (
    <section id="use-cases" class="bg-base-100">
      <div class="mx-auto max-w-screen-xl px-4 py-20 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <h2 class="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Built for how people actually share money
          </h2>
          <p class="text-base-content/70 mt-4 text-lg">
            On your own or with others, one app covers it.
          </p>
        </div>

        <ul class="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {USE_CASES.map((item) => (
            <li
              key={item.who}
              class="rounded-box border-base-300 bg-base-100 border p-6"
            >
              <span class="text-primary text-xs font-bold tracking-wider uppercase">
                {item.who}
              </span>
              <h3 class="text-base-content mt-2 text-lg font-semibold">
                {item.title}
              </h3>
              <p class="text-base-content/70 mt-2">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
});
