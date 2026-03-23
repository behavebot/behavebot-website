"use client";

import Image from "next/image";

type LogoMarkProps = {
  size?: number;
  variant?: "nav" | "footer" | "hero" | "watermark";
  className?: string;
  priority?: boolean;
};

/** Transparent owl mark — single source site-wide (CTA / nav / hero stay in sync) */
const LOGO_SRC = "/behavebot-logo.png";

const variantClass: Record<NonNullable<LogoMarkProps["variant"]>, string> = {
  nav: "logo-glow",
  footer: "logo-glow-soft",
  hero: "logo-glow-hero",
  watermark: "logo-glow-watermark",
};

export default function LogoMark({
  size = 40,
  variant = "nav",
  className = "",
  priority = false,
}: LogoMarkProps) {
  return (
    <Image
      src={LOGO_SRC}
      alt="BehaveBot"
      width={size}
      height={size}
      className={`${variantClass[variant]} object-contain ${className}`}
      priority={priority}
    />
  );
}
