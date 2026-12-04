import { createFileRoute, Link } from "@tanstack/react-router";

import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Photo } from "@/components/site/Photo";
import { GeneralInfoNote } from "@/components/site/Section";
import { services } from "@/content/services";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services/")({
  component: ServicesPage,
  head: () =>
    pageHead({
      title: "Services",
      description:
        "Investment management, financial planning, retirement and estate planning, and tax-efficient strategies for individuals and families in Toronto.",
      path: "/services",
      image: "glass",
    }),
});

function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services" }]}
        eyebrow="Services"
        title="Four disciplines, one coherent plan."
        intro={
          <>
            We describe our work in four areas because that is how people tend to look for help. In
            practice they are parts of a single conversation, which begins with{" "}
            <Link to="/approach" className="link-underline text-foreground">
              how we think
            </Link>
            .
          </>
        }
      />

      <div className="container-page py-8 lg:py-16">
        {services.map((service, index) => (
          <section
            key={service.slug}
            aria-labelledby={`service-${service.slug}`}
            className="grid items-center gap-8 border-b border-border py-14 last:border-b-0 lg:grid-cols-12 lg:gap-16 lg:py-20"
          >
            <div className={cn("lg:col-span-5", index % 2 === 1 && "lg:order-2 lg:col-start-8")}>
              <Photo
                name={service.image}
                ratio={4 / 3}
                priority={index === 0}
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="rounded-sm"
              />
            </div>
            <div className={cn("lg:col-span-6", index % 2 === 1 ? "lg:order-1" : "lg:col-start-7")}>
              <p className="eyebrow">0{index + 1}</p>
              <h2 id={`service-${service.slug}`} className="mt-4 text-4xl leading-[1.1] sm:text-5xl">
                {service.name}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{service.intro}</p>
              <h3 className="mt-8 font-sans text-sm font-semibold tracking-normal">Questions it addresses</h3>
              <ul className="mt-3 space-y-2 text-muted-foreground">
                {service.questions.slice(0, 3).map((question) => (
                  <li key={question} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                    <span aria-hidden="true" className="text-gold-deep">
                      —
                    </span>
                    <span>{question}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/services/$slug"
                params={{ slug: service.slug }}
                className="link-underline mt-8 inline-block text-sm font-medium"
              >
                More about {service.name.toLowerCase()} →
              </Link>
            </div>
          </section>
        ))}
        <GeneralInfoNote className="max-w-3xl pb-10" />
      </div>

      <CtaBand />
    </>
  );
}
