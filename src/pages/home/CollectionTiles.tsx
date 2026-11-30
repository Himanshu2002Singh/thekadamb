import type { CSSProperties } from "react";
import { Link } from "react-router";
import { COLLECTIONS } from "../../data/collections";
import { photoUrl } from "../../data/images";
import { productsIn } from "../../data/products";
import type { Collection } from "../../data/types";
import { useReveal } from "../../hooks/useReveal";
import { paths } from "../../paths";

function CollectionTile({ collection }: { collection: Collection }) {
  const reveal = useReveal<HTMLAnchorElement>("tile");
  const crop = collection.pos ? ({ "--pos": collection.pos } as CSSProperties) : undefined;

  return (
    <Link to={paths.collections(collection.slug)} {...reveal}>
      <img src={photoUrl(collection.img, 900)} alt={collection.name} loading="lazy" style={crop} />
      <div className="tile-text">
        <span className="tile-count">{productsIn(collection.slug).length} designs</span>
        <h3>{collection.name}</h3>
        <p>{collection.blurb}</p>
        <span className="tile-cta">Explore →</span>
      </div>
    </Link>
  );
}

export function CollectionTiles() {
  return (
    <section>
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Explore the range</span>
            <h2>
              Seven collections,
              <br />
              <em>one craft.</em>
            </h2>
          </div>
          <p className="muted">
            From statement bar cabinets to everyday console tables, every collection shares the same seasoned wood and hand-rubbed
            finish.
          </p>
        </div>
        <div className="tiles">
          {COLLECTIONS.map((collection) => (
            <CollectionTile key={collection.slug} collection={collection} />
          ))}
        </div>
      </div>
    </section>
  );
}
