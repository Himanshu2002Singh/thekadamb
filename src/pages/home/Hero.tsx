import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router";
import { waLink } from "../../config/site";
import { photoUrl } from "../../data/images";
import { cx } from "../../lib/cx";
import { hideLoader } from "../../lib/loader";
import { reduceMotion } from "../../lib/motion";
import { supportsWebGL } from "../../lib/webgl";
import { paths } from "../../paths";
import type { HeroFinish, HeroScene } from "../../scenes/hero/heroScene";

const FINISHES: Record<HeroFinish, { label: string; swatch: string }> = {
  natural: { label: "Natural", swatch: "#9a6b45" },
  honey: { label: "Honey", swatch: "#b5763d" },
  walnut: { label: "Walnut", swatch: "#6b4529" },
  ebony: { label: "Ebony", swatch: "#3a2a22" },
};
const FINISH_IDS = Object.keys(FINISHES) as HeroFinish[];

/** The doors swing open by themselves this long after the scene appears, unless the visitor got there first. */
const AUTO_OPEN_MS = reduceMotion ? 0 : 2200;

/** Full-height hero with the 3D sideboard: drag to turn it, pick a finish, open the doors. */
export function Hero() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const doorsTouched = useRef(false);
  const [scene, setScene] = useState<HeroScene | null>(null);
  const [failed, setFailed] = useState(() => !supportsWebGL());
  const [finish, setFinish] = useState<HeroFinish>("natural");
  const [doorsOpen, setDoorsOpen] = useState(false);

  const toggleDoors = useCallback(() => {
    doorsTouched.current = true;
    setDoorsOpen((open) => !open);
  }, []);

  // three.js loads on demand, so it never weighs down the other pages
  useEffect(() => {
    const host = canvasRef.current;
    if (failed || !host) {
      hideLoader();
      return;
    }
    let cancelled = false;
    let mounted: HeroScene | undefined;
    let autoOpen = 0;
    import("../../scenes/hero/heroScene")
      .then(({ createHeroScene }) => {
        if (cancelled) return;
        mounted = createHeroScene(host, {
          onReady: () => {
            hideLoader();
            autoOpen = window.setTimeout(() => {
              if (!doorsTouched.current) setDoorsOpen(true);
            }, AUTO_OPEN_MS);
          },
          onError: () => setFailed(true),
          onTap: toggleDoors,
        });
        setScene(mounted);
      })
      .catch((error: unknown) => {
        console.error(error);
        setFailed(true);
      });
    return () => {
      cancelled = true;
      window.clearTimeout(autoOpen);
      mounted?.dispose();
      setScene(null);
    };
  }, [failed, toggleDoors]);

  useEffect(() => scene?.setFinish(finish), [scene, finish]);
  useEffect(() => scene?.setDoorsOpen(doorsOpen), [scene, doorsOpen]);

  const finishLabel = FINISHES[finish].label;
  const whatsapp = waLink(`Hello The Kadamb, I'm interested in the fluted sideboard in the ${finishLabel} finish.`);

  return (
    <section className={cx("hero", failed && "no-3d")}>
      <div className="hero-stage">
        {failed && (
          <img className="hero-fallback" src={photoUrl("1783018563064-bd08fcc49f8d", 2000)} alt="Walnut bar cabinet in a warmly lit room" />
        )}
        <div ref={canvasRef} className="hero-canvas" role="img" aria-label="3D fluted sideboard. Drag to turn it, click to open the doors." />
        <div className="hero-caption">
          <span>Shown</span>
          <strong>Fluted sideboard</strong>
          {whatsapp ? (
            <a href={whatsapp} target="_blank" rel="noopener">
              Enquire about this piece →
            </a>
          ) : (
            <Link to={paths.contact}>Enquire about this piece →</Link>
          )}
        </div>
        <div className="hero-ui">
          <div className="finish-picker">
            <span className="finish-label">
              Finish · <strong>{finishLabel}</strong>
            </span>
            <div className="swatches" role="radiogroup" aria-label="Wood finish">
              {FINISH_IDS.map((id) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={finish === id}
                  aria-label={FINISHES[id].label}
                  style={{ "--c": FINISHES[id].swatch } as CSSProperties}
                  onClick={() => setFinish(id)}
                />
              ))}
            </div>
          </div>
          <button type="button" className="door-toggle" onClick={toggleDoors}>
            {doorsOpen ? "Close doors" : "Open doors"}
          </button>
          <span className="drag-hint">Drag to turn</span>
        </div>
      </div>
      <div className="container">
        <div className="hero-content">
          <span className="eyebrow">Solid wood · Handcrafted in Jodhpur</span>
          <h1>
            <span className="split-line">
              <span>Furniture with roots.</span>
            </span>
            <span className="split-line">
              <span>
                <em>Grain with a story.</em>
              </span>
            </span>
          </h1>
          <p>
            Bar cabinets, sideboards, consoles and tables, built by hand from solid sheesham, mango and teak, and finished to grow
            richer with every year.
          </p>
          <div className="hero-actions">
            <Link to={paths.collections()} className="btn btn-brass">
              Explore collections
            </Link>
            <Link to={paths.contact} className="btn btn-outline">
              Request catalogue
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
