import type { ImageMetadata } from "astro";

export type BrandLogo = {
  src?: string | ImageMetadata;
  darkSrc?: string;
  alt: string;
  initials: string;
  expectedFilename?: string;
  surface?: "light" | "dark";
  size?: "small" | "regular" | "large";
};
