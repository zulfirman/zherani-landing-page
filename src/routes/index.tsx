import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { Header } from "../components/header/header";
import { Hero } from "../components/hero/hero";
import { HowItWorks } from "../components/how-it-works/how-it-works";
import { Features } from "../components/features/features";
import { Screenshots } from "../components/screenshots/screenshots";
import { UseCases } from "../components/use-cases/use-cases";
import { FAQ } from "../components/faq/faq";
import { Testimonials } from "../components/testimonials/testimonials";
import { DownloadCta } from "../components/download-cta/download-cta";
import { Footer } from "../components/footer/footer";

const DESCRIPTION =
  "Zherani is a shared money manager. Share a budget with your partner, family or roommates, see every expense as it's added, and get a warning before you overspend. Free on Android and the web.";

export default component$(() => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        {/* Stats hidden until real Play Store numbers are available: <Stats /> */}
        <HowItWorks />
        <Features />
        <Screenshots />
        <UseCases />
        <Testimonials />
        <FAQ />
        <DownloadCta />
      </main>
      <Footer />
    </>
  );
});

export const head: DocumentHead = {
  title: "Zherani: Shared Money Manager",
  meta: [
    {
      name: "description",
      content: DESCRIPTION,
    },
    {
      name: "keywords",
      content:
        "shared money manager, shared budget app, expense tracker, family budget, couples budget, roommate expenses, multi-currency expense tracker, budget planner",
    },
    {
      name: "robots",
      content: "index, follow",
    },
    {
      name: "theme-color",
      content: "#7dd3c0",
    },
    {
      property: "og:title",
      content: "Zherani: Shared Money Manager",
    },
    {
      property: "og:description",
      content: DESCRIPTION,
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:image",
      content: "https://zherani.my.id/imgs/og-image.jpg",
    },
    {
      property: "og:image:width",
      content: "1024",
    },
    {
      property: "og:image:height",
      content: "500",
    },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:image",
      content: "https://zherani.my.id/imgs/og-image.jpg",
    },
    {
      name: "twitter:title",
      content: "Zherani: Shared Money Manager",
    },
    {
      name: "twitter:description",
      content: DESCRIPTION,
    },
  ],
  links: [
    {
      rel: "preload",
      href: "/imgs/screens/transactions.webp",
      as: "image",
      type: "image/webp",
    },
  ],
};
