import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { productById } from "../../data/products";
import { useBodyClass } from "../../hooks/useBodyClass";
import { cx } from "../../lib/cx";
import { EnquiryContext, type Enquiry } from "./context";
import { EnquiryDrawer } from "./EnquiryDrawer";
import { loadItems, saveItems, type StoredItem } from "./storage";

const TOAST_MS = 2200;

/** Holds the enquiry list and renders its drawer and the "added to your list" toast. */
export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<StoredItem[]>(loadItems);
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState({ text: "", visible: false });

  useEffect(() => saveItems(items), [items]);
  useBodyClass("cart-open", isOpen);

  useEffect(() => {
    if (!toast.visible) return;
    const timer = window.setTimeout(() => setToast((current) => ({ ...current, visible: false })), TOAST_MS);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const add = useCallback((id: string, qty = 1) => {
    const product = productById(id);
    if (!product) return;
    setItems((current) =>
      current.some((item) => item.id === id)
        ? current.map((item) => (item.id === id ? { ...item, qty: item.qty + qty } : item))
        : [...current, { id, qty }],
    );
    setToast({ text: `${product.name} added to your list`, visible: true });
  }, []);

  const changeQty = useCallback((id: string, delta: number) => {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item)).filter((item) => item.qty > 0),
    );
  }, []);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const enquiry = useMemo<Enquiry>(() => {
    const lines = items.flatMap(({ id, qty }) => {
      const product = productById(id);
      return product ? [{ product, qty }] : [];
    });
    const count = lines.reduce((sum, line) => sum + line.qty, 0);
    return { lines, count, isOpen, add, changeQty, open, close };
  }, [items, isOpen, add, changeQty, open, close]);

  return (
    <EnquiryContext value={enquiry}>
      {children}
      <EnquiryDrawer />
      <div className={cx("toast", toast.visible && "show")} role="status">
        {toast.text}
      </div>
    </EnquiryContext>
  );
}
