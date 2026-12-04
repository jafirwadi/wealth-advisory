import { cn } from "@/lib/utils";

const BANDS = [
  { label: "Long-term growth", purpose: "Capital meant to compound over decades", tone: "bg-navy" },
  { label: "Income & stability", purpose: "Steadier assets that fund known needs", tone: "bg-slate" },
  { label: "Diversifiers", purpose: "Holdings that behave differently under stress", tone: "bg-gold" },
  { label: "Liquidity reserve", purpose: "Cash-like assets for the near term", tone: "bg-stone" },
] as const;

/** Abstract allocation illustration: purposes, never percentages. */
export function AllocationBands({ compact = false }: { compact?: boolean }) {
  return (
    <div>
      <div
        role="img"
        aria-label="Abstract illustration of a portfolio divided into four purposes: long-term growth, income and stability, diversifiers, and a liquidity reserve. No proportions are implied."
        className="flex h-3 w-full gap-1"
      >
        <span className="grow-[5] rounded-[1px] bg-navy" />
        <span className="grow-[3] rounded-[1px] bg-slate" />
        <span className="grow-[2] rounded-[1px] bg-gold" />
        <span className="grow-[1.4] rounded-[1px] border border-border bg-stone" />
      </div>
      <ul className={cn("mt-5 grid gap-x-6", compact ? "gap-y-2.5" : "gap-y-4 sm:grid-cols-2")}>
        {BANDS.map((band) => (
          <li key={band.label} className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-3">
            <span className={cn("size-2 rounded-full ring-1 ring-border", band.tone)} aria-hidden="true" />
            <span>
              <span className="block text-sm font-medium">{band.label}</span>
              {compact ? null : (
                <span className="block text-sm leading-relaxed text-muted-foreground">{band.purpose}</span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A soft "horizon" line: how emphasis may shift across life stages, with no values. */
export function HorizonChart({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 190"
      role="img"
      aria-label="Abstract chart showing two gently crossing curves across three life stages: building, transition and legacy. It carries no values."
      className={cn("w-full", className)}
    >
      {[40, 80, 120].map((y) => (
        <line key={y} x1="0" x2="480" y1={y} y2={y} stroke="var(--border)" strokeWidth="1" strokeDasharray="2 6" />
      ))}
      <path d="M0 132 C 120 120, 200 70, 300 52 S 440 34, 480 30" fill="none" stroke="var(--navy)" strokeWidth="1.6" />
      <path d="M0 48 C 110 54, 210 92, 300 108 S 430 126, 480 130" fill="none" stroke="var(--gold)" strokeWidth="1.6" />
      <path
        d="M0 132 C 120 120, 200 70, 300 52 S 440 34, 480 30 L480 150 L0 150 Z"
        fill="var(--navy)"
        opacity="0.05"
      />
      <line x1="0" x2="480" y1="150" y2="150" stroke="var(--navy)" strokeWidth="1" />
      {[
        { x: 60, label: "Building" },
        { x: 240, label: "Transition" },
        { x: 420, label: "Legacy" },
      ].map((stage) => (
        <g key={stage.label}>
          <line x1={stage.x} x2={stage.x} y1="150" y2="156" stroke="var(--navy)" strokeWidth="1" />
          <text
            x={stage.x}
            y="176"
            textAnchor="middle"
            fontSize="11"
            letterSpacing="1.6"
            fill="var(--muted-foreground)"
            style={{ textTransform: "uppercase", fontFamily: "var(--font-sans)" }}
          >
            {stage.label}
          </text>
        </g>
      ))}
      <circle cx="300" cy="52" r="3.5" fill="var(--navy)" />
      <circle cx="300" cy="108" r="3.5" fill="var(--gold)" />
    </svg>
  );
}

export function IllustrativeNote({ className }: { className?: string }) {
  return (
    <p className={cn("text-xs leading-relaxed text-muted-foreground", className)}>
      Illustrative only. Shapes and proportions are not recommendations; any allocation depends on
      individual circumstances, objectives and tolerance for risk.
    </p>
  );
}
