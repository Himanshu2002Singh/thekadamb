// Renderer, bloom pipeline and a render loop that only runs while the scene is on screen.
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";

export interface StageOptions {
  fov?: number;
  exposure?: number;
  envIntensity?: number;
  /** UnrealBloomPass strength, radius and threshold */
  bloom?: [strength: number, radius: number, threshold: number];
}

export interface StageSize {
  w: number;
  h: number;
  aspect: number;
}

export interface Stage {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene: THREE.Scene;
  readonly camera: THREE.PerspectiveCamera;
  readonly canvas: HTMLCanvasElement;
  readonly size: Readonly<StageSize>;
  /** How far to push the subject right, as a fraction of the width, to leave room for the copy. */
  setShift: (shift: (size: StageSize) => number) => void;
  /** Calls `tick` and renders every frame while the stage is near the viewport. */
  run: (tick: (t: number, dt: number) => void) => void;
  /** Stops the loop, frees GPU memory and removes the canvas. */
  dispose: () => void;
}

/** Creates a WebGL canvas that fills `container`. */
export function createStage(
  container: HTMLElement,
  { fov = 30, exposure = 1, envIntensity = 0.3, bloom = [0.6, 0.5, 0.85] }: StageOptions = {},
): Stage {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = exposure;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const canvas = renderer.domElement;
  container.append(canvas);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  scene.environment = pmrem.fromScene(room, 0.04).texture;
  scene.environmentIntensity = envIntensity;
  room.dispose();
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(fov, 1, 0.05, 60);
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(256, 256), ...bloom));
  composer.addPass(new OutputPass());

  const size: StageSize = { w: 1, h: 1, aspect: 1 };
  let shift: (size: StageSize) => number = () => 0;
  let stop = () => {};

  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    Object.assign(size, { w, h, aspect: w / h });
    const pixelRatio = Math.min(window.devicePixelRatio, w > 1500 ? 1.4 : 1.75);
    renderer.setPixelRatio(pixelRatio);
    composer.setPixelRatio(pixelRatio);
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    camera.aspect = w / h;
    const offset = shift(size);
    if (offset) camera.setViewOffset(w, h, -offset * w, 0, w, h);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  }

  function run(tick: (t: number, dt: number) => void) {
    let raf = 0;
    let last = 0;
    let t = 0;
    const frame = (now: number) => {
      const dt = Math.min(0.25, (now - last) / 1000 || 0.016);
      last = now;
      t += dt;
      tick(t, dt);
      composer.render(dt);
      raf = requestAnimationFrame(frame);
    };
    const visibility = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(raf);
        if (!entry.isIntersecting) return;
        last = performance.now();
        raf = requestAnimationFrame(frame);
      },
      { rootMargin: "120px" },
    );
    const resizing = new ResizeObserver(resize);
    visibility.observe(container);
    resizing.observe(canvas);
    resize();
    stop = () => {
      visibility.disconnect();
      resizing.disconnect();
      cancelAnimationFrame(raf);
    };
  }

  function dispose() {
    stop();
    scene.traverse(disposeNode);
    scene.environment?.dispose();
    for (const pass of composer.passes) pass.dispose();
    composer.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  }

  return {
    renderer,
    scene,
    camera,
    canvas,
    size,
    run,
    dispose,
    setShift(next) {
      shift = next;
      resize();
    },
  };
}

/** Frees the GPU side of a node. Models shared through the cache upload again the next time they are drawn. */
function disposeNode(node: THREE.Object3D) {
  if (node instanceof THREE.Light) node.dispose();
  if (node instanceof THREE.InstancedMesh) node.dispose();
  if (!(node instanceof THREE.Mesh || node instanceof THREE.Line || node instanceof THREE.Points)) return;
  node.geometry.dispose();
  for (const material of Array.isArray(node.material) ? node.material : [node.material]) {
    for (const value of Object.values(material)) if (value instanceof THREE.Texture) value.dispose();
    material.dispose();
  }
}
