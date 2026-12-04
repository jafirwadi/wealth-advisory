import type { ReactNode } from "react";

import type { LegalSection } from "@/content/legal";
import { PageHero } from "./PageHero";
import { Placeholder } from "./Placeholder";

type LegalPageProps = {
  label: string;
  title: string;
  intro: string;
  sections: LegalSection[];
  children?: ReactNode;
};

export function LegalPage({ label, title, intro, sections, children }: LegalPageProps) {
  return (
    <>
      <PageHero crumbs={[{ label }]} eyebrow="Legal" title={title} intro={intro} />
      <div className="container-page py-14 lg:py-20">
        <div className="max-w-3xl">
          <p className="rounded-sm border border-dashed border-gold bg-gold/10 p-5 text-sm leading-relaxed">
            <strong className="font-semibold">Draft for legal review.</strong> This page contains
            placeholder policy copy. It must be reviewed, completed and approved by qualified legal
            and compliance professionals before this website is relied upon.
          </p>
          {sections.map((section) => (
            <section key={section.heading} className="mt-12">
              <h2 className="text-3xl leading-tight">{section.heading}</h2>
              <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
          {children}
          <p className="mt-12 border-t border-border pt-6 text-sm">
            <Placeholder>Firm to supply: effective date, responsible contact and legal entity name</Placeholder>
          </p>
        </div>
      </div>
    </>
  );
}
