import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { privacySections } from "@/content/legal";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  component: () => (
    <LegalPage
      label="Privacy"
      title="Privacy notice"
      intro="How personal information provided through this website is intended to be handled."
      sections={privacySections}
    />
  ),
  head: () =>
    pageHead({
      title: "Privacy Notice",
      description: "How Meridian Wealth Partners intends to handle personal information collected through this website.",
      path: "/privacy",
    }),
});
