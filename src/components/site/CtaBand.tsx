import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

type CtaBandProps = { title?: string; body?: string };

/** The calm closing invitation. The only place a time request is offered. */
export function CtaBand({
  title = "A considered conversation, when you're ready",
  body = "There is no urgency here. If what you have read reflects how you would like to be advised, we would be glad to hear what is on your mind.",
}: CtaBandProps) {
  return (
    <section className="no-print bg-primary text-primary-foreground">
      <div className="container-page grid gap-10 py-20 lg:grid-cols-12 lg:items-end lg:py-28">
        <div className="lg:col-span-7">
          <p className="eyebrow-on-dark">When the time is right</p>
          <h2 className="mt-5 text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">{title}</h2>
        </div>
        <div className="lg:col-span-5">
          <p className="max-w-md leading-relaxed text-ivory/75">{body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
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
  );
}
