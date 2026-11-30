import type { HTMLAttributes, ImgHTMLAttributes } from "react";
import { useReveal } from "../hooks/useReveal";

/** A div that fades up the first time it scrolls into view. */
export function Reveal({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  const reveal = useReveal<HTMLDivElement>(className);
  return <div {...props} {...reveal} />;
}

/** A lazy-loaded image that fades up the first time it scrolls into view. */
export function RevealImage({ className, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const reveal = useReveal<HTMLImageElement>(className);
  return <img loading="lazy" {...props} {...reveal} />;
}
