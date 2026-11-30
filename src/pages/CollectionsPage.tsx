import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router";
import { CtaSection } from "../components/CtaSection";
import { PageHero } from "../components/PageHero";
import { ProductGrid } from "../components/ProductGrid";
import { COLLECTIONS, collectionBySlug } from "../data/collections";
import { PRODUCTS, productsIn } from "../data/products";
import { usePageMeta } from "../hooks/usePageMeta";
import { paths } from "../paths";

type SortOrder = "featured" | "az";

const FILTERS = [{ slug: undefined, name: "All" }, ...COLLECTIONS];

/** All pieces, or one collection at /collections/:slug. */
export function CollectionsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [sort, setSort] = useState<SortOrder>("featured");
  const collection = slug ? collectionBySlug(slug) : undefined;

  usePageMeta(
    `${collection?.name ?? "Collections"} · The Kadamb`,
    "Browse The Kadamb's handcrafted solid wood collections: bar cabinets, storage, coffee tables, dining tables, TV consoles, console tables and sideboards.",
  );

  if (slug && !collection) return <Navigate to={paths.collections()} replace />;

  const shown = collection ? productsIn(collection.slug) : PRODUCTS;
  const products = sort === "az" ? [...shown].sort((a, b) => a.name.localeCompare(b.name)) : shown;
  const showCollection = (next?: string) => navigate(paths.collections(next), { replace: true, preventScrollReset: true });

  return (
    <>
      <PageHero
        wood
        eyebrow="The Kadamb collection"
        title={
          <>
            Made from wood. <em>Made for living.</em>
          </>
        }
        text="Seven collections of solid wood furniture, each piece built to order in our Jodhpur workshop."
      />

      <div className="toolbar">
        <div className="container">
          <div className="filters" role="group" aria-label="Filter by collection">
            {FILTERS.map(({ slug: id, name }) => {
              const active = id === collection?.slug;
              return (
                <button key={name} type="button" className={active ? "active" : undefined} aria-pressed={active} onClick={() => showCollection(id)}>
                  {name}
                </button>
              );
            })}
          </div>
          <div className="toolbar-right">
            <span className="muted">
              {products.length} piece{products.length === 1 ? "" : "s"}
            </span>
            <label className="sort-control">
              Sort
              <select value={sort} onChange={(event) => setSort(event.target.value as SortOrder)}>
                <option value="featured">Featured</option>
                <option value="az">Name A–Z</option>
              </select>
            </label>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="col-head">
          <h2>
            {collection ? (
              collection.name
            ) : (
              <>
                All <em>pieces</em>
              </>
            )}
          </h2>
          <p className="muted">{collection ? collection.blurb : "Every piece in the collection, made to order in solid wood."}</p>
        </div>
        <ProductGrid className="catalog" products={products} />
      </div>

      <CtaSection
        wood
        eyebrow="Custom orders"
        title={
          <>
            Don't see the exact size? <em>We'll make it.</em>
          </>
        }
        text="Every design can be adjusted in size, wood and finish."
      >
        <Link to={paths.contact} className="btn btn-brass">
          Request a custom piece
        </Link>
      </CtaSection>
    </>
  );
}
