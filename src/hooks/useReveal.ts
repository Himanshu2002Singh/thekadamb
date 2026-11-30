import { useEffect, useRef, useState } from "react";
import { cx } from "../lib/cx";

/**
 * Fades an element up the first time it scrolls into view (.reveal / .reveal.in in the styles).
 * Spread the result onto the element: `const reveal = useReveal("card"); <article {...reveal}>`.
 */
export function useReveal<T extends Element>(className?: string) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || visible) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.12 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [visible]);

  return { ref, className: cx(className, "reveal", visible && "in") };
}
