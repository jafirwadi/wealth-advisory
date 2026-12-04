import { createFileRoute, Link } from "@tanstack/react-router";
import { Download, Printer } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { ConsentCheckbox, Field, controlProps } from "@/components/site/Field";
import { CompassMark } from "@/components/site/Logo";
import { PageHero } from "@/components/site/PageHero";
import { SuccessDialog, SummaryList } from "@/components/site/SuccessDialog";
import guide from "@/content/guide.json";
import { resourceSchema, validate, type FieldErrors } from "@/lib/forms";
import { pageHead } from "@/lib/seo";

const GUIDE_PDF = `${import.meta.env.BASE_URL}guides/meridian-asking-better-questions.pdf`;
const GUIDE_FILENAME = "Meridian-Asking-Better-Questions.pdf";

export const Route = createFileRoute("/resources")({
  component: ResourcesPage,
  head: () =>
    pageHead({
      title: "Resources — A Thoughtful Investor's Guide to Asking Better Questions",
      description:
        "A free, practical guide from Meridian Wealth Partners: six conversations worth having before you choose, or stay with, a financial advisor. Download the PDF or print it.",
      path: "/resources",
      image: "books",
    }),
});

type Values = { name: string; email: string; consent: boolean };
const EMPTY: Values = { name: "", email: "", consent: false };

function ResourcesPage() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors<Values>>({});
  const [submitted, setSubmitted] = useState<Values | null>(null);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const result = validate(resourceSchema, values);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmitted(values);
  }

  return (
    <>
      <div className="no-print">
        <PageHero
          crumbs={[{ label: "Resources" }]}
          eyebrow="Resources"
          title="A Thoughtful Investor's Guide to Asking Better Questions"
          intro={guide.subtitle}
          image="books"
        >
          <div className="flex flex-wrap items-center gap-4">
            <Button asChild size="lg">
              <a href={GUIDE_PDF} download={GUIDE_FILENAME}>
                <Download aria-hidden="true" /> Download the guide (PDF)
              </a>
            </Button>
            <Button type="button" variant="outline" size="lg" onClick={() => window.print()}>
              <Printer aria-hidden="true" /> Print this guide
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Free to read, download and share. No details required.
          </p>
        </PageHero>
      </div>

      <div className="container-page grid gap-14 py-14 lg:grid-cols-12 lg:gap-16 lg:py-20">
        {/* The guide itself: readable on the page and print-friendly */}
        <article
          aria-labelledby="guide-title"
          className="print-area rounded-sm border border-border bg-card p-7 sm:p-12 lg:col-span-8"
        >
          <header className="border-b border-navy pb-8">
            <div className="flex items-center gap-3 text-foreground">
              <CompassMark className="size-8" />
              <span className="text-[0.7rem] font-medium tracking-[0.3em]">MERIDIAN WEALTH PARTNERS</span>
            </div>
            <h2 id="guide-title" className="mt-8 text-4xl leading-[1.08] sm:text-5xl">
              {guide.title}
            </h2>
            <p className="mt-4 font-serif text-2xl leading-snug text-muted-foreground italic">
              {guide.subtitle}
            </p>
          </header>

          <div className="mt-8 space-y-4 text-[1.05rem] leading-relaxed text-foreground/85">
            {guide.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {guide.sections.map((section) => (
            <section key={section.heading} className="mt-12">
              <h3 className="text-3xl leading-tight">{section.heading}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{section.lead}</p>
              <ul className="mt-5 border-t border-border">
                {section.questions.map((question) => (
                  <li
                    key={question}
                    className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 border-b border-border py-3.5"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1 block size-4 shrink-0 rounded-[2px] border border-slate"
                    />
                    <span className="font-serif text-[1.25rem] leading-snug">{question}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-l border-gold pl-4 text-sm leading-relaxed text-muted-foreground">
                <span className="font-medium text-foreground">Listen for: </span>
                {section.listenFor}
              </p>
            </section>
          ))}

          <section className="mt-12 border-t border-navy pt-8">
            <h3 className="text-3xl leading-tight">A closing thought</h3>
            <div className="mt-4 space-y-4 leading-relaxed text-foreground/85">
              {guide.closing.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <p className="mt-10 text-xs leading-relaxed text-muted-foreground">{guide.disclaimer}</p>
        </article>

        <aside className="no-print lg:col-span-4">
          <div className="space-y-8 lg:sticky lg:top-28">
            <div className="rounded-sm border border-border bg-background p-7">
              <p className="eyebrow">Take it with you</p>
              <h2 className="mt-3 text-3xl leading-tight">Download or print</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                The PDF is laid out for printing, with space to tick questions off as you ask them.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <Button asChild>
                  <a href={GUIDE_PDF} download={GUIDE_FILENAME}>
                    <Download aria-hidden="true" /> Download PDF
                  </a>
                </Button>
                <Button type="button" variant="outline" onClick={() => window.print()}>
                  <Printer aria-hidden="true" /> Print
                </Button>
              </div>
            </div>

            <div className="rounded-sm bg-stone/60 p-7">
              <p className="eyebrow">Optional</p>
              <h2 className="mt-3 text-3xl leading-tight">Request the guide and future editions</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                If you would like to hear when we publish new guides, leave your details.
              </p>
              <form onSubmit={onSubmit} noValidate className="mt-6 space-y-5" aria-label="Request the guide">
                <Field id="resource-name" label="Name" error={errors.name}>
                  <input
                    {...controlProps("resource-name", errors.name)}
                    type="text"
                    autoComplete="name"
                    maxLength={100}
                    value={values.name}
                    onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                    className="field-input"
                  />
                </Field>
                <Field id="resource-email" label="Email" error={errors.email}>
                  <input
                    {...controlProps("resource-email", errors.email)}
                    type="email"
                    autoComplete="email"
                    maxLength={255}
                    value={values.email}
                    onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                    className="field-input"
                  />
                </Field>
                <ConsentCheckbox
                  id="resource-consent"
                  checked={values.consent}
                  onChange={(consent) => setValues((v) => ({ ...v, consent }))}
                  error={errors.consent}
                >
                  I consent to Meridian Wealth Partners using these details to share this guide and
                  future editions, as described in the{" "}
                  <Link to="/privacy" className="link-underline">
                    privacy notice
                  </Link>
                  .
                </ConsentCheckbox>
                <Button type="submit" className="w-full">
                  Request the guide
                </Button>
              </form>
            </div>
          </div>
        </aside>
      </div>

      <SuccessDialog
        open={submitted !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSubmitted(null);
            setValues(EMPTY);
          }
        }}
        title="Your request has been received"
        description="Thank you. Your copy of the guide is ready to download now."
        action={
          <Button asChild>
            <a href={GUIDE_PDF} download={GUIDE_FILENAME}>
              <Download aria-hidden="true" /> Download the guide
            </a>
          </Button>
        }
      >
        {submitted ? (
          <SummaryList
            rows={[
              { label: "Name", value: submitted.name },
              { label: "Email", value: submitted.email },
            ]}
          />
        ) : null}
      </SuccessDialog>
    </>
  );
}
