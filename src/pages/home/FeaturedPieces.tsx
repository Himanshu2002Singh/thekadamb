import { Link } from "react-router";
import { ProductGrid } from "../../components/ProductGrid";
import { productById } from "../../data/products";
import { paths } from "../../paths";

const FEATURED = ["KD-BAR-01", "KD-CN-02", "KD-SB-01", "KD-CT-03"].flatMap((id) => productById(id) ?? []);

export function FeaturedPieces() {
  return (
    <section className="featured">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Selected pieces</span>
            <h2>
              From the <em>workshop floor</em>
            </h2>
          </div>
          <Link to={paths.collections()} className="btn btn-outline">
            View all designs
          </Link>
        </div>
        <ProductGrid products={FEATURED} />
      </div>
    </section>
  );
}
