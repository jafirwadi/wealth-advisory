import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { ConsentCheckbox, Field, controlProps } from "@/components/site/Field";
import { PageHero } from "@/components/site/PageHero";
import { SuccessDialog, SummaryList } from "@/components/site/SuccessDialog";
import { CONTACT_TOPICS, contactSchema, validate, type FieldErrors } from "@/lib/forms";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () =>
    pageHead({
      title: "Start a Conversation",
      description:
        "Send Meridian Wealth Partners a note about what is on your mind. No obligation, and no need to move assets for a first conversation.",
      path: "/contact",
    }),
});

type Values = { name: string; email: string; topic: string; message: string; consent: boolean };
const EMPTY: Values = { name: "", email: "", topic: "", message: "", consent: false };

const EXPECT = [
  "A reply from a person, not a sales sequence.",
  "A first conversation about your situation and questions, with no obligation.",
  "Nothing needs to be moved, signed or decided.",
];

function ContactPage() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors<Values>>({});
  const [submitted, setSubmitted] = useState<Values | null>(null);

  function set<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const result = validate(contactSchema, values);
    if (!result.ok) {
      setErrors(result.errors);
      const first = Object.keys(result.errors)[0];
      if (first) document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    setErrors({});
    setSubmitted(values);
  }

  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact" }]}
        eyebrow="Contact"
        title="Start a conversation."
        intro="Tell us a little about what is on your mind. A few sentences is plenty. Please do not include account numbers or other sensitive details."
      />

      <div className="container-page grid gap-14 py-14 lg:grid-cols-12 lg:gap-20 lg:py-20">
        <form
          onSubmit={onSubmit}
          noValidate
          className="space-y-6 lg:col-span-7"
          aria-label="Contact form"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <Field id="contact-name" label="Name" error={errors.name}>
              <input
                {...controlProps("contact-name", errors.name)}
                type="text"
                autoComplete="name"
                maxLength={100}
                value={values.name}
                onChange={(e) => set("name", e.target.value)}
                className="field-input"
              />
            </Field>
            <Field id="contact-email" label="Email" error={errors.email}>
              <input
                {...controlProps("contact-email", errors.email)}
                type="email"
                autoComplete="email"
                maxLength={255}
                value={values.email}
                onChange={(e) => set("email", e.target.value)}
                className="field-input"
              />
            </Field>
          </div>
          <Field id="contact-topic" label="Topic" error={errors.topic}>
            <select
              {...controlProps("contact-topic", errors.topic)}
              value={values.topic}
              onChange={(e) => set("topic", e.target.value)}
              className="field-input cursor-pointer"
            >
              <option value="">Choose a topic…</option>
              {CONTACT_TOPICS.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </Field>
          <Field
            id="contact-message"
            label="Message"
            error={errors.message}
            hint={`${values.message.length} / 1,500 characters`}
          >
            <textarea
              {...controlProps("contact-message", errors.message)}
              rows={6}
              maxLength={1500}
              value={values.message}
              onChange={(e) => set("message", e.target.value)}
              className="field-input resize-y"
            />
          </Field>
          <ConsentCheckbox
            id="contact-consent"
            checked={values.consent}
            onChange={(consent) => set("consent", consent)}
            error={errors.consent}
          >
            I consent to Meridian Wealth Partners using these details to respond to my enquiry, as
            described in the{" "}
            <Link to="/privacy" className="link-underline">
              privacy notice
            </Link>
            . I understand this does not create an advisory relationship.
          </ConsentCheckbox>
          <Button type="submit" size="lg">
            Send message
          </Button>
        </form>

        <aside className="lg:col-span-5">
          <div className="rounded-sm border border-border bg-card p-8">
            <p className="eyebrow">What to expect</p>
            <ul className="mt-5 space-y-4">
              {EXPECT.map((item) => (
                <li
                  key={item}
                  className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 leading-relaxed"
                >
                  <span aria-hidden="true" className="mt-3 block h-px w-5 bg-gold" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8 border-t border-border pt-8">
            <h2 className="text-3xl leading-tight">Prefer to suggest a time?</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              If you already know what you would like to discuss, you can request a preferred date
              and time for an introductory call.
            </p>
            <Link to="/book" className="link-underline mt-5 inline-block text-sm font-medium">
              Request a preferred time →
            </Link>
          </div>
          <div className="mt-8 border-t border-border pt-8">
            <h2 className="text-3xl leading-tight">Not ready yet?</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              That is entirely reasonable. Our{" "}
              <Link to="/approach" className="link-underline text-foreground">
                approach
              </Link>{" "}
              and{" "}
              <Link to="/resources" className="link-underline text-foreground">
                guide to asking better questions
              </Link>{" "}
              are good places to continue.
            </p>
          </div>
          <p className="mt-8 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
            Meridian Wealth Partners is based in Toronto, Ontario. Office and direct contact details
            will be published here once confirmed by the firm.
          </p>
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
        title="Your message has been received"
        description="Thank you for taking the time to write. Here is a summary of what you entered."
      >
        {submitted ? (
          <SummaryList
            rows={[
              { label: "Name", value: submitted.name },
              { label: "Email", value: submitted.email },
              { label: "Topic", value: submitted.topic },
              { label: "Message", value: submitted.message },
            ]}
          />
        ) : null}
      </SuccessDialog>
    </>
  );
}
