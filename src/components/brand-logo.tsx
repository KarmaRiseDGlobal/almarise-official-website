import Image from "next/image";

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
      src={
        tone === "ivory"
          ? "/brand/almarise-d-brand-logo-ivory.png"
          : "/brand/almarise-d-brand-logo.png"
      }
      alt="AlmaRise D Brand"
      width={723}
      height={607}
      preload={priority}
      className={className}
    />
  );
}
