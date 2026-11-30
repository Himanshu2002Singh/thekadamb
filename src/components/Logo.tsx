import { Link } from "react-router";
import { cx } from "../lib/cx";
import { paths } from "../paths";

// A kadamb blossom: sixteen filaments around a round head
const RAYS = Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * Math.PI * 2;
  return { x1: 20 + Math.cos(a) * 9, y1: 20 + Math.sin(a) * 9, x2: 20 + Math.cos(a) * 15, y2: 20 + Math.sin(a) * 15 };
});

interface LogoProps {
  /** Light version for dark backgrounds */
  light?: boolean;
  onClick?: () => void;
}

export function Logo({ light = false, onClick }: LogoProps) {
  return (
    <Link to={paths.home} className={cx("logo", light && "light")} onClick={onClick}>
      <svg className="logo-mark" viewBox="0 0 40 40" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          {RAYS.map((ray, i) => (
            <line key={i} {...ray} />
          ))}
        </g>
        <circle cx="20" cy="20" r="7.5" fill="currentColor" />
      </svg>
      <span>THE KADAMB</span>
    </Link>
  );
}
