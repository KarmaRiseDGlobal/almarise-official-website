import Image from "next/image";

import logoLight from "../../public/brand/almarise-d-brand-logo.png";
import logoDark from "../../public/brand/almarise-d-brand-logo-ivory.png";

export interface BrandLogoProps {
  tone?: "aubergine" | "ivory";
  priority?: boolean;
  className?: string;
}

export function BrandLogo({
  tone = "aubergine",
  priority = false,
  className = "h-11 w-auto sm:h-12",
}: BrandLogoProps) {
  return (
    <Image
      src={tone === "ivory" ? logoDark : logoLight}
      alt="AlmaRise D Brand"
      preload={priority}
      className={className}
    />
  );
}
