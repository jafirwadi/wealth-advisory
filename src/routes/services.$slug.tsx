import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { Faq } from "@/components/site/Faq";
import { PageHero } from "@/components/site/PageHero";
import { GeneralInfoNote, SectionHeading } from "@/components/site/Section";
import { getService, services } from "@/content/services";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData, params }) =>
    loaderData
      ? pageHead({
          title: loaderData.service.name,
          description: loaderData.service.summary,
          path: `/services/${params.slug}`,
          image: loaderData.service.image,
        })
      : pageHead({
          title: "Service not found",
          description: "This service page could not be found.",
          path: `/services/${params.slug}`,
          noindex: true,
        }),
  component: ServiceDetailPage,
  notFoundComponent: ServiceNotFound,
  errorComponent: ServiceError,
});

function ServiceNotFound() {
  return (
    <div className="container-page py-28 text-center">
      <p className="eyebrow">Not found</p>
      <h1 className="mt-4 text-5xl">We could not find that service</h1>
      <Link to="/services" className="link-underline mt-8 inline-block text-sm font-medium">
        View all services →
      </Link>
    </div>
  );
}

function ServiceError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="container-page py-28 text-center">
      <h1 className="text-5xl">This page did not load</h1>
      <Link to="/services" className="link-underline mt-8 inline-block text-sm font-medium">
        View all services →
      </Link>
    </div>
  );
}

function ServiceDetailPage() {
  const { service } = Route.useLoaderData();
  const others = services.filter((item) => item.slug !== service.slug);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", to: "/services" }, { label: service.name }]}
        eyebrow="Service"
        title={service.name}
        intro={service.intro}
        image={service.image}
      />

      <section className="container-page grid gap-14 py-20 lg:grid-cols-2 lg:gap-20 lg:py-24">
        <div>
          <h2 className="text-4xl leading-tight">Who it may help</h2>
          <ul className="mt-7 border-t border-navy">
            {service.whoItMayHelp.map((item) => (
              <li key={item} className="border-b border-border py-4 leading-relaxed text-muted-foreground">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-4xl leading-tight">Questions we help you address</h2>
          <ul className="mt-7 border-t border-navy">
            {service.questions.map((item) => (
              <li key={item} className="border-b border-border py-4 font-serif text-[1.35rem] leading-snug">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-border bg-stone/55">
        <div className="container-page py-20 lg:py-24">
          <SectionHeading eyebrow="Process" title="How the work unfolds" />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step, index) => (
              <li key={step.title} className="bg-background p-7">
                <span className="eyebrow">Step {index + 1}</span>
                <h3 className="mt-4 text-3xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page grid gap-14 py-20 lg:grid-cols-2 lg:gap-20 lg:py-24">
        <div>
          <p className="eyebrow">First meeting</p>
          <h2 className="mt-4 text-4xl leading-tight">What to expect, and what to bring</h2>
          <ul className="mt-7 space-y-5">
            {service.firstMeeting.map((item) => (
              <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 leading-relaxed text-muted-foreground">
                <span aria-hidden="true" className="mt-2.5 block h-px w-6 bg-gold" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-sm border border-border bg-card p-8 lg:p-10">
          <p className="eyebrow">Important considerations</p>
          <h2 className="mt-4 text-3xl leading-tight">What this service cannot promise</h2>
          <ul className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
            {service.considerations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <GeneralInfoNote className="mt-6 border-t border-border pt-5" />
        </div>
      </section>

      <section className="border-t border-border bg-card">
        <div className="container-page grid gap-12 py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Common questions" title={`About ${service.name.toLowerCase()}`} />
          </div>
          <div className="lg:col-span-8">
            <Faq items={service.faqs} idPrefix={`faq-${service.slug}`} />
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="container-page grid gap-10 py-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow-on-dark">When you are ready</p>
            <h2 className="mt-4 text-4xl leading-[1.1] sm:text-5xl">{service.ctaTitle}</h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-md leading-relaxed text-ivory/75">
              Tell us a little about your situation. There is no obligation, and nothing needs to move
              for a first conversation.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Button asChild variant="inverse" size="lg">
                <Link to="/contact">Start a conversation</Link>
              </Button>
              <Link to="/book" className="link-underline text-sm font-medium text-ivory">
                Request a preferred time →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <nav aria-label="Other services" className="container-page py-16">
        <h2 className="eyebrow">Other services</h2>
        <ul className="mt-6 grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-3">
          {others.map((item) => (
            <li key={item.slug} className="bg-background">
              <Link
                to="/services/$slug"
                params={{ slug: item.slug }}
                className="block h-full p-7 transition-colors hover:bg-card"
              >
                <span className="font-serif text-2xl leading-tight">{item.name}</span>
                <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">{item.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
