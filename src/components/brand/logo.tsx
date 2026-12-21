import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "dark" | "light";
  priority?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  priority = false,
  className,
}: BrandLogoProps) {
  const src =
    variant === "dark"
      ? "/images/brand/sas-it-logo-dark.png"
      : "/images/brand/sas-it-logo.png";

  return (
    <Image
      src={src}
      alt="Sas It Technology"
      width={352}
      height={175}
      priority={priority}
      className={cn("h-10 w-auto object-contain select-none md:h-11", className)}
    />
  );
}
