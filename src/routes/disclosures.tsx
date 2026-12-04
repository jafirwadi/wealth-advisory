import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/site/PageHero";
import { Placeholder } from "@/components/site/Placeholder";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/disclosures")({
  component: DisclosuresPage,
  head: () =>
    pageHead({
      title: "Regulatory Information & Disclosures",
      description:
        "Regulatory information and important disclosures for Meridian Wealth Partners, including the limits of the educational content on this website.",
      path: "/disclosures",
    }),
});

const FIRM_DETAILS = [
  ["Legal entity name", "Registered legal name of the firm"],
  ["Registration", "Registration category, regulator(s) and jurisdictions"],
  ["Membership", "Any applicable self-regulatory or investor-protection memberships"],
  ["Compensation", "How the firm and its advisors are compensated, including any third-party payments"],
  ["Standard of care", "The duty of care owed to clients and where it is documented"],
  ["Conflicts of interest", "Summary of material conflicts and how they are addressed"],
  ["Custody", "Where client assets are held and by whom"],
  ["Complaints", "Complaint-handling process and escalation options"],
] as const;

const GENERAL = [
  {
    heading: "General information only",
    body: "Content on this website is educational. It is not investment, tax, legal or accounting advice and is not a recommendation or an offer to buy or sell any security. It does not consider your objectives, financial situation or needs.",
  },
  {
    heading: "Investment risk",
    body: "All investing involves risk, including the possible loss of principal. Diversification and asset allocation do not ensure a profit or protect against loss. Past performance does not guarantee future results.",
  },
  {
    heading: "No performance claims",
    body: "This website does not present investment performance, assets under management, client numbers, rankings or awards.",
  },
  {
    heading: "Illustrative scenarios and charts",
    body: "Case studies are hypothetical and created for education; they do not describe real clients or outcomes. Charts and allocation illustrations are abstract, carry no values and are not recommendations.",
  },
  {
    heading: "Tax and legal matters",
    body: "Meridian Wealth Partners does not provide tax or legal advice. References to Canadian tax or estate concepts are general, may change, and should be confirmed with a qualified accountant or lawyer.",
  },
  {
    heading: "Website forms",
    body: "Forms on this website, including time requests, are not currently connected to a delivery, storage or scheduling system. A submitted request is not a confirmed appointment and does not create a client relationship.",
  },
];

function DisclosuresPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Disclosures" }]}
        eyebrow="Legal"
        title="Regulatory information & disclosures"
        intro="What you should know about this firm and about the limits of the information on this website."
      />
      <div className="container-page py-14 lg:py-20">
        <div className="max-w-4xl">
          <section aria-labelledby="firm-details">
            <h2 id="firm-details" className="text-4xl leading-tight">
              Firm-specific information
            </h2>
            <p className="mt-4 rounded-sm border border-dashed border-gold bg-gold/10 p-5 text-sm leading-relaxed">
              <strong className="font-semibold">To be supplied and verified.</strong> The items below
              are placeholders. No registration, membership, licence or compensation detail has been
              asserted on this website. Each must be completed by the firm and reviewed by compliance
              before launch.
            </p>
            <dl className="mt-8 border-t border-navy">
              {FIRM_DETAILS.map(([term, detail]) => (
                <div key={term} className="grid gap-2 border-b border-border py-5 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-8">
                  <dt className="text-sm font-medium">{term}</dt>
                  <dd className="text-sm leading-relaxed">
                    <Placeholder>To be supplied: {detail}</Placeholder>
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="general-disclosures" className="mt-16">
            <h2 id="general-disclosures" className="text-4xl leading-tight">
              General disclosures
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">Draft copy, subject to legal review.</p>
            <div className="mt-8 grid gap-x-12 gap-y-10 sm:grid-cols-2">
              {GENERAL.map((item) => (
                <div key={item.heading}>
                  <h3 className="text-2xl leading-tight">{item.heading}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
