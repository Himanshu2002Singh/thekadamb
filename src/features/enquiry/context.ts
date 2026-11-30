import { createContext, useContext } from "react";
import type { Product } from "../../data/types";

export interface EnquiryLine {
  product: Product;
  qty: number;
}

export interface Enquiry {
  lines: EnquiryLine[];
  /** Number of pieces on the list */
  count: number;
  isOpen: boolean;
  add: (id: string, qty?: number) => void;
  changeQty: (id: string, delta: number) => void;
  open: () => void;
  close: () => void;
}

export const EnquiryContext = createContext<Enquiry | null>(null);

/** The visitor's enquiry list: the pieces they want prices for. */
export function useEnquiry() {
  const enquiry = useContext(EnquiryContext);
  if (!enquiry) throw new Error("useEnquiry must be used inside <EnquiryProvider>");
  return enquiry;
}
