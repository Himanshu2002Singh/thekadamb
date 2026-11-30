import type { ReactNode } from "react";
import { cx } from "../lib/cx";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  text: string;
  /** Dark wood background */
  wood?: boolean;
  children?: ReactNode;
}

/** Centred title block at the top of the inner pages. */
export function PageHero({ eyebrow, title, text, wood = false, children }: PageHeroProps) {
  return (
    <div className={cx("page-hero", wood && "wood")}>
      <div className="container">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p className="muted">{text}</p>
        {children}
      </div>
    </div>
  );
}
