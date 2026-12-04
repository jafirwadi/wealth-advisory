import { createFileRoute, Link } from "@tanstack/react-router";
import { format } from "date-fns";
import { Check } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { ConsentCheckbox, Field, controlProps } from "@/components/site/Field";
import { Breadcrumbs } from "@/components/site/PageHero";
import { SuccessDialog, SummaryList } from "@/components/site/SuccessDialog";
import {
  BOOKING_TOPICS,
  CONTACT_METHODS,
  TIME_SLOTS,
  bookingDetailsSchema,
  isSelectableDate,
  validate,
  type BookingTopicId,
  type FieldErrors,
} from "@/lib/forms";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/book")({
  component: BookPage,
  head: () =>
    pageHead({
      title: "Request an Introductory Conversation",
      description:
        "Request a preferred date and time for an introductory conversation with Meridian Wealth Partners. This is a request, not a confirmed appointment.",
      path: "/book",
    }),
});

const STEPS = ["Topic", "Your details", "Preferred time", "Review"] as const;

type Details = {
  name: string;
  email: string;
  phone: string;
  method: (typeof CONTACT_METHODS)[number];
  context: string;
};
const EMPTY_DETAILS: Details = { name: "", email: "", phone: "", method: "Email", context: "" };

function BookPage() {
  const [step, setStep] = useState(0);
  const [topic, setTopic] = useState<BookingTopicId | null>(null);
  const [details, setDetails] = useState<Details>(EMPTY_DETAILS);
  const [errors, setErrors] = useState<FieldErrors<Details>>({});
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [slot, setSlot] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);
  const [stepError, setStepError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  // Move focus to the step heading whenever the step changes, for keyboard and screen-reader users.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  const topicLabel = BOOKING_TOPICS.find((item) => item.id === topic)?.label ?? "";
  const dateLabel = date ? format(date, "EEEE, MMMM d, yyyy") : "";

  function goTo(next: number) {
    setStepError(null);
    setStep(next);
  }

  function setDetail<K extends keyof Details>(key: K, value: Details[K]) {
    setDetails((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function onContinue(event: FormEvent) {
    event.preventDefault();
    if (step === 0) {
      if (!topic) return setStepError("Please choose a topic to continue.");
      return goTo(1);
    }
    if (step === 1) {
      const result = validate(bookingDetailsSchema, details);
      if (!result.ok) {
        setErrors(result.errors);
        const first = Object.keys(result.errors)[0];
        if (first) document.getElementById(`book-${first}`)?.focus();
        return;
      }
      setErrors({});
      return goTo(2);
    }
    if (step === 2) {
      if (!date || !isSelectableDate(date, new Date())) {
        return setStepError("Please choose a preferred weekday.");
      }
      if (!slot) return setStepError("Please choose a preferred time.");
      return goTo(3);
    }
    if (!consent) return setStepError("Please confirm your consent to submit the request.");
    setStepError(null);
    setDone(true);
  }

  function reset() {
    setStep(0);
    setTopic(null);
    setDetails(EMPTY_DETAILS);
    setErrors({});
    setDate(undefined);
    setSlot(null);
    setConsent(false);
    setStepError(null);
  }

  const summary = [
    { label: "Topic", value: topicLabel },
    { label: "Name", value: details.name },
    { label: "Email", value: details.email },
    ...(details.phone ? [{ label: "Phone", value: details.phone }] : []),
    { label: "Contact by", value: details.method },
    ...(details.context ? [{ label: "Context", value: details.context }] : []),
    { label: "Preferred", value: `${dateLabel} at ${slot ?? ""} ET` },
  ];

  return (
    <>
      <div className="container-page pt-8 pb-20 lg:pt-10 lg:pb-28">
        <Breadcrumbs items={[{ label: "Contact", to: "/contact" }, { label: "Request a time" }]} />

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-16">
          <header className="lg:col-span-4">
            <p className="eyebrow">Introductory conversation</p>
            <h1 className="mt-5 text-5xl leading-[1.05] sm:text-6xl">Request a preferred time.</h1>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Four short steps. You will be able to review everything before submitting.
            </p>
            <p className="mt-6 rounded-sm border border-border bg-card p-5 text-sm leading-relaxed">
              <strong className="font-semibold">
                This is a request, not a confirmed appointment.
              </strong>{" "}
              Times shown are preferences in Eastern Time (Toronto) and do not reflect live
              availability.
            </p>
            <p className="mt-6 text-sm text-muted-foreground">
              Still exploring?{" "}
              <Link to="/approach" className="link-underline text-foreground">
                Read our approach
              </Link>{" "}
              first.
            </p>
          </header>

          <div className="lg:col-span-8">
            {/* Progress */}
            <ol aria-label="Progress" className="grid grid-cols-4 gap-2 sm:gap-3">
              {STEPS.map((label, index) => (
                <li key={label} aria-current={index === step ? "step" : undefined}>
                  <span
                    className={cn(
                      "block h-1 rounded-full",
                      index <= step ? "bg-navy" : "bg-border",
                    )}
                    aria-hidden="true"
                  />
                  <span
                    className={cn(
                      "mt-3 flex items-center gap-1.5 text-[0.825rem] tracking-wide sm:text-xs",
                      index === step ? "font-semibold text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {index < step ? (
                      <Check className="size-3.5 text-gold-deep" aria-hidden="true" />
                    ) : null}
                    <span>
                      <span className="sr-only">Step </span>
                      {index + 1}
                      <span className="hidden sm:inline">. {label}</span>
                      {index < step ? <span className="sr-only"> (completed)</span> : null}
                    </span>
                  </span>
                </li>
              ))}
            </ol>

            <form
              onSubmit={onContinue}
              noValidate
              className="mt-8 rounded-sm border border-border bg-card p-6 sm:p-10"
              aria-label="Time request"
            >
              <p className="eyebrow">
                Step {step + 1} of {STEPS.length}
              </p>
              <h2
                ref={headingRef}
                tabIndex={-1}
                className="mt-3 text-4xl leading-tight outline-hidden"
              >
                {step === 0 && "What would you like to discuss?"}
                {step === 1 && "How should we reach you?"}
                {step === 2 && "When would suit you?"}
                {step === 3 && "Review your request"}
              </h2>

              {step === 0 ? (
                <fieldset className="mt-8">
                  <legend className="sr-only">Choose a topic</legend>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {BOOKING_TOPICS.map((item) => (
                      <label
                        key={item.id}
                        className={cn(
                          "relative flex cursor-pointer flex-col rounded-sm border p-5 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-gold-deep",
                          topic === item.id
                            ? "border-navy bg-background shadow-[inset_0_0_0_1px_var(--navy)]"
                            : "border-border hover:border-slate",
                        )}
                      >
                        <input
                          type="radio"
                          name="topic"
                          value={item.id}
                          checked={topic === item.id}
                          onChange={() => {
                            setTopic(item.id);
                            setStepError(null);
                          }}
                          className="sr-only"
                        />
                        <span className="font-serif text-2xl leading-tight">{item.label}</span>
                        <span className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {item.note}
                        </span>
                        {topic === item.id ? (
                          <Check
                            className="absolute top-4 right-4 size-4 text-gold-deep"
                            aria-hidden="true"
                          />
                        ) : null}
                      </label>
                    ))}
                  </div>
                </fieldset>
              ) : null}

              {step === 1 ? (
                <div className="mt-8 space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field id="book-name" label="Name" error={errors.name}>
                      <input
                        {...controlProps("book-name", errors.name)}
                        type="text"
                        autoComplete="name"
                        maxLength={100}
                        value={details.name}
                        onChange={(e) => setDetail("name", e.target.value)}
                        className="field-input"
                      />
                    </Field>
                    <Field id="book-email" label="Email" error={errors.email}>
                      <input
                        {...controlProps("book-email", errors.email)}
                        type="email"
                        autoComplete="email"
                        maxLength={255}
                        value={details.email}
                        onChange={(e) => setDetail("email", e.target.value)}
                        className="field-input"
                      />
                    </Field>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field id="book-phone" label="Phone" optional error={errors.phone}>
                      <input
                        {...controlProps("book-phone", errors.phone)}
                        type="tel"
                        autoComplete="tel"
                        maxLength={30}
                        value={details.phone}
                        onChange={(e) => setDetail("phone", e.target.value)}
                        className="field-input"
                      />
                    </Field>
                    <Field id="book-method" label="Preferred contact method" error={errors.method}>
                      <select
                        {...controlProps("book-method", errors.method)}
                        value={details.method}
                        onChange={(e) =>
                          setDetail("method", e.target.value === "Phone" ? "Phone" : "Email")
                        }
                        className="field-input cursor-pointer"
                      >
                        {CONTACT_METHODS.map((method) => (
                          <option key={method} value={method}>
                            {method}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>
                  <Field
                    id="book-context"
                    label="A little context"
                    optional
                    error={errors.context}
                    hint={`${details.context.length} / 600 characters. Please avoid account numbers or sensitive details.`}
                  >
                    <textarea
                      {...controlProps("book-context", errors.context)}
                      rows={4}
                      maxLength={600}
                      value={details.context}
                      onChange={(e) => setDetail("context", e.target.value)}
                      className="field-input resize-y"
                    />
                  </Field>
                </div>
              ) : null}

              {step === 2 ? (
                <div className="mt-8 grid gap-10 md:grid-cols-[auto_minmax(0,1fr)]">
                  <div>
                    <p id="date-label" className="mb-3 text-sm font-medium">
                      Preferred date{" "}
                      <span className="font-normal text-muted-foreground">(weekdays)</span>
                    </p>
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={(next) => {
                        setDate(next);
                        setStepError(null);
                      }}
                      disabled={(day) => !isSelectableDate(day, new Date())}
                      startMonth={new Date()}
                      weekStartsOn={1}
                      aria-labelledby="date-label"
                      className="pointer-events-auto rounded-sm border border-border bg-background p-3 [--cell-size:2.4rem]"
                    />
                  </div>
                  <div>
                    <p id="time-label" className="mb-3 text-sm font-medium">
                      Preferred time{" "}
                      <span className="font-normal text-muted-foreground">
                        Eastern Time (Toronto)
                      </span>
                    </p>
                    <div
                      role="group"
                      aria-labelledby="time-label"
                      className="grid grid-cols-2 gap-2.5"
                    >
                      {TIME_SLOTS.map((time) => (
                        <Button
                          key={time}
                          variant="slot"
                          type="button"
                          aria-pressed={slot === time}
                          onClick={() => {
                            setSlot(time);
                            setStepError(null);
                          }}
                          className={cn(
                            "rounded-sm border px-3 py-3 text-sm transition-colors",
                            slot === time
                              ? "border-navy bg-navy text-ivory"
                              : "border-border bg-background hover:border-slate",
                          )}
                        >
                          {time}
                        </Button>
                      ))}
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                      These are preferred times only, not live availability. If your preference
                      cannot be met, an alternative would be suggested.
                    </p>
                    <p
                      role="status"
                      aria-live="polite"
                      className="mt-4 min-h-6 text-sm font-medium"
                    >
                      {date && slot ? `${dateLabel} at ${slot} ET` : ""}
                    </p>
                  </div>
                </div>
              ) : null}

              {step === 3 ? (
                <div className="mt-8">
                  <dl className="border-t border-navy">
                    {[
                      { label: "Topic", value: topicLabel, edit: 0 },
                      {
                        label: "Your details",
                        value: [
                          details.name,
                          details.email,
                          details.phone,
                          `Preferred contact: ${details.method}`,
                          details.context,
                        ]
                          .filter(Boolean)
                          .join("\n"),
                        edit: 1,
                      },
                      {
                        label: "Preferred time",
                        value: `${dateLabel}\n${slot ?? ""} Eastern Time (Toronto)`,
                        edit: 2,
                      },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-1 border-b border-border py-5 sm:grid-cols-[9rem_minmax(0,1fr)_auto]"
                      >
                        <dt className="col-span-2 text-sm text-muted-foreground sm:col-span-1">
                          {row.label}
                        </dt>
                        <dd className="leading-relaxed break-words whitespace-pre-line">
                          {row.value}
                        </dd>
                        <dd>
                          <Button
                            type="button"
                            onClick={() => goTo(row.edit)}
                            variant="link"
                            aria-label={`Edit ${row.label.toLowerCase()}`}
                          >
                            Edit
                          </Button>
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-7">
                    <ConsentCheckbox
                      id="book-consent"
                      checked={consent}
                      onChange={(value) => {
                        setConsent(value);
                        setStepError(null);
                      }}
                    >
                      I understand this is a request for a preferred time, not a confirmed
                      appointment, and I consent to being contacted about it as described in the{" "}
                      <Link to="/privacy" className="link-underline">
                        privacy notice
                      </Link>
                      .
                    </ConsentCheckbox>
                  </div>
                </div>
              ) : null}

              <p role="alert" className="mt-6 min-h-5 text-sm text-destructive">
                {stepError}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                {step > 0 ? (
                  <Button type="button" variant="outline" size="lg" onClick={() => goTo(step - 1)}>
                    ← Back
                  </Button>
                ) : (
                  <span />
                )}
                <Button type="submit" size="lg">
                  {step === 3 ? "Submit request" : "Continue →"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <SuccessDialog
        open={done}
        onOpenChange={(open) => {
          setDone(open);
          if (!open) reset();
        }}
        title="Your request has been received"
        description="This is a request, not a confirmed appointment. A meeting is only arranged once a time has been agreed with you directly."
      >
        <SummaryList rows={summary} />
      </SuccessDialog>
    </>
  );
}
