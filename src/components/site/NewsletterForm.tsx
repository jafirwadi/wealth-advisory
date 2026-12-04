import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { newsletterSchema, validate, type FieldErrors } from "@/lib/forms";
import { ConsentCheckbox, Field, controlProps } from "./Field";
import { SuccessDialog } from "./SuccessDialog";

type Values = { email: string; consent: boolean };

export function NewsletterForm() {
  const [values, setValues] = useState<Values>({ email: "", consent: false });
  const [errors, setErrors] = useState<FieldErrors<Values>>({});
  const [done, setDone] = useState(false);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const result = validate(newsletterSchema, values);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setDone(true);
  }

  return (
    <>
      <form onSubmit={onSubmit} noValidate className="space-y-4" aria-label="Research notes sign-up">
        <Field id="newsletter-email" label="Email address" error={errors.email} onDark>
          <input
            {...controlProps("newsletter-email", errors.email)}
            type="email"
            autoComplete="email"
            maxLength={255}
            value={values.email}
            onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
            placeholder="you@example.com"
            className="w-full rounded-sm border border-ivory/30 bg-transparent px-3.5 py-2.5 text-base text-ivory placeholder:text-ivory/45 hover:border-ivory/60 aria-invalid:border-gold"
          />
        </Field>
        <ConsentCheckbox
          id="newsletter-consent"
          checked={values.consent}
          onChange={(consent) => setValues((v) => ({ ...v, consent }))}
          error={errors.consent}
          onDark
        >
          I agree to receive occasional research notes and understand I can unsubscribe at any time.
        </ConsentCheckbox>
        <Button type="submit" variant="outline-inverse">
          Receive research notes
        </Button>
      </form>
      <SuccessDialog
        open={done}
        onOpenChange={(open) => {
          setDone(open);
          if (!open) setValues({ email: "", consent: false });
        }}
        title="Thank you for your interest"
        description="Your sign-up for Meridian Research notes has been noted."
      />
    </>
  );
}
