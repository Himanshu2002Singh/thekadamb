import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { cx } from "../../lib/cx";
import { supportsWebGL } from "../../lib/webgl";
import { paths } from "../../paths";
import type { BuildScene } from "../../scenes/build/buildScene";

const STEPS = [
  { title: "Design", text: "Every piece starts as a hand-drawn elevation, sized to the millimetre." },
  { title: "Timber", text: "Kiln-dried sheesham is cut and planed into each part." },
  { title: "Joinery", text: "Dovetails and mortise-and-tenon joints lock the frame. No visible screws." },
  { title: "Finish", text: "Three coats of hand-rubbed oil bring the grain to life." },
  { title: "Details", text: "Solid brass pulls and a final inspection before it ships." },
];

const twoDigits = (n: number) => String(n).padStart(2, "0");

/** "How a Kadamb piece comes together": a sideboard builds itself in 3D as the visitor scrolls. */
export function BuildSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const calloutsRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLSpanElement>(null);
  const [failed, setFailed] = useState(() => !supportsWebGL());
  const [step, setStep] = useState(0);
  const [built, setBuilt] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const track = sectionRef.current;
    const host = canvasRef.current;
    const labels = calloutsRef.current;
    if (failed || !track || !host || !labels) return;
    let cancelled = false;
    let scene: BuildScene | undefined;
    const onProgress = (build: number, scroll: number) => {
      railRef.current?.style.setProperty("transform", `scaleY(${build})`);
      // Unchanged values skip the re-render, so calling these every frame is cheap
      setStep(Math.min(STEPS.length - 1, Math.floor(build * STEPS.length)));
      setBuilt(build > 0.93);
      setStarted(scroll > 0.02);
    };
    import("../../scenes/build/buildScene")
      .then(({ createBuildScene }) => {
        if (!cancelled) scene = createBuildScene(host, { track, labels, onProgress });
      })
      .catch((error: unknown) => {
        console.error(error);
        setFailed(true);
      });
    return () => {
      cancelled = true;
      scene?.dispose();
    };
  }, [failed]);

  return (
    <section ref={sectionRef} className={cx("build", failed && "no-3d")}>
      <div className="build-sticky">
        <div ref={canvasRef} className="build-canvas" aria-hidden="true" />
        <div ref={calloutsRef} className="callouts" aria-hidden="true" />
        <div className="container build-copy">
          <span className="eyebrow">From drawing to your home</span>
          <h2>
            How a Kadamb piece <em>comes together</em>
          </h2>
          <ol className="build-steps">
            {STEPS.map(({ title, text }, i) => (
              <li key={title} className={cx("build-step", i === step && "on")}>
                <b>{twoDigits(i + 1)}</b>
                <div>
                  <strong>{title}</strong>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="build-progress" aria-hidden="true">
          <span className="build-count">{twoDigits(step + 1)}</span>
          <div className="build-rail">
            <span ref={railRef} />
          </div>
          <span>{twoDigits(STEPS.length)}</span>
        </div>
        <div className={cx("build-hint", started && "hide")} aria-hidden="true">
          Scroll to build
        </div>
        <Link className={cx("build-cta btn btn-brass", built && "show")} to={paths.collections("sideboards")}>
          See the sideboards
        </Link>
      </div>
    </section>
  );
}
