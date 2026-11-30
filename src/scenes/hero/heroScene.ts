// Hero: a real, scanned fluted sideboard in a styled vignette. Everything on and above it is real
// too: scanned CC0 props from Poly Haven and a public-domain Mewar painting on the wall. Only the
// room shell and the picture frame are modelled here. Dragging turns the sideboard and a click is
// reported through onTap; the finish and the doors are set from outside.
import * as THREE from "three";
import { reduceMotion } from "../../lib/motion";
import { damp, smooth } from "../core/math";
import { loadModel, seat, type Placement } from "../core/models";
import { createStage } from "../core/stage";
import { plankTexture, WoodMaterial } from "../core/wood";

export type HeroFinish = "natural" | "honey" | "walnut" | "ebony";

export interface HeroSceneEvents {
  /** The first frame with the sideboard in place has been drawn. */
  onReady: () => void;
  /** The sideboard model could not be loaded. */
  onError: () => void;
  /** The canvas was clicked or tapped without dragging. */
  onTap: () => void;
}

export interface HeroScene {
  setFinish: (finish: HeroFinish) => void;
  setDoorsOpen: (open: boolean) => void;
  dispose: () => void;
}

const TOP = 0.68; // sideboard height (m)
const OPEN_ANGLE = 1.62; // ~93 degrees
const YAW_LIMIT = 0.8;
const BASE_YAW = -0.28;

// Multiplied over the scanned texture
const FINISH_TINTS: Record<HeroFinish, string> = {
  natural: "#ffffff",
  honey: "#f2c48f",
  walnut: "#b07c58",
  ebony: "#5c4a40",
};

// "Prince Amar Singh as his own mahout, riding an elephant", Mewar, c. 1695.
// Cleveland Museum of Art 2018.140, public domain (CC0), self-hosted in public/art.
const artUrl = (width: number) => `${import.meta.env.BASE_URL}art/amar-singh-elephant-${width}.jpg`;
const ART_ASPECT = 3400 / 2287;

// Scanned CC0 props from polyhaven.com, placed on the sideboard top (pivot space), heights in metres
const PROPS: Array<[id: string, placement: Placement]> = [
  ["carved_wooden_elephant", { x: -0.4, z: 0.05, rot: 0.5, height: 0.24 }],
  ["brass_vase_01", { x: 0.6, z: -0.12, height: 0.31 }],
  ["potted_plant_02", { x: 0.9, z: 0.01, rot: 0.4, height: 0.46 }],
];

interface Door {
  node: THREE.Object3D;
  sign: number;
  rest: THREE.Quaternion;
}

function buildRoom(scene: THREE.Scene, renderer: THREE.WebGLRenderer) {
  const planks = plankTexture(renderer);
  planks.repeat.set(7, 7);
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 16).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ map: planks, color: "#8a6e5a", roughness: 0.58, envMapIntensity: 0.45 }),
  );
  floor.receiveShadow = true;
  scene.add(floor);

  const backing = new THREE.Mesh(new THREE.PlaneGeometry(16, 7), new THREE.MeshStandardMaterial({ color: "#0b0604", roughness: 1 }));
  backing.position.set(0, 3, -1.42);
  scene.add(backing);

  const step = 0.074;
  const count = Math.ceil(12 / step);
  const slatMaterial = new WoodMaterial({ finish: "walnut", grain: "y", roughness: 0.6, clearcoat: 0 });
  slatMaterial.wood.uLight.value.set("#6a4429");
  slatMaterial.wood.uDark.value.set("#22130a");
  const slats = new THREE.InstancedMesh(new THREE.BoxGeometry(0.058, 4.8, 0.032), slatMaterial, count);
  const matrix = new THREE.Matrix4();
  for (let i = 0; i < count; i++) slats.setMatrixAt(i, matrix.makeTranslation(-6 + i * step, 2.4, -1.38));
  slats.receiveShadow = true;
  scene.add(slats);
}

// Gallery frame: walnut moulding, an off-white mount with a bevel, and the painting behind it.
function hangArt(scene: THREE.Scene, renderer: THREE.WebGLRenderer) {
  const artW = 0.74;
  const artH = artW / ART_ASPECT;
  const mountW = artW + 0.2;
  const mountH = artH + 0.22;
  const mould = 0.034;
  const depth = 0.04;
  const frame = new THREE.Group();
  const wood = new WoodMaterial({ finish: "walnut", grain: "y", roughness: 0.5, clearcoat: 0.2 });
  const bar = (w: number, h: number, x: number, y: number) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, depth), wood);
    b.position.set(x, y, 0);
    frame.add(b);
  };
  bar(mountW + 2 * mould, mould, 0, (mountH + mould) / 2);
  bar(mountW + 2 * mould, mould, 0, -(mountH + mould) / 2);
  bar(mould, mountH, -(mountW + mould) / 2, 0);
  bar(mould, mountH, (mountW + mould) / 2, 0);
  const plane = (w: number, h: number, color: string, z: number, y = 0) => {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ color, roughness: 0.92 }));
    p.position.set(0, y, z);
    frame.add(p);
    return p;
  };
  plane(mountW, mountH, "#e6ddcc", -0.006);
  plane(artW + 0.012, artH + 0.012, "#f5efe3", -0.005, 0.01); // bevelled window edge
  const art = plane(artW, artH, "#ffffff", -0.004, 0.01);
  art.material.roughness = 0.82;
  frame.traverse((o) => {
    o.castShadow = o.receiveShadow = true;
  });
  frame.position.set(0.55, 1.5, -1.34);
  frame.rotation.x = -0.02;
  scene.add(frame);

  return new THREE.TextureLoader().loadAsync(artUrl(window.innerWidth < 900 ? 960 : 1280)).then((texture) => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    art.material.map = texture;
    art.material.needsUpdate = true;
  });
}

