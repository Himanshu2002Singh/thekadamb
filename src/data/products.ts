import type { Product } from "./types";

export const PRODUCTS: Product[] = [
  // Bar cabinets
  { id: "KD-BAR-01", collection: "bar-cabinets", name: "Heritage Walnut Bar Cabinet", img: "1783018563064-bd08fcc49f8d", wood: "Solid walnut, brass pulls", size: "120 × 45 × 160 cm", badge: "Signature" },
  { id: "KD-BAR-02", collection: "bar-cabinets", name: "Illuminated Grid Bar Wall", img: "1780565259800-187deb70aff8", wood: "Mango wood, LED strip", size: "180 × 40 × 210 cm" },
  { id: "KD-BAR-03", collection: "bar-cabinets", name: "Glass-Front Stemware Cabinet", img: "1618236444940-e2100b2726e7", wood: "Sheesham, clear glass", size: "100 × 42 × 190 cm" },
  { id: "KD-BAR-04", collection: "bar-cabinets", name: "Open Bottle Shelf Unit", img: "1777063660001-9953ce697faf", wood: "Acacia, glass shelves", size: "140 × 35 × 180 cm", badge: "New" },
  // Cabinets & storage
  { id: "KD-CAB-01", collection: "cabinets-storage", name: "Carved Drawer Chest", img: "1544691560-fc2053d97726", wood: "Solid sheesham", size: "90 × 45 × 110 cm", badge: "Bestseller" },
  { id: "KD-CAB-02", collection: "cabinets-storage", name: "Cane Panel Accent Cabinet", img: "1659398652648-b3b8b7c1beab", wood: "Mango wood, natural cane", size: "80 × 40 × 90 cm" },
  { id: "KD-CAB-03", collection: "cabinets-storage", name: "Colonial Glass Display Cabinet", img: "1792504288100-176ac499f177", wood: "Rosewood finish, bevelled glass", size: "110 × 45 × 200 cm" },
  { id: "KD-CAB-04", collection: "cabinets-storage", name: "Reeded Door Storage Cabinet", img: "1713810958247-01dbd76b4a61", wood: "Teak veneer, black steel legs", size: "120 × 42 × 85 cm" },
  { id: "KD-CAB-05", collection: "cabinets-storage", name: "Tall Walnut Chest of Drawers", img: "1692451438819-24d1ac92c3eb", wood: "Solid walnut", size: "85 × 45 × 120 cm" },
  // Coffee tables
  { id: "KD-CT-01", collection: "coffee-tables", name: "Live-Edge Slab Coffee Table", img: "1581428982868-e410dd047a90", wood: "Acacia slab, hairpin legs", size: "120 × 60 × 40 cm" },
  { id: "KD-CT-02", collection: "coffee-tables", name: "Glass-Top Display Coffee Table", img: "1647967527216-adea2f078e07", wood: "Walnut frame, toughened glass", size: "110 × 60 × 42 cm", badge: "New" },
  { id: "KD-CT-03", collection: "coffee-tables", name: "Rustic Two-Tier Coffee Table", img: "1777513538143-8525eb3943f6", wood: "Reclaimed sheesham", size: "120 × 65 × 38 cm", badge: "Bestseller" },
  { id: "KD-CT-04", collection: "coffee-tables", name: "Drum Pedestal Side Table", img: "1692262089751-7e26b69ad8d1", wood: "Solid mango wood", size: "Ø 50 × 50 cm" },
  // Dining tables
  { id: "KD-DT-01", collection: "dining-tables", name: "Farmhouse Six-Seater Dining Table", img: "1758977404803-7bdd45c5d1aa", wood: "Solid acacia", size: "180 × 90 × 76 cm", badge: "Bestseller" },
  { id: "KD-DT-02", collection: "dining-tables", name: "Beamed Hall Dining Table", img: "1770988962875-1a9f50e56eb6", wood: "Solid sheesham", size: "200 × 95 × 76 cm" },
  { id: "KD-DT-03", collection: "dining-tables", name: "Gallery Eight-Seater Table", img: "1769541072159-81a0ad69b66a", wood: "Solid teak", size: "240 × 100 × 76 cm" },
  { id: "KD-DT-04", collection: "dining-tables", name: "Courtyard Dining Table", img: "1604578762246-41134e37f9cc", wood: "Solid acacia", size: "200 × 95 × 76 cm" },
  // TV consoles
  { id: "KD-TV-01", collection: "tv-consoles", name: "Slatted Teak Media Console", img: "1730131434819-084da0348b25", wood: "Solid teak", size: "160 × 40 × 55 cm", badge: "New" },
  { id: "KD-TV-02", collection: "tv-consoles", name: "Low Walnut Media Credenza", img: "1774437290640-ce5b87c71d57", wood: "Walnut veneer", size: "200 × 45 × 50 cm" },
  { id: "KD-TV-03", collection: "tv-consoles", name: "Fluted Front TV Unit", img: "1756906839147-2579ba33400b", wood: "Oak veneer, fluted panels", size: "180 × 40 × 45 cm" },
  { id: "KD-TV-04", collection: "tv-consoles", name: "Floating Shelf Media Wall", img: "1781032044213-571bc1faa592", wood: "Ash wood", size: "190 × 35 × 60 cm" },
  // Console tables
  { id: "KD-CN-01", collection: "console-tables", name: "Slim Drawer Console Table", img: "1788223900715-641af24db423", wood: "Solid oak", size: "110 × 35 × 78 cm" },
  { id: "KD-CN-02", collection: "console-tables", name: "Antique Carved Console", img: "1780245992946-48abebc958bb", wood: "Solid sheesham, hand-carved", size: "130 × 40 × 80 cm", badge: "Signature" },
  { id: "KD-CN-03", collection: "console-tables", name: "Hallway Mirror Console", img: "1758279745939-d116fdfb8f29", wood: "Mango wood", size: "100 × 35 × 80 cm" },
  { id: "KD-CN-04", collection: "console-tables", name: "Arched Ebony Console", img: "1784653549138-ce6f99ac4a6c", wood: "Ebonised wood", size: "120 × 38 × 82 cm" },
  // Sideboards
  { id: "KD-SB-01", collection: "sideboards", name: "Mid-Century Oak Sideboard", img: "1767963758785-b9def36c13e3", wood: "Solid oak", size: "160 × 45 × 80 cm", badge: "Bestseller" },
  { id: "KD-SB-02", collection: "sideboards", name: "Cottage Two-Door Sideboard", img: "1628152371231-936cf45eb8f3", wood: "Painted pine, oak top", size: "140 × 45 × 85 cm" },
  { id: "KD-SB-03", collection: "sideboards", name: "Teak Recessed-Pull Sideboard", img: "1788506663473-394c2bec66a8", wood: "Solid teak", size: "180 × 45 × 78 cm" },
  { id: "KD-SB-04", collection: "sideboards", name: "Sunlit Panel Sideboard", img: "1772442364436-6ee6e42302a2", wood: "Mango wood", size: "150 × 42 × 80 cm" },
];

export const productById = (id: string) => PRODUCTS.find((p) => p.id === id);

export const productsIn = (collection: string) => PRODUCTS.filter((p) => p.collection === collection);

/** Other pieces from the same collection first, then the rest of the range. */
export function relatedProducts(product: Product, count = 4) {
  const others = PRODUCTS.filter((p) => p.id !== product.id);
  const same = others.filter((p) => p.collection === product.collection);
  const rest = others.filter((p) => p.collection !== product.collection);
  return [...same, ...rest].slice(0, count);
}
