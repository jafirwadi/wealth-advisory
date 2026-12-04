import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  className?: string;
  id?: string;
};

export function SectionHeading({ eyebrow, title, intro, className, id }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 id={id} className={cn("text-4xl leading-[1.1] sm:text-5xl", eyebrow && "mt-4")}>
        {title}
      </h2>
      {intro ? <div className="mt-5 text-lg leading-relaxed text-muted-foreground">{intro}</div> : null}
    </div>
  );
}

export function GeneralInfoNote({ className }: { className?: string }) {
  return (
    <p className={cn("text-xs leading-relaxed text-muted-foreground", className)}>
      General information only. Nothing here is individualized investment, tax or legal advice, and it
      does not account for your circumstances. Tax and legal matters should be reviewed with qualified
      professionals.
    </p>
  );
}
