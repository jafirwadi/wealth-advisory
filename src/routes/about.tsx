import { createFileRoute, Link } from "@tanstack/react-router";

import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Photo } from "@/components/site/Photo";
import { Placeholder } from "@/components/site/Placeholder";
import { SectionHeading } from "@/components/site/Section";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () =>
    pageHead({
      title: "About",
      description:
        "Meridian Wealth Partners is a boutique wealth advisory firm in Toronto built on a few principles: independence of thought, plain language and advice shaped around each family.",
      path: "/about",
      image: "skyline",
    }),
});

const PRINCIPLES = [
  {
    title: "Candour over comfort",
    body: "We would rather tell you something unwelcome and true than something reassuring and vague. That includes saying when we do not know.",
  },
  {
    title: "Plain language",
    body: "If we cannot explain a recommendation without jargon, we do not understand it well enough to make it.",
  },
  {
    title: "Fewer, deeper relationships",
    body: "A boutique firm is a deliberate choice. Considered advice takes time, and time is finite.",
  },
  {
    title: "Education first",
    body: "We publish how we think so that you can evaluate us before you ever speak with us, and so that you ask harder questions when you do.",
  },
];

const MODEL = [
  {
    title: "One coordinated view",
    body: "Investments, planning, retirement, estate and tax considerations are discussed together, because decisions in one area change the others.",
  },
  {
    title: "Alongside your professionals",
    body: "We work with your accountant and lawyer rather than around them. Tax and legal advice remains with those qualified to give it.",
  },
  {
    title: "A written plan",
    body: "What we agree is documented in plain terms, with the reasoning, so it can be revisited and challenged.",
  },
];

function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About" }]}
        eyebrow="About Meridian"
        title="A small firm with a long view."
        intro="Meridian Wealth Partners is a boutique wealth advisory firm in Toronto, serving individuals and families whose financial lives have become complex enough to deserve careful thought."
        image="skyline"
      />

      <section className="container-page py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Why Meridian" title="A fixed line to navigate by" />
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground lg:col-span-7">
            <p>
              A meridian is a line of reference: fixed, unglamorous and indispensable to anyone trying
              to work out where they are. We chose the name because we think good advice does the same
              job. It does not predict the weather. It tells you where you stand and which way you are
              heading.
            </p>
            <p>
              The firm is organised around a simple observation. People with significant wealth are
              rarely short of products or opinions. What is harder to find is someone who will take
              the time to understand the whole picture, explain trade-offs honestly and stay with the
              plan as life changes.
            </p>
            <p>
              We have tried to build a practice that does those few things well, and to be transparent
              about how we think so that you can judge for yourself.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="container-page py-20 lg:py-28">
          <SectionHeading eyebrow="Principles" title="What we hold ourselves to" />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2">
            {PRINCIPLES.map((item, index) => (
              <li key={item.title} className="bg-card p-8 lg:p-10">
                <span className="font-serif text-xl text-gold-deep" aria-hidden="true">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-3xl leading-tight">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page py-20 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Service model"
              title="How we work with families"
              intro="The structure is simple by design."
            />
            <ul className="mt-8 border-t border-navy">
              {MODEL.map((item) => (
                <li key={item.title} className="border-b border-border py-6">
                  <h3 className="text-2xl leading-tight">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{item.body}</p>
                </li>
              ))}
            </ul>
            <Link to="/approach" className="link-underline mt-8 inline-block text-sm font-medium">
              Read our approach in full →
            </Link>
          </div>
          <Photo name="office" ratio={4 / 5} sizes="(min-width: 1024px) 45vw, 100vw" className="rounded-sm" />
        </div>
      </section>

      <section className="border-y border-border bg-stone/55">
        <div className="container-page grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-20 lg:py-24">
          <Photo
            name="hero"
            ratio={4 / 3}
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="rounded-sm"
          />
          <div>
            <p className="eyebrow">Toronto</p>
            <h2 className="mt-4 text-4xl leading-[1.1] sm:text-5xl">Rooted in the city we serve</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Toronto is a city of builders: founders, professionals, families who arrived with
                little and created a great deal. Much of the wealth here is first- or
                second-generation, often tied up in a business, a property or a single company's
                shares.
              </p>
              <p>
                That shapes the questions we hear. How to turn a life's work into lasting security.
                How to be fair to children with different paths. How to think across provincial and
                Canadian tax and estate rules with the right professionals at the table.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="People & credentials" title="Who you would work with" />
          </div>
          <div className="space-y-5 leading-relaxed text-muted-foreground lg:col-span-7">
            <p>
              You should know exactly who is advising you, what they are qualified and registered to
              do, and how to verify it independently. We will publish that information here once it
              has been confirmed, rather than describe it loosely.
            </p>
            <p className="text-foreground">
              <Placeholder>
                Firm to supply and verify: team members, roles, professional designations and
                registration details
              </Placeholder>
            </p>
            <p>
              <Link to="/disclosures" className="link-underline text-sm font-medium text-foreground">
                Regulatory information &amp; disclosures →
              </Link>
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
