import { Fragment } from "react";

const WORDS = ["Sheesham", "Mango", "Teak", "Walnut", "Acacia", "Hand-carved", "Made to order"];

/** Scrolling band of woods. The list runs twice so the loop (translateX -50%) is seamless. */
export function Marquee() {
  return (
    <div className="marquee wood" aria-hidden="true">
      <div className="marquee-track">
        {[...WORDS, ...WORDS].map((word, i) => (
          <Fragment key={i}>
            <span>{word}</span>
            <i />
          </Fragment>
        ))}
      </div>
    </div>
  );
}
