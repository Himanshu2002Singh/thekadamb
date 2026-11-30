// Procedural wood: a physical material whose grain is computed in the shader,
// so any geometry gets believable wood without UV unwrapping.
// Animatable controls, in material.wood:
//   uReveal  0..1  dissolves the part in with a glowing edge
//   uSweep   world x of the "oil finish" front (raw timber left of it turns finished)
//   uSheen   brightness of the wet line at that front
import * as THREE from "three";

type Finish = "natural" | "honey" | "walnut" | "ebony";
export type GrainAxis = "x" | "y" | "z";

const FINISHES: Record<Finish, { light: string; dark: string }> = {
  natural: { light: "#d9b27c", dark: "#a8783f" },
  honey: { light: "#c98a45", dark: "#7c441b" },
  walnut: { light: "#86542f", dark: "#3a2112" },
  ebony: { light: "#4c382a", dark: "#130b07" },
};
const RAW = { light: "#d7b98d", dark: "#ad8556" };

// Turns object space so the grain always runs along x in the shader
const GRAIN: Record<GrainAxis, THREE.Matrix3> = {
  x: new THREE.Matrix3(),
  y: new THREE.Matrix3().set(0, 1, 0, 1, 0, 0, 0, 0, 1),
  z: new THREE.Matrix3().set(0, 0, 1, 0, 1, 0, 1, 0, 0),
};

const NOISE = /* glsl */ `
float wHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float wNoise(vec3 x) {
  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(wHash(i), wHash(i + vec3(1, 0, 0)), f.x),
                 mix(wHash(i + vec3(0, 1, 0)), wHash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(wHash(i + vec3(0, 0, 1)), wHash(i + vec3(1, 0, 1)), f.x),
                 mix(wHash(i + vec3(0, 1, 1)), wHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float wFbm(vec3 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * wNoise(p); p = p * 2.03 + 1.7; a *= 0.5; } return v; }
float woodPattern(vec3 p) {
  p = uGrain * p * uScale + uSeed;                       // grain runs along x in this space
  float warp = wFbm(vec3(p.x * 0.22, p.y * 1.6, p.z * 1.6));
  float r = length(p.yz + vec2(4.3, 7.1)) * 5.5 + warp * 3.8;
  float rings = smoothstep(0.1, 0.95, abs(fract(r) - 0.5) * 2.0);
  float fibre = wFbm(vec3(p.x * 0.9, p.y * 38.0, p.z * 38.0));
  return clamp(rings * 0.72 + (fibre - 0.5) * 0.7 + 0.12, 0.0, 1.0);
}`;

export interface WoodOptions {
  finish?: Finish;
  /** Object axis the grain runs along */
  grain?: GrainAxis;
  /** Start as unfinished timber, with the oil sweep far to the left */
  raw?: boolean;
  scale?: number;
  roughness?: number;
  clearcoat?: number;
}

export interface WoodUniforms {
  uLight: THREE.IUniform<THREE.Color>;
  uDark: THREE.IUniform<THREE.Color>;
  uRawLight: THREE.IUniform<THREE.Color>;
  uRawDark: THREE.IUniform<THREE.Color>;
  uSweep: THREE.IUniform<number>;
  uReveal: THREE.IUniform<number>;
  uSheen: THREE.IUniform<number>;
  uGrain: THREE.IUniform<THREE.Matrix3>;
  uScale: THREE.IUniform<number>;
  uSeed: THREE.IUniform<number>;
}

export class WoodMaterial extends THREE.MeshPhysicalMaterial {
  readonly wood: WoodUniforms;

