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
            The Kadamb is a workshop of carpenters, carvers and polishers in Jodhpur. We work only in solid, seasoned wood and build
            every piece to order, so each one leaves our floor with its own grain, knots and character.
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
