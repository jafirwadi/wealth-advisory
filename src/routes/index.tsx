import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { AllocationBands, HorizonChart, IllustrativeNote } from "@/components/site/AllocationVisual";
import { ComparisonTable } from "@/components/site/ComparisonTable";
import { CtaBand } from "@/components/site/CtaBand";
import { Faq } from "@/components/site/Faq";
import { Photo } from "@/components/site/Photo";
import { SectionHeading } from "@/components/site/Section";
import { articles, AUTHOR } from "@/content/articles";
import { caseStudies } from "@/content/caseStudies";
import { homeFaqs } from "@/content/faqs";
import { services } from "@/content/services";
import { pageHead } from "@/lib/seo";

const DESCRIPTION =
  "Independent wealth advisory for individuals and families in Toronto. Thoughtful advice for complex financial decisions, grounded in research and plain language.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => {
    const head = pageHead({
      title: "Meridian Wealth Partners — Independent Wealth Advisory in Toronto",
      description: DESCRIPTION,
      path: "/",
      image: "hero",
    });
    return {
      ...head,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FinancialService",
            name: "Meridian Wealth Partners",
            serviceType: "Financial advisory",
            areaServed: "Toronto, Ontario, Canada",
          }),
        },
      ],
    };
  },
});

const POSITIONING = [
  {
    title: "Independent perspective",
    body: "Advice shaped by your circumstances and our own research, explained so you can judge it for yourself.",
  },
  {
    title: "Research-led decisions",
    body: "Evidence and reasoning before conviction. We show our thinking, including what we are unsure of.",
  },
  {
    title: "Advice built around you",
    body: "Your life sets the plan. The portfolio follows from it, not the other way around.",
  },
];

