import { useEffect, type RefObject } from "react";

/**
 * Once the page scrolls, body.scrolled slides the announce bar away. Scrolling down past the top
 * adds body.header-hidden to tuck the nav away too; scrolling up brings it back. --announce-h keeps
 * the slide distance in step with the bar's real height.
 */
export function useHeaderScroll(announce: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const { body, documentElement } = document;
    const measure = () => {
      if (announce.current) documentElement.style.setProperty("--announce-h", `${announce.current.offsetHeight}px`);
    };
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      body.classList.toggle("scrolled", y > 40);
      if (Math.abs(y - lastY) < 8) return;
      body.classList.toggle("header-hidden", y > lastY && y > 400 && !body.classList.contains("menu-open"));
      lastY = y;
    };

    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
      body.classList.remove("scrolled", "header-hidden");
    };
  }, [announce]);
}
