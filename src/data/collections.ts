import type { Collection } from "./types";

export const COLLECTIONS: Collection[] = [
  { slug: "bar-cabinets", name: "Bar Cabinets", blurb: "Lit-from-within cabinets for the evening ritual", img: "1783018563064-bd08fcc49f8d", pos: "28% 70%" },
  { slug: "cabinets-storage", name: "Cabinets & Storage", blurb: "Carved storage with a story in every door", img: "1544691560-fc2053d97726" },
  { slug: "coffee-tables", name: "Coffee Tables", blurb: "The warm centre of the living room", img: "1777513538143-8525eb3943f6" },
  { slug: "dining-tables", name: "Dining Tables", blurb: "Solid wood, set for generations of meals", img: "1758977404803-7bdd45c5d1aa" },
  { slug: "tv-consoles", name: "TV Consoles", blurb: "Low, slatted and quietly handsome", img: "1774437290640-ce5b87c71d57" },
  { slug: "console-tables", name: "Console Tables", blurb: "A graceful first hello in the hallway", img: "1780245992946-48abebc958bb" },
  { slug: "sideboards", name: "Sideboards", blurb: "Long lines, deep drawers, honest grain", img: "1767963758785-b9def36c13e3" },
];

export const collectionBySlug = (slug: string) => COLLECTIONS.find((c) => c.slug === slug);
