import { useState } from "react";
import { Link, useParams } from "react-router";
import { ProductGrid } from "../components/ProductGrid";
import { waLink } from "../config/site";
import { collectionBySlug } from "../data/collections";
import { photoUrl } from "../data/images";
import { productById, relatedProducts } from "../data/products";
import type { Product } from "../data/types";
import { useEnquiry } from "../features/enquiry/context";
import { usePageMeta } from "../hooks/usePageMeta";
import { paths } from "../paths";
import { NotFoundPage } from "./NotFoundPage";

const PERKS = ["Custom sizes and finishes on request", "Trade pricing for retailers and designers", "Sustainably sourced solid wood"];

export function ProductPage() {
  const { productId = "" } = useParams();
  const product = productById(productId);
  if (!product) return <NotFoundPage />;
  // Keyed by product, so the quantity starts at 1 again when moving between pieces
  return <ProductDetail key={product.id} product={product} />;
}

function ProductDetail({ product }: { product: Product }) {
  const { add, open } = useEnquiry();
  const [qty, setQty] = useState(1);
  usePageMeta(`${product.name} · The Kadamb`);

  const collection = collectionBySlug(product.collection);
  const whatsapp = waLink(`Hello The Kadamb, I'm interested in ${product.name} (${product.id}).`);
  const specs = [
    ["Material", product.wood],
    ["Dimensions", product.size],
    ["Finish", "Natural, honey, walnut or ebony (custom on request)"],
    ["Lead time", "4–6 weeks, made to order"],
  ];

  return (
    <>
      <div className="container">
        <nav className="crumbs">
          <Link to={paths.home}>Home</Link> / <Link to={paths.collections(collection?.slug)}>{collection?.name ?? "Collections"}</Link> /{" "}
          <span>{product.name}</span>
        </nav>
        <div className="pd">
          <div className="pd-img">
            <img src={photoUrl(product.img, 1200)} alt={product.name} />
          </div>
          <div className="pd-info">
            <span className="eyebrow">
              {collection?.name} · {product.id}
            </span>
            <h1>{product.name}</h1>
            <p>
              Built by hand in our Jodhpur workshop with traditional joinery and a hand-rubbed oil finish. Every piece is made to order,
              so small variations in grain and tone are part of its character.
            </p>
            <dl className="specs">
              {specs.map(([term, value]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <div className="pd-actions">
              <div className="qty big">
                <button type="button" aria-label="Decrease" onClick={() => setQty((n) => Math.max(1, n - 1))}>
                  −
                </button>
                <span>{qty}</span>
                <button type="button" aria-label="Increase" onClick={() => setQty((n) => n + 1)}>
                  +
                </button>
              </div>
              <button
                type="button"
                className="btn btn-dark"
                onClick={() => {
                  add(product.id, qty);
                  open();
                }}
              >
                Add to enquiry list
              </button>
            </div>
            {whatsapp && (
              <a className="btn btn-outline full" href={whatsapp} target="_blank" rel="noopener">
                Ask on WhatsApp
              </a>
            )}
            <ul className="perks">
              {PERKS.map((perk) => (
                <li key={perk}>{perk}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="carved" />
      </div>

      <section>
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">You may also like</span>
              <h2>
                More from <em>the workshop</em>
              </h2>
            </div>
          </div>
          <ProductGrid products={relatedProducts(product)} />
        </div>
      </section>
    </>
  );
}
