import { useEffect } from "react";
import { Link } from "react-router";
import { waLink } from "../../config/site";
import { photoUrl } from "../../data/images";
import { paths } from "../../paths";
import { useEnquiry } from "./context";
import { listText } from "./message";

/** Side drawer with the enquiry list, sent on WhatsApp or through the contact form. */
export function EnquiryDrawer() {
  const { lines, isOpen, close, changeQty } = useEnquiry();
  const whatsapp = lines.length ? waLink(`Hello The Kadamb, I'd like to enquire about:\n${listText(lines)}`) : "";

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, close]);

  return (
    <>
      <div className="drawer-backdrop" onClick={close} />
      <aside className="drawer" aria-label="Enquiry list" aria-hidden={!isOpen} inert={!isOpen}>
        <div className="drawer-head">
          <h3>Your list</h3>
          <button type="button" className="icon-btn drawer-close" aria-label="Close" onClick={close}>
            <svg viewBox="0 0 24 24">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <div className="drawer-items">
          {lines.length > 0 ? (
            lines.map(({ product, qty }) => (
              <div className="line" key={product.id}>
                <img src={photoUrl(product.img, 160)} alt="" />
                <div>
                  <Link to={paths.product(product.id)} onClick={close}>
                    {product.name}
                  </Link>
                  <span className="muted">
                    {product.id} · {product.wood}
                  </span>
                  <div className="qty">
                    <button type="button" aria-label="Decrease" onClick={() => changeQty(product.id, -1)}>
                      −
                    </button>
                    <span>{qty}</span>
                    <button type="button" aria-label="Increase" onClick={() => changeQty(product.id, 1)}>
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="empty">
              Your list is empty.
              <br />
              <Link to={paths.collections()} onClick={close}>
                Browse the collections
              </Link>
            </p>
          )}
        </div>
        <div className="drawer-foot">
          {lines.length > 0 && (
            <>
              <p className="muted small">We reply with pricing, finishes and lead time within one working day.</p>
              {whatsapp && (
                <a className="btn btn-dark full" href={whatsapp} target="_blank" rel="noopener">
                  Enquire on WhatsApp
                </a>
              )}
              <Link className="btn btn-outline full" to={paths.enquiryForm} onClick={close}>
                Send enquiry by form
              </Link>
            </>
          )}
        </div>
      </aside>
    </>
  );
}
