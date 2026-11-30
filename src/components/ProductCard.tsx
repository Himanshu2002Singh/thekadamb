import type { PointerEvent } from "react";
import { Link } from "react-router";
import { collectionBySlug } from "../data/collections";
import { photoUrl } from "../data/images";
import type { Product } from "../data/types";
import { useEnquiry } from "../features/enquiry/context";
import { useReveal } from "../hooks/useReveal";
import { paths } from "../paths";

// The photo tilts toward the pointer, and --gx / --gy move its highlight (see .card-img in the styles).
const canTilt = !window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches;

function tilt(event: PointerEvent<HTMLElement>) {
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;
  el.style.transform = `perspective(800px) rotateY(${(x - 0.5) * 10}deg) rotateX(${(0.5 - y) * 10}deg)`;
  el.style.setProperty("--gx", `${x * 100}%`);
  el.style.setProperty("--gy", `${y * 100}%`);
}

function untilt(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.transform = "";
}

const tiltHandlers = canTilt ? { onPointerMove: tilt, onPointerLeave: untilt } : {};

export function ProductCard({ product }: { product: Product }) {
  const { add } = useEnquiry();
  const reveal = useReveal<HTMLElement>("card");
  const href = paths.product(product.id);

  return (
    <article {...reveal}>
      <Link to={href} className="card-img" {...tiltHandlers}>
        <img src={photoUrl(product.img, 700)} alt={product.name} loading="lazy" />
        {product.badge && <span className="badge">{product.badge}</span>}
      </Link>
      <div className="card-body">
        <span className="card-cat">{collectionBySlug(product.collection)?.name}</span>
        <h3>
          <Link to={href}>{product.name}</Link>
        </h3>
        <div className="card-foot">
          <span className="code">{product.id}</span>
          <button type="button" className="link-btn" onClick={() => add(product.id)}>
            Add to enquiry +
          </button>
        </div>
      </div>
    </article>
  );
}