// Brass diya lantern (Poly Haven, CC0) on the left end of the top, lit by its own flame.
function placeLantern(pivot: THREE.Group) {
  const light = new THREE.PointLight("#ffb062", 0, 2.4, 2);
  const flames: THREE.MeshStandardMaterial[] = [];
  const ready = loadModel("brass_diya_lantern").then((model) => {
    for (const name of ["brass_diya_lantern_chain", "brass_diya_lantern_connection"]) model.getObjectByName(name)?.removeFromParent();
    model.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      const material = o.material as THREE.MeshStandardMaterial;
      if (!material.name.endsWith("_flame")) return;
      const flame = material.clone();
      flame.emissive.set("#ffa850");
      flame.emissiveMap = flame.map;
      flame.emissiveIntensity = 0;
      o.material = flame;
      o.castShadow = false;
      flames.push(flame);
    });
    seat(model, { x: -0.8, z: -0.04, y: TOP, rot: 0.35, height: 0.34 });
    const glow = new THREE.Box3();
    model.traverse((o) => {
      if (o instanceof THREE.Mesh && flames.includes(o.material as THREE.MeshStandardMaterial)) glow.expandByObject(o);
    });
    if (glow.isEmpty()) light.position.set(-0.8, TOP + 0.14, -0.04);
    else glow.getCenter(light.position);
    pivot.add(model, light);
  });
  return { ready, light, flames };
}

