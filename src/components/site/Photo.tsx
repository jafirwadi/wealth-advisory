import { images, type ImageKey } from "@/content/images";
import { cn } from "@/lib/utils";

type PhotoProps = {
  name: ImageKey;
  /** width / height, e.g. 4 / 5 */
  ratio: number;
  sizes: string;
  /** Use for the one image seen first on a page. */
  priority?: boolean;
  className?: string;
  alt?: string;
};

export function Photo({ name, ratio, sizes, priority = false, className, alt }: PhotoProps) {
  const image = images[name];
  const srcSet = `${image.small} 640w, ${image.large} 1400w`;
  return (
    <img
      src={image.large}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt ?? image.alt}
      width={1080}
      height={Math.round(1080 / ratio)}
      decoding="async"
      {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
      className={cn("block w-full bg-stone object-cover", className)}
      style={{ aspectRatio: String(ratio) }}
    />
  );
}
