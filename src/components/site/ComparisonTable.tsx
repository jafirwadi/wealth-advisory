const ROWS = [
  {
    dimension: "Where the conversation starts",
    meridian: "With your goals, obligations and context, before any product is discussed.",
    typical: "Often with a product or portfolio discussion, with goals gathered along the way.",
  },
  {
    dimension: "How trade-offs are explained",
    meridian: "In plain language, including what a choice costs you and what it gives up.",
    typical: "Can lean on industry terminology, which may leave the trade-offs implicit.",
  },
  {
    dimension: "What happens over time",
    meridian: "The plan is revisited as life changes: a sale, a move, a birth, a loss.",
    typical: "Contact tends to centre on transactions, renewals or new product ideas.",
  },
  {
    dimension: "How decisions fit together",
    meridian: "Each decision is weighed against the full picture: investments, tax, estate and family.",
    typical: "Decisions may be handled one at a time, account by account.",
  },
] as const;

export function ComparisonTable() {
  return (
    <figure>
      {/* Desktop: a true table */}
      <div className="hidden md:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">
            How the Meridian approach compares with a typical transactional relationship
          </caption>
          <thead>
            <tr className="border-b border-navy">
              <th scope="col" className="w-[24%] py-4 pr-6 align-bottom">
                <span className="eyebrow">Dimension</span>
              </th>
              <th scope="col" className="w-[38%] bg-card px-7 py-5 align-bottom">
                <span className="font-serif text-2xl font-medium">The Meridian approach</span>
              </th>
              <th scope="col" className="w-[38%] px-7 py-5 align-bottom">
                <span className="font-serif text-2xl font-medium text-muted-foreground">
                  A typical transactional relationship
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.dimension} className="border-b border-border">
                <th scope="row" className="py-6 pr-6 align-top text-sm font-medium">
                  {row.dimension}
                </th>
                <td className="bg-card px-7 py-6 align-top leading-relaxed">{row.meridian}</td>
                <td className="px-7 py-6 align-top leading-relaxed text-muted-foreground">{row.typical}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile: the same content, stacked */}
      <div className="space-y-5 md:hidden">
        {ROWS.map((row) => (
          <section key={row.dimension} className="border-t border-navy pt-4">
            <h3 className="font-sans text-sm font-semibold tracking-normal">{row.dimension}</h3>
            <dl className="mt-3 space-y-3">
              <div className="rounded-sm bg-card p-4">
                <dt className="eyebrow">The Meridian approach</dt>
                <dd className="mt-2 leading-relaxed">{row.meridian}</dd>
              </div>
              <div className="p-4 pt-1">
                <dt className="text-[0.845rem] font-medium tracking-[0.18em] text-muted-foreground uppercase">
                  Typical transactional relationship
                </dt>
                <dd className="mt-2 leading-relaxed text-muted-foreground">{row.typical}</dd>
              </div>
            </dl>
          </section>
        ))}
      </div>

      <figcaption className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        A fair note: transactional relationships are not inherently worse. They can suit investors who
        want execution without ongoing advice, and many are run with real care. This comparison
        describes tendencies, not every firm or advisor.
      </figcaption>
    </figure>
  );
}
