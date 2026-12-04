import type { ReactNode } from "react";

/** Marks firm-specific content that must be supplied and verified before launch. */
export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-sm border border-dashed border-gold bg-gold/10 px-2 py-0.5 text-[0.92em] leading-snug">
      <span className="sr-only">Placeholder: </span>[{children}]
    </span>
  );
}
