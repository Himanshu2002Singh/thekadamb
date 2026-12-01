import { Link } from "react-router";
import { Reveal } from "../../components/Reveal";
import { COLLECTIONS } from "../../data/collections";
import { photoUrl } from "../../data/images";
import { PRODUCTS } from "../../data/products";
import { paths } from "../../paths";

export function Philosophy() {
  return (
    <section>
      <div className="container philosophy">
        <Reveal className="framed">
          <img src={photoUrl("1769541072159-81a0ad69b66a", 1100)} alt="Wooden dining table in a warm room" loading="lazy" />
        </Reveal>
        <Reveal>
          <span className="eyebrow">Our philosophy</span>
          <blockquote>
            Like the kadamb tree, good furniture grows <em>slowly</em> and stays for generations.
          </blockquote>
          <p className="muted">
            At The Kadamb, skilled artisans bring years of expertise to every piece. We choose high-quality wood and build each
            design to order, so every piece leaves our workshop with its own grain, knots and character.
          </p>
          <div className="stats">
            <div>
              <strong>{PRODUCTS.length}</strong>
              <span>Designs</span>
            </div>
            <div>
              <strong>{COLLECTIONS.length}</strong>
              <span>Collections</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Solid wood</span>
            </div>
          </div>
          <Link to={paths.about} className="btn btn-outline">
            Read our story
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
