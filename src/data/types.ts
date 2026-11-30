export interface Collection {
  slug: string;
  name: string;
  blurb: string;
  /** Unsplash photo id */
  img: string;
  /** object-position for the tile crop, e.g. "28% 70%" */
  pos?: string;
}

export interface Product {
  id: string;
  /** Collection slug */
  collection: string;
  name: string;
  /** Unsplash photo id */
  img: string;
  wood: string;
  size: string;
  badge?: string;
}