const PRINCIPLES = [
  {
    title: "Think in decades, not headlines",
    body: "Daily news rarely changes a sound long-term plan. We ask whether an event alters your goals, your horizon or your capacity for risk.",
  },
  {
    title: "Understand risk before return",
    body: "We start with what a bad year would mean for your life, in dollars and consequences, and build from there.",
  },
  {
    title: "Keep the plan personal",
    body: "Two families with the same wealth can need entirely different plans. Yours should be recognisably your own.",
  },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-border">
        <div className="container-page grid gap-12 pt-12 pb-16 lg:grid-cols-12 lg:gap-10 lg:pt-20 lg:pb-24">
          <div className="lg:col-span-6 lg:pt-6 xl:pr-6">
            <p className="eyebrow">Independent Wealth Advisory · Toronto</p>
            <h1 className="mt-6 text-[2.75rem] leading-[1.04] sm:text-6xl xl:text-[4.4rem]">
              Clarity for the wealth you've built.{" "}
              <em className="text-gold-deep">Perspective for what comes next.</em>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Thoughtful advice for individuals and families navigating complex financial decisions:
              a business sale, a transition into retirement, wealth meant to last beyond one
              generation. Grounded in research, and explained in plain language.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Button asChild size="lg">
                <Link to="/approach">Read our investment philosophy →</Link>
              </Button>
              <Link to="/insights" className="link-underline text-sm font-medium">
                Explore our insights
              </Link>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="ml-auto w-full sm:w-[86%]">
              <Photo
                name="hero"
                ratio={4 / 5}
                priority
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 80vw, 100vw"
                className="rounded-sm"
              />
            </div>
            <aside
              aria-label="Illustrative portfolio insight"
              className="relative -mt-24 mr-auto w-[92%] rounded-sm border border-border bg-card p-6 shadow-[0_24px_60px_-28px_color-mix(in_oklab,var(--navy)_45%,transparent)] sm:absolute sm:bottom-10 sm:left-0 sm:mt-0 sm:w-[21.5rem] sm:p-7"
            >
              <div className="flex items-baseline justify-between gap-4">
                <p className="eyebrow">Portfolio insight</p>
                <p className="text-[0.805rem] tracking-wide text-muted-foreground">Illustrative</p>
              </div>
              <p className="mt-3 font-serif text-2xl leading-tight">Allocation by purpose, not by product</p>
              <div className="mt-5">
                <AllocationBands compact />
              </div>
              <IllustrativeNote className="mt-5 border-t border-border pt-4" />
            </aside>
          </div>
        </div>
      </section>

      {/* Positioning strip */}
      <section aria-label="What defines Meridian" className="border-b border-border bg-card">
        <div className="container-page grid divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {POSITIONING.map((item, index) => (
            <div key={item.title} className="py-9 md:px-9 md:py-12 md:first:pl-0 md:last:pr-0">
              <p className="font-serif text-lg text-gold-deep">0{index + 1}</p>
              <h2 className="mt-2 text-[1.75rem] leading-tight">{item.title}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy teaser */}
      <section className="container-page py-20 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Our philosophy"
              title="Good advice starts with better questions."
              intro="Before recommending anything, we want to understand what your wealth is for, what would threaten it, and what you would never want to compromise. The answers shape everything that follows."
            />
            <Link to="/approach" className="link-underline mt-8 inline-block text-sm font-medium">
              How we think about advice →
            </Link>
            <figure className="mt-12 rounded-sm border border-border bg-card p-6">
              <HorizonChart />
              <figcaption className="mt-3">
                <IllustrativeNote />
              </figcaption>
            </figure>
          </div>
          <ol className="lg:col-span-6 lg:col-start-7">
            {PRINCIPLES.map((principle, index) => (
              <li
                key={principle.title}
                className="grid grid-cols-[auto_minmax(0,1fr)] gap-6 border-t border-border py-9 first:border-navy last:border-b sm:gap-10"
              >
                <span className="font-serif text-4xl leading-none text-gold-deep" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-3xl leading-tight">{principle.title}</h3>
                  <p className="mt-3 max-w-lg leading-relaxed text-muted-foreground">{principle.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Services overview */}
      <section className="border-y border-border bg-stone/55">
        <div className="container-page py-20 lg:py-28">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Services"
              title="Four disciplines, one coherent plan"
              intro="Each area is useful on its own. They are most valuable when decisions in one are made with the others in view."
            />
            <Link to="/services" className="link-underline shrink-0 text-sm font-medium">
              All services →
            </Link>
          </div>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2">
            {services.map((service, index) => (
              <li key={service.slug} className="bg-background">
                <Link
                  to="/services/$slug"
                  params={{ slug: service.slug }}
                  className="group flex h-full flex-col p-8 transition-colors hover:bg-card lg:p-10"
                >
                  <span className="eyebrow">0{index + 1}</span>
                  <h3 className="mt-4 text-3xl leading-tight">{service.name}</h3>
                  <p className="mt-3 grow leading-relaxed text-muted-foreground">{service.summary}</p>
                  <span className="mt-7 text-sm font-medium">
                    <span className="link-underline">Learn more</span>{" "}
                    <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Case studies */}
      <section className="container-page py-20 lg:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Illustrative scenarios"
            title="How the thinking applies"
            intro="Three hypothetical situations, written to show how questions are framed. They are not accounts of real clients and describe no outcomes."
          />
          <Link to="/case-studies" className="link-underline shrink-0 text-sm font-medium">
            Read the scenarios →
          </Link>
        </div>
        <ul className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {caseStudies.map((study) => (
            <li key={study.id}>
              <Link to="/case-studies" hash={study.id} className="group block">
                <Photo
                  name={study.image}
                  ratio={3 / 2}
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="rounded-sm transition-opacity group-hover:opacity-90"
                />
                <p className="eyebrow mt-6">{study.label}</p>
                <h3 className="mt-3 text-[1.7rem] leading-tight group-hover:text-gold-deep">{study.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{study.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Insights */}
      <section className="border-y border-border bg-card">
        <div className="container-page py-20 lg:py-28">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Insights"
              title="Reading before deciding"
              intro="Plain-language writing on markets, planning and family wealth. Take what is useful."
            />
            <Link to="/insights" className="link-underline shrink-0 text-sm font-medium">
              Visit the journal →
            </Link>
          </div>
          <ul className="mt-12 border-t border-navy">
            {articles.map((article) => (
              <li key={article.slug} className="border-b border-border">
                <Link
                  to="/insights/$slug"
                  params={{ slug: article.slug }}
                  className="group grid gap-3 py-8 md:grid-cols-12 md:items-baseline md:gap-8"
                >
                  <span className="eyebrow md:col-span-2">{article.category}</span>
                  <span className="md:col-span-7">
                    <span className="block font-serif text-[1.7rem] leading-tight group-hover:text-gold-deep sm:text-3xl">
                      {article.title}
                    </span>
                    <span className="mt-2 block leading-relaxed text-muted-foreground">{article.excerpt}</span>
                  </span>
                  <span className="text-sm text-muted-foreground md:col-span-3 md:text-right">
                    {AUTHOR} · {article.readingMinutes} min read
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Comparison */}
      <section className="container-page py-20 lg:py-28">
        <SectionHeading
          eyebrow="A fair comparison"
          title="What an advisory relationship can look like"
          intro="Not every investor needs ongoing advice. If you are weighing the difference, this is how we would describe it."
        />
        <div className="mt-12">
          <ComparisonTable />
        </div>
        <Link to="/approach" hash="comparison" className="link-underline mt-8 inline-block text-sm font-medium">
          See the full approach →
        </Link>
      </section>

      {/* FAQ teaser */}
      <section className="border-t border-border bg-stone/55">
        <div className="container-page grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Reasonable scepticism"
              title="Questions worth asking any advisor"
              intro="Including us. Here are three we hear most."
            />
            <Link to="/approach" hash="questions" className="link-underline mt-8 inline-block text-sm font-medium">
              All questions &amp; answers →
            </Link>
          </div>
          <div className="lg:col-span-8">
            <Faq items={homeFaqs} idPrefix="home-faq" />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
