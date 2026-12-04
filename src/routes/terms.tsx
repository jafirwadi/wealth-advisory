import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { termsSections } from "@/content/legal";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  component: () => (
    <LegalPage
      label="Terms"
      title="Terms of use"
      intro="The basis on which this website and its content are provided."
      sections={termsSections}
    />
  ),
  head: () =>
    pageHead({
      title: "Terms of Use",
      description: "Terms governing use of the Meridian Wealth Partners website and its educational content.",
      path: "/terms",
    }),
});
