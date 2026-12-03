import { component$ } from "@builder.io/qwik";
import { PhoneFrame } from "../phone-frame/phone-frame";

const FEATURE_BLOCKS = [
  {
    title: "Invite your people",
    description:
      "Share a workspace with your partner, family or roommates. Everyone works from the same accounts, categories and budgets, so nobody has to send screenshots or ask who paid.",
    points: [
      "Invite by email or with a link",
      "See everyone in the member list",
      "The workspace owner controls who can join",
    ],
    src: "/imgs/screens/share.webp",
    alt: "Sharing a Zherani workspace by email or link",
  },
  {
    title: "See who changed what",
    description:
      "Every change in a workspace is logged with who made it and when. No more guessing who bought what or who edited the rent.",
    points: [
      "A full activity log for each workspace",
      "Filter the log by member",
      "Every transaction shows who created it",
    ],
    src: "/imgs/screens/activity.webp",
    alt: "Zherani activity log showing expenses added by each member",
  },
  {
    title: "Keep personal and business money apart",
    description:
      "Give each part of your life its own workspace, with its own accounts, categories and members, so household spending never mixes with business income.",
    points: [
      "Separate workspaces for home, business or a trip",
      "Each with its own accounts and categories",
      "Switch between workspaces in a tap",
    ],
    src: "/imgs/screens/workspaces.webp",
    alt: "Switching between the Mitchell Household and Business workspaces",
  },
  {
    title: "Set budgets, stay on track",
    description:
      "Set a monthly limit for each category and watch the progress as the month goes. If a new expense would push a category over its limit, Zherani warns you and asks you to confirm before saving it.",
    points: [
      "Monthly limits per category",
      "Live progress, with how much is left or over",
      "An overspend warning before you save",
    ],
    src: "/imgs/screens/budget.webp",
    alt: "Zherani monthly budget planning with progress per category",
  },
  {
    title: "Know where it went",
    description:
      "Monthly insights sum up what came in, what went out and how much you saved, then break your spending down by category.",
    points: [
      "Breakdown by category",
      "Spending trends compared with last month",
      "Budget vs. actual for each category",
    ],
    src: "/imgs/screens/insights.webp",
    alt: "Zherani monthly insights with income, expenses and savings rate",
  },
] as const;

const SMART_FEATURES = [
  {
    title: "Log it in seconds",
    description:
      "Record expenses and income with categories and quick amounts.",
  },
  {
    title: "Every transaction, one calendar",
    description: "Review each month day by day, with daily totals.",
  },
  {
    title: "All balances in one place",
    description:
      "Every account side by side, with a running balance and transfers between accounts.",
  },
  {
    title: "Find any transaction",
    description: "Filter by category, account, member and date.",
  },
  {
    title: "Bills that log themselves",
    description:
      "Salary, rent and subscriptions recorded on schedule (Premium).",
  },
  {
    title: "Any currency, any device",
    description:
      "Every world currency, on Android or in any browser, iPhone included.",
  },
] as const;

export const Features = component$(() => {
  return (
    <section id="features" class="bg-base-100">
      <div class="mx-auto max-w-screen-xl px-4 py-20 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-3xl text-center">
          <h2 class="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Built for money you share
          </h2>
          <p class="text-base-content/70 mt-4 text-lg">
            Most budgeting apps assume one person, one wallet. Zherani is made
            for households, couples and groups, and works just as well when it's
            only you.
          </p>
        </div>

        <div class="mt-16 space-y-20 lg:space-y-28">
          {FEATURE_BLOCKS.map((feature, index) => {
            const reverse = index % 2 === 1;
            return (
              <div
                key={feature.title}
                class={[
                  "mx-auto flex max-w-7xl flex-col items-center gap-12 lg:justify-center lg:gap-20",
                  reverse ? "lg:flex-row-reverse" : "lg:flex-row",
                ]}
              >
                <div class="flex shrink-0 justify-center">
                  <PhoneFrame src={feature.src} alt={feature.alt} />
                </div>
                <div class="max-w-xl text-center lg:text-left">
                  <h3 class="text-2xl font-bold sm:text-3xl">
                    {feature.title}
                  </h3>
                  <p class="text-base-content/70 mt-4 text-lg">
                    {feature.description}
                  </p>
                  <ul class="mt-6 space-y-3 text-left">
                    {feature.points.map((point) => (
                      <li key={point} class="text-base-content/80 flex gap-3">
                        <span
                          class="bg-primary mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          aria-hidden="true"
                        ></span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <div class="mt-24">
          <h3 class="text-center text-2xl font-bold sm:text-3xl">
            Plus everything you need day to day
          </h3>
          <ul class="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {SMART_FEATURES.map((item) => (
              <li key={item.title}>
                <h4 class="text-base-content text-lg font-semibold">
                  {item.title}
                </h4>
                <p class="text-base-content/70 mt-2">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
});
