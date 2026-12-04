import { cn } from "@/lib/utils";

export function CompassMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("size-9", className)} aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="17" fill="none" stroke="var(--gold)" strokeWidth="1.1" />
      <path d="M24 3v42" stroke="var(--gold)" strokeWidth="0.9" />
      <path d="M24 9l4 15-4 15-4-15z" fill="currentColor" />
      <path d="M9 24l15-2.6L39 24l-15 2.6z" fill="var(--gold)" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <CompassMark />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.45rem] font-semibold tracking-[0.16em]">MERIDIAN</span>
        <span className="mt-1 text-[0.705rem] font-medium tracking-[0.34em] opacity-75">
          WEALTH PARTNERS
        </span>
      </span>
    </span>
  );
}
