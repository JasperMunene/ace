import Image from "next/image";
import { urlFor } from "@/lib/sanity/image";
import type { SanityImage } from "@/lib/posts";

export function SanityPicture({
  image,
  width,
  height,
  className,
  sizes,
  priority,
}: {
  image: SanityImage;
  width: number;
  height: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={urlFor(image).width(width).height(height).fit("crop").auto("format").url()}
      alt={image.alt ?? ""}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}
