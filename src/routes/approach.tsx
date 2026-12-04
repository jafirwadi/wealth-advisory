import { createFileRoute, Link } from "@tanstack/react-router";

import { AllocationBands, HorizonChart, IllustrativeNote } from "@/components/site/AllocationVisual";
import { ComparisonTable } from "@/components/site/ComparisonTable";
import { CtaBand } from "@/components/site/CtaBand";
import { Faq } from "@/components/site/Faq";
import { PageHero } from "@/components/site/PageHero";
import { Photo } from "@/components/site/Photo";
import { SectionHeading } from "@/components/site/Section";
import { approachFaqs } from "@/content/faqs";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/approach")({
  component: ApproachPage,
  head: () =>
    pageHead({
      title: "Our Approach & Investment Philosophy",
      description:
        "How Meridian Wealth Partners thinks about advice: start with your life, understand risk as lived experience, diversify with intention, and revisit when life changes.",
      path: "/approach",
      image: "towers",
    }),
});

const BELIEFS = [
  {
    title: "Start with your life, not a model portfolio",
    body: [
      "A portfolio is a means. Before discussing investments we want to understand what your wealth needs to do, for whom, and by when: the commitments you have made, the options you want to keep open, the things you would not put at risk.",
      "Only then does it make sense to ask how capital should be arranged. Two families with identical balance sheets can, and often should, end up with different plans.",
    ],
  },
  {
    title: "Understand risk as a lived experience",
    body: [
      "Risk is usually presented as a statistic. It is experienced as a Tuesday morning when your accounts are down by a sum that would have bought a house. We translate risk into dollars and consequences, and we ask how previous declines actually felt.",
      "The aim is a plan you can live with in bad years, because a strategy abandoned at the wrong moment is worse than a more modest one that is kept.",
    ],
  },
  {
    title: "Diversify with intention",
    body: [
      "Owning many things is not the same as being diversified. We think about each holding in terms of its job: growth over decades, steadier income, behaving differently under stress, or simply being available when needed.",
      "Diversification cannot remove risk or guarantee against loss. Its purpose is to make sure no single disappointment can derail the plan.",
    ],
  },
  {
    title: "Stay disciplined through uncertainty",
    body: [
      "Markets will fall, sometimes sharply, and no one can reliably say when. We prefer to decide in calm conditions how a portfolio will be managed in difficult ones, and to write it down.",
      "Discipline is not stubbornness. It means distinguishing between new information about the world and new information about you.",
    ],
  },
  {
    title: "Review when life changes",
    body: [
      "The right moment to revisit a plan is rarely set by the calendar or the market. It is set by life: a sale, a retirement, a marriage, a birth, an illness, a loss.",
      "We keep a regular rhythm of review, and we expect the important conversations to be prompted by events in your life rather than in the news.",
    ],
  },
];

const PROCESS = [
  {
    step: "Listen",
    body: "We begin with open questions and few assumptions. What matters, what worries you, what has and has not worked before.",
  },
  {
    step: "Understand",
    body: "We assemble the full picture, including what you hold elsewhere, and describe it back to you in plain language.",
  },
  {
    step: "Build",
    body: "We set out a written plan with the reasoning behind it, the trade-offs involved and what would cause us to change it.",
  },
  {
    step: "Revisit",
    body: "We review against the plan, coordinate with your other advisors, and adjust when your circumstances do.",
  },
];

function ApproachPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Our Approach" }]}
        eyebrow="Our approach"
        title="Philosophy before products."
        intro="Anyone can show you a portfolio. We would rather show you how we think, so that you can decide whether it is how you would want decisions about your wealth to be made."
        image="towers"
      />

      {/* Beliefs */}
      <section className="container-page py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Investment philosophy"
                title="Five things we believe"
                intro="None of these ideas is novel. Holding to them consistently is the difficult part."
              />
            </div>
          </div>
          <ol className="lg:col-span-8">
            {BELIEFS.map((belief, index) => (
              <li
                key={belief.title}
                className="grid gap-4 border-t border-border py-10 first:border-navy first:pt-8 sm:grid-cols-[4rem_minmax(0,1fr)]"
              >
                <span className="font-serif text-3xl leading-none text-gold-deep" aria-hidden="true">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-3xl leading-tight sm:text-[2.1rem]">{belief.title}</h3>
                  <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
                    {belief.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Process */}
      <section className="bg-primary text-primary-foreground">
        <div className="container-page py-20 lg:py-28">
          <p className="eyebrow-on-dark">Process</p>
          <h2 className="mt-4 max-w-3xl text-4xl leading-[1.1] sm:text-5xl">
            Listen → Understand → Build → Revisit
          </h2>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-sm bg-ivory/15 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((item, index) => (
              <li key={item.step} className="bg-primary p-7 lg:p-8">
                <span className="text-xs tracking-[0.18em] text-gold">STEP {index + 1}</span>
                <h3 className="mt-4 text-3xl">{item.step}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/75">{item.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-ivory/65">
            The last step leads back to the first. A plan is revisited for as long as it is in use.
          </p>
        </div>
      </section>

      {/* Allocation illustration */}
      <section className="container-page py-20 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Allocation, in the abstract"
              title="Every dollar should have a job"
              intro="We find it more useful to describe a portfolio by the purposes it serves than by the products it holds. The illustration shows those purposes. It deliberately shows no percentages."
            />
            <p className="mt-6 leading-relaxed text-muted-foreground">
              How much belongs to each purpose depends on individual circumstances: your time horizon,
              spending needs, other assets, tax position and tolerance for risk. There is no
              allocation that is right in general.
            </p>
          </div>
          <figure className="rounded-sm border border-border bg-card p-7 sm:p-10 lg:col-span-7">
            <p className="eyebrow">Illustration</p>
            <p className="mt-3 font-serif text-3xl leading-tight">A portfolio described by purpose</p>
            <div className="mt-8">
              <AllocationBands />
            </div>
            <div className="mt-10 border-t border-border pt-8">
              <p className="text-sm font-medium">How emphasis may shift over a lifetime</p>
              <HorizonChart className="mt-4" />
            </div>
            <figcaption className="mt-6">
              <IllustrativeNote />
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Image + text row */}
      <section className="border-y border-border bg-stone/55">
        <div className="container-page grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-20 lg:py-24">
          <Photo name="pen" ratio={4 / 3} sizes="(min-width: 1024px) 45vw, 100vw" className="rounded-sm" />
          <div>
            <p className="eyebrow">In writing</p>
            <h2 className="mt-4 text-4xl leading-[1.1] sm:text-5xl">If it matters, it is written down</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Purposes, ranges, how and when a portfolio is rebalanced, what would cause a change of
              course. A written plan is something you can hold us to, share with your accountant and
              lawyer, and return to when markets test your resolve.
            </p>
            <Link to="/resources" className="link-underline mt-7 inline-block text-sm font-medium">
              Download our guide to asking better questions →
            </Link>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section id="comparison" className="container-page scroll-mt-24 py-20 lg:py-28">
        <SectionHeading
          eyebrow="A fair comparison"
          title="The Meridian approach and a typical transactional relationship"
          intro="Described as evenly as we can. Both models exist for good reasons, and the right one depends on what you need."
        />
        <div className="mt-12">
          <ComparisonTable />
        </div>
      </section>

      {/* FAQ */}
      <section id="questions" className="scroll-mt-24 border-t border-border bg-card">
        <div className="container-page grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Sceptical questions"
              title="What a careful person would ask"
              intro="We would ask these too. Where an answer depends on firm-specific details that must be verified, we have marked it rather than guessed."
            />
          </div>
          <div className="lg:col-span-8">
            <Faq items={approachFaqs} idPrefix="approach-faq" />
            <p className="mt-6 text-sm text-muted-foreground">
              More detail will be published on our{" "}
              <Link to="/disclosures" className="link-underline text-foreground">
                disclosures page
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
