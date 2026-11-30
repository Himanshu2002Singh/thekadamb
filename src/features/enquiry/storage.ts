// The enquiry list is kept in localStorage, so it survives reloads and return visits.
import { productById } from "../../data/products";

const STORAGE_KEY = "kadamb-cart";

export interface StoredItem {
  id: string;
  qty: number;
}

function isStoredItem(value: unknown): value is StoredItem {
  if (typeof value !== "object" || value === null) return false;
  const { id, qty } = value as Record<string, unknown>;
  return typeof id === "string" && productById(id) !== undefined && typeof qty === "number" && Number.isInteger(qty) && qty > 0;
}

/** Items saved on this device, minus anything that is no longer in the catalogue. */
export function loadItems(): StoredItem[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(saved) ? saved.filter(isStoredItem) : [];
  } catch {
    return [];
  }
}

export function saveItems(items: StoredItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Storage is full or blocked: the list still works until the page is closed.
  }
}
