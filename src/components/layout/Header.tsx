import { useRef, useState } from "react";
import { NavLink } from "react-router";
import { useEnquiry } from "../../features/enquiry/context";
import { useBodyClass } from "../../hooks/useBodyClass";
import { useHeaderScroll } from "../../hooks/useHeaderScroll";
import { cx } from "../../lib/cx";
import { paths } from "../../paths";
import { Logo } from "../Logo";

const NAV_LINKS = [
  { to: paths.home, label: "Home" },
  { to: paths.collections(), label: "Collections" },
  { to: paths.about, label: "Our Story" },
  { to: paths.contact, label: "Contact" },
];

export function Header() {
  const { count, open } = useEnquiry();
  const [menuOpen, setMenuOpen] = useState(false);
  const announceRef = useRef<HTMLDivElement>(null);
  const closeMenu = () => setMenuOpen(false);

  useHeaderScroll(announceRef);
  useBodyClass("menu-open", menuOpen);

  return (
    <header className="site-header">
      <div ref={announceRef} className="announce">
        Handcrafted in Jodhpur · Solid wood · Made to order · Pan-India &amp; export delivery
      </div>
      <nav className="nav container">
        <button
          type="button"
          className="icon-btn menu-toggle"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <svg viewBox="0 0 24 24">
            <path d="M3 7h18M3 12h18M3 17h18" />
          </svg>
        </button>
        <Logo onClick={closeMenu} />
        <div className="nav-links">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === paths.home} onClick={closeMenu}>
              {label}
            </NavLink>
          ))}
        </div>
        <button type="button" className="icon-btn cart-toggle" aria-label="Open enquiry list" onClick={open}>
          <svg viewBox="0 0 24 24">
            <path d="M6 7h12l-1 13H7L6 7Z" />
            <path d="M9 7a3 3 0 0 1 6 0" />
          </svg>
          <span className={cx("cart-count", count > 0 && "show")}>{count}</span>
        </button>
      </nav>
    </header>
  );
}
