// "From drawing to your home": a scroll-driven build of a fluted sideboard.
// 1 blueprint lines draw in  2 raw timber materialises, exploded  3 joinery: parts slide home
// 4 an oil finish sweeps across  5 brass pulls drop in and the piece is styled with scanned props.
// The build finishes at BUILT of the scroll; the rest holds the finished piece while the camera settles.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { clamp01, damp, easeOutBack, smooth } from "../core/math";
import { loadModel, seat, type Placement } from "../core/models";
import { createStage } from "../core/stage";
import { type GrainAxis, WoodMaterial } from "../core/wood";

export interface BuildSceneOptions {
  /** The tall section whose scroll position drives the build. */
  track: HTMLElement;
  /** Layer for the labels that follow parts in the exploded view. */
  labels: HTMLElement;
  /** Called every frame with the build progress (0 to 1) and the eased scroll progress through the track. */
  onProgress: (build: number, scroll: number) => void;
}

export interface BuildScene {
  dispose: () => void;
}

// Sideboard dimensions (m)
const W = 2.2;
const D = 0.5;
const H = 0.7;
const T = 0.025;
const LEG = 0.32;
const Y0 = LEG;
const BAY = (W - 2 * T) / 3;
const DOOR_H = H - T - 0.012;
const LAST_ORDER = 6;

const BUILT = 0.8;
const UP = new THREE.Vector3(0, 1, 0);

// Scanned CC0 props from polyhaven.com: [id, x on the top, placement with the height in metres]
const PROPS: Array<[id: string, x: number, placement: Placement]> = [
  ["potted_plant_02", -0.72, { rot: 0.4, height: 0.46 }],
  ["carved_wooden_elephant", 0.4, { rot: -0.5, height: 0.24 }],
  ["brass_vase_01", 0.82, { height: 0.31 }],
];

type Vec3 = [number, number, number];

interface PartSpec {
  geo: THREE.BufferGeometry;
  /** Shape outlined by the blueprint lines (defaults to geo) */
  lineGeo?: THREE.BufferGeometry;
  pos: Vec3;
  rot?: Vec3;
  /** Offset in the exploded view */
  explode: Vec3;
  /** Assembly order: lower numbers slide home first */
  order: number;
  grain: GrainAxis;
}

interface Part {
  group: THREE.Group;
  mesh: THREE.Mesh;
  material: WoodMaterial;
  lineMaterial: THREE.LineDashedMaterial;
  lines: THREE.LineSegments;
  /** Total length of the outline, for drawing it in */
  outline: number;
  home: THREE.Vector3;
  explode: THREE.Vector3;
  order: number;
}

// Door with real flutes: a scalloped profile extruded upwards.
function flutedDoorGeometry(w: number, h: number, flutes = 14) {
  const base = 0.02;
  const depth = 0.009;
  const fw = w / flutes;
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2, 0);
  shape.lineTo(-w / 2, base);
  for (let i = 0; i < flutes; i++) shape.absellipse(-w / 2 + fw * (i + 0.5), base, fw / 2, depth, Math.PI, 0, true);
  shape.lineTo(w / 2, 0);
  shape.lineTo(-w / 2, 0);
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: h, bevelEnabled: false, curveSegments: 8 });
  geometry.rotateX(Math.PI / 2); // extrusion axis -> -y, profile depth -> +z
  geometry.translate(0, h / 2, 0); // centre vertically
  return geometry;
}