/** Mounts the hero scene in `container` (it fills it). */
export function createHeroScene(container: HTMLElement, events: HeroSceneEvents): HeroScene {
  const stage = createStage(container, { fov: 30, exposure: 1.0, envIntensity: 0.3, bloom: [0.35, 0.5, 0.9] });
  const { scene, camera, renderer, canvas } = stage;
  scene.background = new THREE.Color("#120b07");
  scene.fog = new THREE.Fog("#120b07", 7.5, 15);
  stage.setShift((size) => (size.aspect > 1.15 ? 0.2 : 0));

  buildRoom(scene, renderer);
  const pivot = new THREE.Group(); // turns the sideboard and everything on it
  pivot.position.set(0, 0, -0.2);
  scene.add(pivot);
  const lantern = placeLantern(pivot);

  scene.add(new THREE.HemisphereLight("#ffe9d2", "#1a0f08", 0.45));
  const key = new THREE.SpotLight("#ffe2bd", 85, 0, 0.5, 0.8, 2);
  key.position.set(-2.6, 4.2, 3.2);
  key.target.position.set(0, 0.5, -0.2);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.bias = -0.0002;
  key.shadow.normalBias = 0.02;
  scene.add(key, key.target);
  const wash = new THREE.SpotLight("#ffb978", 22, 0, 0.8, 1, 2);
  wash.position.set(2.8, 3.9, 1.2);
  wash.target.position.set(1.0, 1.4, -1.4);
  scene.add(wash, wash.target);
  // Warm fill inside the open cubbies, spread out so there is no single hotspot
  const inside = [-0.6, 0.6].map((x) => {
    const light = new THREE.PointLight("#ffbe7a", 0, 1.3, 2);
    light.position.set(x, 0.5, 0.12);
    pivot.add(light);
    return light;
  });

  // ---- load the sideboard, the props and the painting; reveal once all have settled ----
  // "Modern Wooden Cabinet" by Patrik Pangerl, CC0, polyhaven.com
  let disposed = false;
  let cabinetLoaded = false;
  let assetsSettled = false;
  const doors: Door[] = [];
  const tinted: THREE.MeshStandardMaterial[] = [];
  const cabinet = loadModel("modern_wooden_cabinet", window.innerWidth < 900 ? "1k" : "2k").then((model) => {
    // Own copies of the materials, so the finish tint never leaks into the shared model cache
    const copies = new Map<THREE.Material, THREE.MeshStandardMaterial>();
    model.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      const shared = o.material as THREE.MeshStandardMaterial;
      let own = copies.get(shared);
      if (!own) {
        own = shared.clone();
        own.envMapIntensity = 0.9;
        copies.set(shared, own);
        tinted.push(own);
      }
      o.material = own;
    });
    const hinges = [
      ["modern_wooden_cabinet_door_l", -1],
      ["modern_wooden_cabinet_door_r", 1],
    ] as const;
    for (const [name, sign] of hinges) {
      const node = model.getObjectByName(name);
      if (node) doors.push({ node, sign, rest: node.quaternion.clone() });
    }
    pivot.add(model);
    cabinetLoaded = true;
  });
  const props = PROPS.map(([id, placement]) =>
    loadModel(id).then((model) => {
      pivot.add(seat(model, { ...placement, y: TOP }));
    }),
  );
  void Promise.allSettled([cabinet, hangArt(scene, renderer), lantern.ready, ...props]).then((results) => {
    if (disposed) return;
    for (const result of results) if (result.status === "rejected") console.warn("Hero asset failed to load", result.reason);
    assetsSettled = true;
    if (!cabinetLoaded) events.onError();
  });

  // ---- drag to turn, tap to open or close ----
  let finish: HeroFinish = "natural";
  let doorsOpen = false;
  let yaw = 0;
  let yawVelocity = 0;
  let dragging = false;
  let lastX = 0;
  let downX = 0;
  let idleUntil = 0;
  let clock = 0;
  const pointer = { x: 0, y: 0 };
  const listeners = new AbortController();
  const { signal } = listeners;
  canvas.addEventListener(
    "pointerdown",
    (e) => {
      dragging = true;
      lastX = downX = e.clientX;
      canvas.setPointerCapture(e.pointerId);
      canvas.classList.add("grabbing");
    },
    { signal },
  );
  canvas.addEventListener(
    "pointermove",
    (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      pointer.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!dragging) return;
      yawVelocity = (e.clientX - lastX) * 0.005;
      yaw += yawVelocity;
      lastX = e.clientX;
      idleUntil = clock + 3;
    },
    { signal },
  );
  const release = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    canvas.classList.remove("grabbing");
    if (Math.abs(e.clientX - downX) < 5) events.onTap();
  };
  canvas.addEventListener("pointerup", release, { signal });
  canvas.addEventListener("pointercancel", release, { signal });

  // ---- animation ----
  let doorAmount = 0;
  let glow = 0;
  let sway = 0;
  let readyAt = -1;
  const tint = new THREE.Color();
  const turn = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  const look = new THREE.Vector3();
  stage.run((t, dt) => {
    clock = t;
    if (assetsSettled && cabinetLoaded && readyAt < 0) {
      readyAt = t;
      requestAnimationFrame(() => {
        if (!disposed) events.onReady();
      });
    }
    const since = readyAt < 0 ? 0 : t - readyAt;

    doorAmount += ((doorsOpen ? 1 : 0) - doorAmount) * damp(dt, 2.2);
    const ease = doorAmount * doorAmount * (3 - 2 * doorAmount);
    for (const door of doors) {
      turn.setFromAxisAngle(up, door.sign * ease * OPEN_ANGLE);
      door.node.quaternion.copy(turn).multiply(door.rest);
    }
    for (const light of inside) light.intensity = 0.55 * ease;

    tint.set(FINISH_TINTS[finish]);
    for (const material of tinted) material.color.lerp(tint, damp(dt, 4));

    glow += (smooth(0.3, 1.6, since) - glow) * damp(dt, 3);
    const flicker = reduceMotion ? 1 : 0.9 + 0.06 * Math.sin(t * 13.7) + 0.04 * Math.sin(t * 7.9 + 1.3);
    lantern.light.intensity = 0.55 * glow * flicker;
    for (const flame of lantern.flames) flame.emissiveIntensity = 2.4 * glow * flicker;

    if (!dragging) {
      yaw += yawVelocity;
      yawVelocity *= Math.exp(-dt * 4);
    }
    yaw = THREE.MathUtils.clamp(yaw, -YAW_LIMIT - BASE_YAW, YAW_LIMIT - BASE_YAW);
    const swayTarget = reduceMotion || t < idleUntil ? 0 : Math.sin(t * 0.3) * 0.18;
    sway += (swayTarget - sway) * damp(dt, 0.8);
    pivot.rotation.y = BASE_YAW + yaw + sway;

    const portrait = stage.size.aspect < 0.9;
    const intro = reduceMotion ? 1 : smooth(0, 2.6, since);
    const distance = (portrait ? 7.4 : 5.4) + (1 - intro) * 1.6;
    camera.position.set(0.35 + pointer.x * 0.2, 1.3 + (1 - intro) * 0.45 - pointer.y * 0.08, distance - 0.2);
    look.set(0, portrait ? 0.85 : 0.92, -0.25);
    camera.lookAt(look);
  });

  return {
    setFinish(next) {
      finish = next;
    },
    setDoorsOpen(open) {
      doorsOpen = open;
    },
    dispose() {
      disposed = true;
      listeners.abort();
      stage.dispose();
    },
  };
}
