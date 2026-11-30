import { Link } from "react-router";
import { SITE, telLink, waLink } from "../../config/site";
import { COLLECTIONS } from "../../data/collections";
import { paths } from "../../paths";
import { Logo } from "../Logo";

const YEAR = new Date().getFullYear();

export function Footer() {
  const whatsapp = waLink();

  return (
    <footer className="site-footer wood">
      <div className="container footer-grid">
        <div>
          <Logo light />
          <p className="muted">
            {SITE.tagline}
            <br />
            Solid wood, honest joinery and finishes that deepen with age.
          </p>
        </div>
        <div>
          <h4>Shop</h4>
          {COLLECTIONS.map((collection) => (
            <Link key={collection.slug} to={paths.collections(collection.slug)}>
              {collection.name}
            </Link>
          ))}
        </div>
        <div>
          <h4>Company</h4>
          <Link to={paths.about}>Our Story</Link>
          <Link to={`${paths.about}#craft`}>Craftsmanship</Link>
          <Link to={`${paths.about}#trade`}>Trade &amp; Bulk Orders</Link>
          <Link to={paths.contact}>Contact</Link>
        </div>
        <div>
          <h4>Get in touch</h4>
          {SITE.email && <a href={`mailto:${SITE.email}`}>{SITE.email}</a>}
          {SITE.phone && <a href={telLink(SITE.phone)}>{SITE.phone}</a>}
          {SITE.address && <p className="muted">{SITE.address}</p>}
          <div className="socials">
            {SITE.instagram && (
              <a href={SITE.instagram} target="_blank" rel="noopener">
                Instagram
              </a>
            )}
            {SITE.linkedin && (
              <a href={SITE.linkedin} target="_blank" rel="noopener">
                LinkedIn
              </a>
            )}
            {whatsapp && (
              <a href={whatsapp} target="_blank" rel="noopener">
                WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {YEAR} The Kadamb. All rights reserved.</span>
        <span>
          Designed and developed by <strong>Trusting Brains</strong>
        </span>
      </div>
    </footer>
  );
}
