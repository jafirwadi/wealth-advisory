import { Link, type LinkProps } from "@tanstack/react-router";
import type { ReactNode } from "react";

import type { ImageKey } from "@/content/images";
import { Photo } from "./Photo";

export type Crumb = { label: string; to?: LinkProps["to"] };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="no-print">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
        <li>
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <span aria-hidden="true" className="text-gold">
              /
            </span>
            {item.to ? (
              <Link to={item.to} className="hover:text-foreground">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-foreground">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

type PageHeroProps = {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  intro: ReactNode;
  image?: ImageKey;
  children?: ReactNode;
};

export function PageHero({ crumbs, eyebrow, title, intro, image, children }: PageHeroProps) {
  return (
    <section className="border-b border-border">
      <div className="container-page pt-8 pb-14 lg:pt-10 lg:pb-20">
        <Breadcrumbs items={crumbs} />
        <div className="mt-10 grid items-end gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-14">
          <div className={image ? "lg:col-span-7" : "lg:col-span-9"}>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-5 text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[4.25rem]">{title}</h1>
            <div className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</div>
            {children ? <div className="mt-8">{children}</div> : null}
          </div>
          {image ? (
            <div className="lg:col-span-5">
              <Photo
                name={image}
                ratio={4 / 3}
                priority
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="rounded-sm"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
