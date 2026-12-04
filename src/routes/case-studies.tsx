import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Photo } from "@/components/site/Photo";
import { GeneralInfoNote } from "@/components/site/Section";
import { caseStudies } from "@/content/caseStudies";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/case-studies")({
  component: CaseStudiesPage,
  head: () =>
    pageHead({
      title: "Case Studies — Illustrative Scenarios",
      description:
        "Three hypothetical scenarios showing how complex wealth questions can be framed: a business sale, a concentrated equity position and a multi-generational transfer.",
      path: "/case-studies",
      image: "corridor",
    }),
});

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="grid gap-3 border-t border-border py-7 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10">
      <h3 className="eyebrow pt-1">{title}</h3>
      <div className="leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}

function CaseStudiesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Case Studies" }]}
        eyebrow="Case studies"
        title="Illustrative scenarios."
        intro="These are hypothetical situations written for education. They are not accounts of real clients, contain no quotations and claim no results. Their purpose is to show how questions are framed before answers are sought."
      >
        <ul className="flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium">
          {caseStudies.map((study, index) => (
            <li key={study.id}>
              <a href={`#${study.id}`} className="link-underline">
                {index + 1}. {study.label}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <div className="container-page">
        {caseStudies.map((study, index) => (
          <article
            key={study.id}
            id={study.id}
            aria-labelledby={`${study.id}-title`}
            className="scroll-mt-24 border-b border-border py-16 last:border-b-0 lg:py-24"
          >
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <p className="inline-block rounded-full border border-gold px-3 py-1 text-[0.825rem] font-medium tracking-[0.14em] text-gold-deep uppercase">
                    Illustrative scenario {index + 1}
                  </p>
                  <h2 id={`${study.id}-title`} className="mt-5 text-4xl leading-[1.1] sm:text-[2.75rem]">
                    {study.title}
                  </h2>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{study.summary}</p>
                  <Photo
                    name={study.image}
                    ratio={3 / 2}
                    priority={index === 0}
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="mt-8 rounded-sm"
                  />
                </div>
              </div>
              <div className="border-b border-border lg:col-span-8">
                <Block title="Situation">
                  <div className="space-y-4">
                    {study.situation.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </Block>
                <Block title="Questions">
                  <ul className="space-y-3">
                    {study.questions.map((item) => (
                      <li key={item} className="font-serif text-[1.3rem] leading-snug text-foreground">
                        {item}
                      </li>
                    ))}
                  </ul>
                </Block>
                <Block title="Approach">
                  <ol className="space-y-3">
                    {study.approach.map((item, step) => (
                      <li key={item} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-2">
                        <span className="font-serif text-lg text-gold-deep" aria-hidden="true">
                          {step + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                </Block>
                <Block title="Considerations">
                  <ul className="space-y-3 text-sm">
                    {study.considerations.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Block>
              </div>
            </div>
          </article>
        ))}
        <div className="max-w-3xl pb-16">
          <GeneralInfoNote />
          <p className="mt-6">
            <Link to="/insights" className="link-underline text-sm font-medium">
              Continue reading in the journal →
            </Link>
          </p>
        </div>
      </div>

      <CtaBand />
    </>
  );
}
