import type { ReactNode } from "react";
import { cx } from "../lib/cx";
import { Reveal } from "./Reveal";

interface CtaSectionProps {
  eyebrow: string;
  title: ReactNode;
  text: string;
  /** Dark wood background */
  wood?: boolean;
  /** The call-to-action buttons */
  children: ReactNode;
}

/** Centred closing call to action. */
export function CtaSection({ eyebrow, title, text, wood = false, children }: CtaSectionProps) {
  return (
    <section className={cx("cta", wood && "wood")}>
      <Reveal className="container">
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        <p className="muted">{text}</p>
        {children}
      </Reveal>
    </section>
  );
}
