import { component$ } from "@builder.io/qwik";

const FAQS = [
  {
    question: "What is Zherani?",
    answer:
      "Zherani is a money manager built for sharing. You create a workspace, invite the people you share money with, and everyone tracks expenses, income and budgets in the same place. It works just as well on your own.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Zherani is free to use, with a limit on the number of transactions. Premium removes the limit and adds recurring transactions. You can pay monthly or yearly, and you'll see the exact price before you subscribe. Both plans are subscriptions; there's no one-time purchase.",
  },
  {
    question: "Where can I get Premium?",
    answer:
      "On Android, subscribe in the app through Google Play, which shows the price in your local currency. On the web (including iPhone), subscribe at app.zherani.my.id with a secure checkout powered by Polar. Premium is tied to your account, so wherever you subscribe, it works on both Android and the web.",
  },
  {
    question: "Is there an iPhone app?",
    answer:
      "Not yet. On iPhone, use the web version at app.zherani.my.id in Safari or any other browser. It's the same Zherani as the Android app.",
  },
  {
    question: "How does sharing a workspace work?",
    answer:
      "Send an invite link or email from your workspace. Once someone joins, they see the workspace's expenses, budgets and accounts as they're added, including who added each one and when.",
  },
  {
    question: "Can I keep personal and shared money separate?",
    answer:
      "Yes. Create as many workspaces as you need, for example one for personal spending, one for the household and one for freelance work. Each has its own accounts, categories and members.",
  },
  {
    question: "What happens when I go over budget?",
    answer:
      "If an expense would push a category over its budget, Zherani shows a warning and asks you to confirm before saving it. You can still save it, but you'll know before the money is gone, not after.",
  },
  {
    question: "Which currencies are supported?",
    answer:
      "All of them. Zherani supports every currency in the world, so it works wherever you live or travel.",
  },
  {
    question: "How is my data handled?",
    answer:
      "Privacy-first design — your data stays secure. Workspaces are isolated, you control sharing via invitations or links, data is encrypted in transit, and you can request that data be deleted.",
  },
] as const;

export const FAQ = component$(() => {
  return (
    <section id="FAQ" class="bg-base-100">
      <div class="mx-auto max-w-screen-md px-4 py-20 sm:px-6 lg:px-8">
        <div class="text-center">
          <h2 class="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Frequently asked questions
          </h2>
          <p class="text-base-content/70 mt-4 text-lg">
            Pricing, iPhone support, sharing and more.
          </p>
        </div>

        <div class="mt-12 space-y-3">
          {FAQS.map((faq) => (
            <div
              key={faq.question}
              class="collapse-arrow border-base-300 bg-base-100 collapse border"
            >
              <input type="radio" name="zherani-faq" />
              <div class="collapse-title text-base-content font-semibold">
                {faq.question}
              </div>
              <div class="collapse-content text-base-content/70">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});
