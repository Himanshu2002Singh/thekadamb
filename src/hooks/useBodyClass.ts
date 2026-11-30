import { useEffect } from "react";

/** Adds a class to <body> while `active` is true. The stylesheet keys page-wide states off these. */
export function useBodyClass(className: string, active: boolean) {
  useEffect(() => {
    if (!active) return;
    document.body.classList.add(className);
    return () => document.body.classList.remove(className);
  }, [className, active]);
}
