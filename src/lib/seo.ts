import { type ImageKey } from "@/content/images";

export const SITE_NAME = "Meridian Wealth Partners";

type HeadInput = {
  title: string;
  description: string;
  path: string;
  image?: ImageKey;
  type?: "website" | "article";
  noindex?: boolean;
};

/** Per-route head metadata: title, description, Open Graph, canonical. */
export function pageHead({
  title,
  description,
  path,
  image,
  type = "website",
  noindex,
}: HeadInput) {
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} — ${SITE_NAME}`;
  const meta: Array<Record<string, string>> = [
    { title: fullTitle },
    { name: "description", content: description },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: path },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: description },
  ];
  // Project asset URLs are relative; hosting supplies the share preview image.
  if (noindex) meta.push({ name: "robots", content: "noindex" });
  return { meta, links: [{ rel: "canonical", href: path }] };
}
