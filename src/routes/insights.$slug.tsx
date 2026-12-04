import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";

import { Breadcrumbs } from "@/components/site/PageHero";
import { Photo } from "@/components/site/Photo";
import { articles, AUTHOR, getArticle } from "@/content/articles";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/insights/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return pageHead({
        title: "Article not found",
        description: "This article could not be found.",
        path: `/insights/${params.slug}`,
        noindex: true,
      });
    }
    const { article } = loaderData;
    return {
      ...pageHead({
        title: article.title,
        description: article.excerpt,
        path: `/insights/${params.slug}`,
        image: article.image,
        type: "article",
      }),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: article.excerpt,
            articleSection: article.category,
            author: { "@type": "Organization", name: AUTHOR },
            publisher: { "@type": "Organization", name: "Meridian Wealth Partners" },
          }),
        },
      ],
    };
  },
  component: ArticlePage,
  notFoundComponent: ArticleNotFound,
  errorComponent: ArticleError,
});

function ArticleNotFound() {
  return (
    <div className="container-page py-28 text-center">
      <p className="eyebrow">Not found</p>
      <h1 className="mt-4 text-5xl">We could not find that article</h1>
      <Link to="/insights" className="link-underline mt-8 inline-block text-sm font-medium">
        Back to the journal →
      </Link>
    </div>
  );
}

function ArticleError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="container-page py-28 text-center">
      <h1 className="text-5xl">This article did not load</h1>
      <Link to="/insights" className="link-underline mt-8 inline-block text-sm font-medium">
        Back to the journal →
      </Link>
    </div>
  );
}

function ArticlePage() {
  const { article } = Route.useLoaderData();
  const related = [
    ...articles.filter((item) => item.slug !== article.slug && item.category === article.category),
    ...articles.filter((item) => item.slug !== article.slug && item.category !== article.category),
  ].slice(0, 3);

  return (
    <>
      <article>
        <header className="container-page pt-8 lg:pt-10">
          <Breadcrumbs items={[{ label: "Insights", to: "/insights" }, { label: article.title }]} />
          <div className="mx-auto mt-12 max-w-3xl lg:mt-16">
            <p className="eyebrow">{article.category}</p>
            <h1 className="mt-5 text-[2.5rem] leading-[1.06] sm:text-6xl">{article.title}</h1>
            <p className="mt-6 text-xl leading-relaxed text-muted-foreground">{article.excerpt}</p>
            <p className="mt-7 border-y border-border py-4 text-sm text-muted-foreground">
              By <span className="text-foreground">{AUTHOR}</span> · {article.readingMinutes} minute read ·
              General information, not individualized advice
            </p>
          </div>
          <div className="mx-auto mt-10 max-w-5xl">
            <Photo
              name={article.image}
              ratio={16 / 8}
              priority
              sizes="(min-width: 1100px) 1024px, 100vw"
              className="rounded-sm"
            />
          </div>
        </header>

        <div className="container-page py-14 lg:py-20">
          <div className="mx-auto max-w-3xl">
            <aside aria-labelledby="takeaways" className="rounded-sm border border-border bg-card p-7 sm:p-9">
              <h2 id="takeaways" className="eyebrow">
                Key points
              </h2>
              <ul className="mt-5 space-y-3">
                {article.takeaways.map((item) => (
                  <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 leading-relaxed">
                    <span aria-hidden="true" className="mt-3 block h-px w-5 bg-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </aside>

            {article.sections.map((section) => (
              <section key={section.heading} className="mt-12">
                <h2 className="text-3xl leading-tight sm:text-4xl">{section.heading}</h2>
                <div className="mt-5 space-y-5 text-[1.075rem] leading-[1.8] text-foreground/85">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.bullets ? (
                  <ul className="mt-6 space-y-3 border-l border-gold pl-6 text-[1.075rem] leading-[1.7] text-foreground/85">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}

            <footer className="mt-14 rounded-sm bg-stone/60 p-6 text-sm leading-relaxed text-muted-foreground">
              <p className="font-medium text-foreground">About this article</p>
              <p className="mt-2">
                Written by {AUTHOR} for general educational purposes. It is not individualized
                investment, tax or legal advice, does not consider your personal circumstances, and
                should not be relied on to make decisions. Tax and legal matters should be reviewed
                with qualified professionals. Past market behaviour does not guarantee future results.
              </p>
            </footer>

            <p className="mt-10 leading-relaxed">
              If this reflects how you like to think about money,{" "}
              <Link to="/approach" className="link-underline font-medium">
                read how we approach advice
              </Link>
              , or download{" "}
              <Link to="/resources" className="link-underline font-medium">
                our guide to asking better questions
              </Link>
              .
            </p>
          </div>
        </div>
      </article>

      <section aria-labelledby="related" className="border-t border-border bg-card">
        <div className="container-page py-16 lg:py-20">
          <h2 id="related" className="text-4xl">
            Related reading
          </h2>
          <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
            {related.map((item) => (
              <li key={item.slug}>
                <Link to="/insights/$slug" params={{ slug: item.slug }} className="group block">
                  <Photo
                    name={item.image}
                    ratio={3 / 2}
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className="rounded-sm transition-opacity group-hover:opacity-90"
                  />
                  <p className="eyebrow mt-5">{item.category}</p>
                  <h3 className="mt-2 text-2xl leading-tight group-hover:text-gold-deep">{item.title}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