/** Mounts the build scene in `container` (it fills it). */
export function createBuildScene(container: HTMLElement, { track, labels, onProgress }: BuildSceneOptions): BuildScene {
  const stage = createStage(container, { fov: 32, exposure: 1.0, envIntensity: 0.35, bloom: [0.6, 0.45, 0.82] });
  const { scene, camera } = stage;
  const background = new THREE.Color("#17100b");
  scene.background = background;
  scene.fog = new THREE.Fog(background, 7, 17);
  stage.setShift((size) => (size.aspect > 1.15 ? 0.15 : 0));

  // Studio: floor, drafting grid, lights
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 40).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: "#2a1d13", roughness: 0.92 }),
  );
  floor.receiveShadow = true;
  scene.add(floor);
  const grid = new THREE.GridHelper(24, 96, "#8a6338", "#4a3420");
  grid.position.y = 0.002;
  const gridMaterial = grid.material as THREE.LineBasicMaterial;
  gridMaterial.transparent = true;
  scene.add(grid);

  scene.add(new THREE.HemisphereLight("#ffe6c8", "#24160c", 0.5));
  const key = new THREE.DirectionalLight("#ffd9ab", 2.2);
  key.position.set(3, 6.5, 4.5);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -3.5, right: 3.5, top: 3.5, bottom: -3.5, near: 1, far: 20 });
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  scene.add(key);
  const rim = new THREE.SpotLight("#ffb978", 0, 0, 0.6, 1, 2);
  rim.position.set(-2.5, 3.2, -2.5);
  rim.target.position.set(0, 0.6, 0);
  scene.add(rim, rim.target);

  // ---- parts ----
  const parts: Part[] = [];
  const lineColor = new THREE.Color(1.7, 1.12, 0.52); // HDR, so bloom makes the drafting lines glow
  function part({ geo, lineGeo = geo, pos, rot = [0, 0, 0], explode, order, grain }: PartSpec) {
    const material = new WoodMaterial({ finish: "honey", grain, raw: true });
    material.wood.uReveal.value = 0;
    const mesh = new THREE.Mesh(geo, material);
    mesh.receiveShadow = true;
    const lineMaterial = new THREE.LineDashedMaterial({ color: lineColor, dashSize: 0, gapSize: 1e3, transparent: true, depthWrite: false });
    const lines = new THREE.LineSegments(new THREE.EdgesGeometry(lineGeo, 35), lineMaterial);
    lines.computeLineDistances();
    const distances = lines.geometry.getAttribute("lineDistance");
    const group = new THREE.Group();
    group.add(mesh, lines);
    group.position.set(...pos);
    group.rotation.set(...rot);
    scene.add(group);
    const p: Part = {
      group,
      mesh,
      material,
      lineMaterial,
      lines,
      outline: distances.getX(distances.count - 1),
      home: group.position.clone(),
      explode: new THREE.Vector3(...explode),
      order,
    };
    parts.push(p);
    return p;
  }
  const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
  const roundedBox = (w: number, h: number, d: number) => new RoundedBoxGeometry(w, h, d, 3, 0.008);

  const legGeo = new THREE.CylinderGeometry(0.024, 0.014, LEG, 20).translate(0, -LEG / 2, 0);
  const legLines = new THREE.CylinderGeometry(0.024, 0.014, LEG, 8).translate(0, -LEG / 2, 0);
  const legs: Part[] = [];
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      legs.push(
        part({
          geo: legGeo,
          lineGeo: legLines,
          pos: [sx * (W / 2 - 0.12), Y0, sz * (D / 2 - 0.08)],
          rot: [-sz * 0.09, 0, sx * 0.09],
          explode: [sx * 0.4, 0.2, sz * 0.28],
          order: 0,
          grain: "y",
        }),
      );
    }
  }
  part({ geo: roundedBox(W, T, D), lineGeo: box(W, T, D), pos: [0, Y0 + T / 2, 0], explode: [0, 0.45, 0], order: 1, grain: "x" });
  const sides = [-1, 1].map((sx) =>
    part({ geo: roundedBox(T, H, D), lineGeo: box(T, H, D), pos: [sx * (W / 2 - T / 2), Y0 + H / 2, 0], explode: [sx * 0.75, 0.5, 0], order: 2, grain: "y" }),
  );
  part({ geo: box(W - 2 * T, H - T, 0.012), pos: [0, Y0 + T + (H - T) / 2, -D / 2 + 0.006], explode: [0, 0.5, -0.8], order: 3, grain: "x" });
  for (const sx of [-1, 1]) {
    part({ geo: box(T * 0.8, H - T, D - 0.04), pos: [sx * (BAY / 2), Y0 + T + (H - T) / 2, -0.01], explode: [0, 0.95, -0.1], order: 4, grain: "y" });
  }
  const top = part({
    geo: new RoundedBoxGeometry(W + 0.05, 0.034, D + 0.035, 4, 0.012),
    lineGeo: box(W + 0.05, 0.034, D + 0.035),
    pos: [0, Y0 + H + 0.017, 0],
    explode: [0, 1.35, 0],
    order: 5,
    grain: "x",
  });
  const doorGeo = flutedDoorGeometry(BAY - 0.008, DOOR_H);
  const doorLines = box(BAY - 0.008, DOOR_H, 0.029).translate(0, 0, 0.0145);
  const doors = [-1, 0, 1].map((i) =>
    part({ geo: doorGeo, lineGeo: doorLines, pos: [i * BAY, Y0 + T + 0.006 + DOOR_H / 2, D / 2 - 0.004], explode: [i * 0.32, 0.45, 0.5], order: LAST_ORDER, grain: "y" }),
  );

  // Brass pulls (step 5) and styling props
  const brass = new THREE.MeshPhysicalMaterial({ color: "#d8a85c", metalness: 1, roughness: 0.22, clearcoat: 0.3, envMapIntensity: 1.4 });
  const pulls = [-1, 0, 1].map((i) => {
    const group = new THREE.Group();
    const bar = new THREE.Mesh(new THREE.CapsuleGeometry(0.007, 0.15, 6, 12), brass);
    bar.castShadow = true;
    group.add(bar);
    for (const y of [-0.06, 0.06]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.03, 10), brass);
      post.rotation.x = Math.PI / 2;
      post.position.set(0, y, -0.014);
      group.add(post);
    }
    const x = i * BAY + (i < 1 ? BAY / 2 - 0.05 : -BAY / 2 + 0.05);
    group.visible = false;
    scene.add(group);
    return { group, home: new THREE.Vector3(x, Y0 + T + DOOR_H * 0.55, D / 2 + 0.048) };
  });
  const topY = Y0 + H + 0.034;
  const props = PROPS.map(([id, x, placement]) => {
    const holder = new THREE.Group();
    holder.position.set(x, topY, -0.04);
    holder.scale.setScalar(0.0001);
    scene.add(holder);
    loadModel(id)
      .then((model) => holder.add(seat(model, placement)))
      .catch((error: unknown) => console.warn("Build prop failed to load", error));
    return holder;
  });

  // ---- labels that follow parts in the exploded view ----
  const calloutSpecs: Array<[Part, THREE.Vector3, string, string]> = [
    [top, new THREE.Vector3(0.62, 0.02, 0.1), "Solid sheesham top", "28 mm, planed by hand"],
    [doors[2], new THREE.Vector3(0.05, 0.18, 0.04), "Fluted doors", "14 flutes, cut one by one"],
    [sides[0], new THREE.Vector3(0, 0.2, 0.2), "Dovetailed carcass", "No visible screws"],
    [legs[1], new THREE.Vector3(0, -0.2, 0), "Splayed legs", "Turned and tapered"],
  ];
  const callouts = calloutSpecs.map(([target, offset, title, detail]) => {
    const el = document.createElement("div");
    el.className = "callout";
    const label = document.createElement("span");
    const small = document.createElement("small");
    small.textContent = detail;
    label.append(title, small);
    el.append(document.createElement("i"), document.createElement("b"), label);
    labels.append(el);
    return { part: target, offset, el };
  });

  // Camera path through five key views, eased by scroll
  const target = new THREE.Vector3(0, 0.62, 0);
  const path = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(3.0, 2.9, 4.0),
      new THREE.Vector3(4.4, 2.9, 5.6),
      new THREE.Vector3(-3.7, 2.2, 5.0),
      new THREE.Vector3(-1.2, 1.05, 3.1),
      new THREE.Vector3(2.7, 1.45, 4.1),
    ],
    false,
    "centripetal",
  );

  let p = 0;
  const tmp = new THREE.Vector3();
  stage.run((t, dt) => {
    const rect = track.getBoundingClientRect();
    const run = rect.height - window.innerHeight;
    const scrolled = run > 0 ? clamp01(-rect.top / run) : 0;
    p += (scrolled - p) * damp(dt, 6);
    const b = clamp01(p / BUILT); // build progress
    const hold = smooth(BUILT, 1, p); // finished: time to look at it

    const draw = smooth(0.02, 0.16, b);
    const solid = smooth(0.2, 0.34, b);
    const lineAlpha = 1 - smooth(0.3, 0.42, b);
    const spread = smooth(0.18, 0.33, b);
    const sweep = smooth(0.62, 0.8, b);
    const detail = smooth(0.8, 0.9, b);

    for (const pt of parts) {
      const a0 = 0.42 + (pt.order / LAST_ORDER) * 0.13;
      const amount = spread * (1 - smooth(a0, a0 + 0.06, b));
      pt.group.position.copy(pt.home).addScaledVector(pt.explode, amount);
      pt.lineMaterial.dashSize = draw * pt.outline;
      pt.lineMaterial.opacity = lineAlpha;
      pt.lines.visible = lineAlpha > 0.01 && draw > 0;
      const { wood } = pt.material;
      wood.uReveal.value = solid;
      wood.uSweep.value = THREE.MathUtils.lerp(-2.6, 1.7, sweep);
      wood.uSheen.value = Math.sin(Math.PI * sweep);
      pt.mesh.visible = solid > 0.001;
      pt.mesh.castShadow = solid > 0.6;
    }
    gridMaterial.opacity = 0.55 * (1 - smooth(0.35, 0.55, b));

    pulls.forEach(({ group, home }, i) => {
      const k = smooth(0.8 + i * 0.025, 0.86 + i * 0.025, b);
      group.visible = k > 0;
      group.position.copy(home);
      group.position.y += (1 - easeOutBack(k)) * 0.5;
    });
    props.forEach((holder, i) => holder.scale.setScalar(Math.max(0.0001, easeOutBack(smooth(0.86 + i * 0.02, 0.92 + i * 0.02, b)))));
    key.intensity = 2.0 + detail * 0.8;
    rim.intensity = 30 * detail;

    // Camera: aim higher while the parts float apart; once built, swing round to the front and ease in.
    // Narrow screens stay further back and swing less, so the whole piece fits.
    target.y = 0.62 + 0.55 * spread * (1 - smooth(0.42, 0.62, b));
    const portrait = stage.size.aspect < 0.9;
    const k = portrait ? 1.75 : 1;
    const swing = portrait ? 0.1 : 0.32;
    const dolly = portrait ? -0.04 : 0.08;
    path.getPoint(b, tmp);
    tmp.sub(target).applyAxisAngle(UP, -swing * hold).multiplyScalar(k * (1 - dolly * hold)).add(target);
    tmp.x += Math.sin(t * 0.4) * 0.04;
    camera.position.copy(tmp);
    camera.lookAt(target);

    // Labels show while the parts are apart
    const show = smooth(0.27, 0.32, b) * (1 - smooth(0.44, 0.49, b));
    for (const callout of callouts) {
      callout.el.style.opacity = show.toFixed(3);
      if (show <= 0) continue;
      tmp.copy(callout.part.group.position).add(callout.offset).project(camera);
      const x = ((tmp.x + 1) / 2) * stage.size.w;
      callout.el.classList.toggle("flip", x > stage.size.w * 0.62);
      callout.el.style.transform = `translate(${x}px, ${((1 - tmp.y) / 2) * stage.size.h}px)`;
    }

    onProgress(b, p);
  });

  return {
    dispose() {
      for (const callout of callouts) callout.el.remove();
      stage.dispose();
    },
  };
}