  constructor({ finish = "walnut", grain = "x", raw = false, scale = 1, roughness = 0.4, clearcoat = 0.45 }: WoodOptions = {}) {
    super({ roughness, clearcoat, clearcoatRoughness: 0.3 });
    const { light, dark } = FINISHES[finish];
    const wood: WoodUniforms = {
      uLight: { value: new THREE.Color(light) },
      uDark: { value: new THREE.Color(dark) },
      uRawLight: { value: new THREE.Color(RAW.light) },
      uRawDark: { value: new THREE.Color(RAW.dark) },
      uSweep: { value: raw ? -100 : 100 },
      uReveal: { value: 1 },
      uSheen: { value: 0 },
      uGrain: { value: GRAIN[grain] },
      uScale: { value: scale },
      uSeed: { value: Math.random() * 40 },
    };
    this.wood = wood;
    this.customProgramCacheKey = () => "kadamb-wood";
    this.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, wood);
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vWoodPos;\nvarying vec3 vWoodWorld;")
        .replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
          vec4 woodP = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            woodP = instanceMatrix * woodP;
          #endif
          vWoodPos = woodP.xyz;
          vWoodWorld = (modelMatrix * woodP).xyz;`,
        );
      shader.fragmentShader = shader.fragmentShader
        .replace(
          "#include <common>",
          `#include <common>
          uniform vec3 uLight; uniform vec3 uDark; uniform vec3 uRawLight; uniform vec3 uRawDark;
          uniform float uSweep; uniform float uReveal; uniform float uSheen;
          uniform mat3 uGrain; uniform float uScale; uniform float uSeed;
          varying vec3 vWoodPos; varying vec3 vWoodWorld;
          ${NOISE}`,
        )
        .replace(
          "#include <color_fragment>",
          `#include <color_fragment>
          float wDis = wNoise(vWoodPos * 14.0 + uSeed);
          if (wDis > uReveal * 1.08) discard;
          float wEdge = uReveal < 0.999 ? smoothstep(0.08, 0.0, uReveal * 1.08 - wDis) : 0.0;
          float wp = woodPattern(vWoodPos);
          float polish = 1.0 - smoothstep(uSweep - 0.08, uSweep + 0.08, vWoodWorld.x);
          diffuseColor.rgb = mix(mix(uRawDark, uRawLight, wp), mix(uDark, uLight, wp), polish);`,
        )
        .replace(
          "#include <roughnessmap_fragment>",
          `#include <roughnessmap_fragment>
          roughnessFactor = mix(0.85, roughnessFactor + (wp - 0.5) * 0.14, polish);`,
        )
        .replace(
          "#include <emissivemap_fragment>",
          `#include <emissivemap_fragment>
          totalEmissiveRadiance += wEdge * vec3(2.6, 1.4, 0.55);
          totalEmissiveRadiance += uSheen * exp(-abs(vWoodWorld.x - uSweep) * 24.0) * vec3(1.1, 0.62, 0.26);`,
        )
        .replace(
          "#include <lights_physical_fragment>",
          `#include <lights_physical_fragment>
          #ifdef USE_CLEARCOAT
            material.clearcoat *= polish;
          #endif`,
        );
    };
  }
}

/** Plank floor texture drawn on a canvas. */
export function plankTexture(renderer: THREE.WebGLRenderer) {
  const S = 1024;
  const rows = 8;
  const rh = S / rows;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = S;
  const g = canvas.getContext("2d")!;
  for (let r = 0; r < rows; r++) {
    let x = -Math.random() * S * 0.5;
    while (x < S) {
      const len = S * (0.45 + Math.random() * 0.5);
      const lightness = 28 + Math.random() * 14;
      g.fillStyle = `hsl(24 ${38 + Math.random() * 12}% ${lightness}%)`;
      g.fillRect(x, r * rh, len, rh);
      for (let i = 0; i < 26; i++) {
        const y0 = r * rh + Math.random() * rh;
        const amp = 1 + Math.random() * 4;
        const phase = Math.random() * 6;
        g.strokeStyle = Math.random() < 0.6 ? "rgba(40,20,8,.35)" : "rgba(230,180,120,.12)";
        g.lineWidth = 0.6 + Math.random() * 1.6;
        g.beginPath();
        for (let xx = x; xx <= x + len; xx += 8) {
          const y = y0 + Math.sin(xx * 0.01 + phase) * amp;
          if (xx === x) g.moveTo(xx, y);
          else g.lineTo(xx, y);
        }
        g.stroke();
      }
      g.fillStyle = "rgba(10,5,2,.85)";
      g.fillRect(x, r * rh, 2, rh);
      x += len;
    }
    g.fillStyle = "rgba(10,5,2,.9)";
    g.fillRect(0, r * rh, S, 2);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return texture;
}
