import { useEffect } from "react";

const DEFAULT_DESCRIPTION =
  "The Kadamb makes handcrafted solid wood furniture in Jodhpur: bar cabinets, sideboards, console tables, dining tables and more.";

/** Sets the document title and meta description for the current page. */
export function usePageMeta(title: string, description = DEFAULT_DESCRIPTION) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);
}
