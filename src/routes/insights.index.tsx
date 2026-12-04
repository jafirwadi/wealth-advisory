import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

import { PageHero } from "@/components/site/PageHero";
import { Photo } from "@/components/site/Photo";
import { GeneralInfoNote } from "@/components/site/Section";
import {
  articles,
  AUTHOR,
  CATEGORIES,
  filterArticles,
  isCategory,
  type Category,
} from "@/content/articles";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

type InsightsSearch = { q?: string; category?: Category };

export const Route = createFileRoute("/insights/")({
  validateSearch: (search: Record<string, unknown>): InsightsSearch => {
    const result: InsightsSearch = {};
    const q = search["q"];
    if (typeof q === "string" && q.trim()) result.q = q.slice(0, 80);
    const category = search["category"];
    if (typeof category === "string" && isCategory(category)) result.category = category;
    return result;
  },
  component: InsightsPage,
  head: () =>
    pageHead({
      title: "Insights — Journal",
      description:
        "Plain-language educational writing from Meridian Research on markets, planning, wealth transfer and business ownership.",
      path: "/insights",
      image: "library",
    }),
});

function InsightsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const text = search.q ?? "";
  const category = search.category;
  const results = filterArticles(articles, text, category);

  function update(nextText: string, nextCategory: Category | undefined) {
    const next: InsightsSearch = {};
    if (nextText.trim()) next.q = nextText;
    if (nextCategory) next.category = nextCategory;
    void navigate({ to: ".", search: next, replace: true, resetScroll: false });
  }

  const filterButton = (active: boolean) =>
    cn(
      "rounded-full border px-4 py-2 text-sm transition-colors",
      active
        ? "border-navy bg-navy text-ivory"
        : "border-border bg-transparent text-foreground hover:border-navy",
    );

  return (
    <>
      <PageHero
        crumbs={[{ label: "Insights" }]}
        eyebrow="Insights"
        title="The journal."
        intro="Educational writing from Meridian Research on the questions thoughtful investors actually face. No forecasts, no product pitches."
      />

      <section className="container-page py-14 lg:py-20">
        <div className="grid gap-6 border-b border-border pb-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:items-end lg:gap-12">
          <div>
            <label htmlFor="insight-search" className="mb-1.5 block text-sm font-medium">
              Search articles
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                id="insight-search"
                type="search"
                value={text}
                maxLength={80}
                onChange={(event) => {
                  update(event.target.value, category);
                }}
                placeholder="e.g. risk, inheritance, sale"
                className="field-input pl-10"
              />
            </div>
          </div>
          <div
            role="group"
            aria-label="Filter by category"
            className="flex flex-wrap gap-2 lg:justify-end"
          >
            <Button
              variant="filter"
              type="button"
              aria-pressed={!category}
              onClick={() => update(text, undefined)}
              className={filterButton(!category)}
            >
              All
            </Button>
            {CATEGORIES.map((item) => (
              <Button
                variant="filter"
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => update(text, item)}
                className={filterButton(category === item)}
              >
                {item}
              </Button>
            ))}
          </div>
        </div>

        <p role="status" aria-live="polite" className="mt-6 text-sm text-muted-foreground">
          {results.length === 1 ? "Showing 1 article" : `Showing ${results.length} articles`}
          {category ? ` in ${category}` : ""}
          {text.trim() ? ` matching “${text.trim()}”` : ""}
        </p>

        {results.length > 0 ? (
          <ul className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2">
            {results.map((article, index) => (
              <li key={article.slug}>
                <Link to="/insights/$slug" params={{ slug: article.slug }} className="group block">
                  <Photo
                    name={article.image}
                    ratio={16 / 10}
                    priority={index === 0}
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="rounded-sm transition-opacity group-hover:opacity-90"
                  />
                  <p className="eyebrow mt-6">{article.category}</p>
                  <h2 className="mt-3 text-3xl leading-tight group-hover:text-gold-deep sm:text-[2.1rem]">
                    {article.title}
                  </h2>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{article.excerpt}</p>
                  <p className="mt-4 text-sm text-muted-foreground">
                    {AUTHOR} · {article.readingMinutes} min read
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-10 rounded-sm border border-dashed border-border p-10 text-center">
            <p className="font-serif text-3xl">No articles match that search</p>
            <p className="mt-3 text-muted-foreground">Try a broader term, or clear the filters.</p>
            <Button
              variant="filter"
              type="button"
              onClick={() => {
                update("", undefined);
              }}
              className="link-underline mt-6 text-sm font-medium"
            >
              Clear search and filters
            </Button>
          </div>
        )}

        <GeneralInfoNote className="mt-16 max-w-3xl border-t border-border pt-6" />
      </section>
    </>
  );
}
