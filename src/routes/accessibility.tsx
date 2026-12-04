import { createFileRoute, Link } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { accessibilitySections } from "@/content/legal";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/accessibility")({
  component: () => (
    <LegalPage
      label="Accessibility"
      title="Accessibility statement"
      intro="Our aim is a website that everyone can read, navigate and use."
      sections={accessibilitySections}
    >
      <p className="mt-8">
        <Link to="/contact" className="link-underline text-sm font-medium">
          Report an accessibility barrier →
        </Link>
      </p>
    </LegalPage>
  ),
  head: () =>
    pageHead({
      title: "Accessibility Statement",
      description: "Meridian Wealth Partners' commitment to an accessible website, and how to report a barrier.",
      path: "/accessibility",
    }),
});
