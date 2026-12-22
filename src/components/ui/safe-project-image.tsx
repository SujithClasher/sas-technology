import Image from "next/image";
import { isSafeHttpOrRelativeUrl } from "@/lib/validation";

export function SafeProjectImage({
  src,
  alt,
  width,
  height,
  sizes,
  priority = false,
  className,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const safeSrc = isSafeHttpOrRelativeUrl(src)
    ? src
    : "/images/work/growtek/screen-1.png";

  if (safeSrc.startsWith("/")) {
    return (
      <Image
        src={safeSrc}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        className={className}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={safeSrc}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      className={className}
    />
  );
}
