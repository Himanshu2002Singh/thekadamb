import type { EnquiryLine } from "./context";

/** One bullet per piece, e.g. "• Heritage Walnut Bar Cabinet (KD-BAR-01) × 2". */
export const listText = (lines: EnquiryLine[]) =>
  lines.map(({ product, qty }) => `• ${product.name} (${product.id}) × ${qty}`).join("\n");
