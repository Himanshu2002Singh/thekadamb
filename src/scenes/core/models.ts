// Real, scanned CC0 models from Poly Haven (polyhaven.com), self-hosted in public/models/<id>/:
// <id>_<res>.gltf, the <id>.bin they share, and textures/. See README.md for sources.
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

const BASE = `${import.meta.env.BASE_URL}models`;
const loader = new GLTFLoader();
const cache = new Map<string, Promise<THREE.Group>>();

/** Loads a model once and hands out clones, which share its geometry, materials and textures. */
export function loadModel(id: string, resolution: "1k" | "2k" = "1k") {
  const key = `${id}@${resolution}`;
  let model = cache.get(key);
  if (!model) {
    model = loader.loadAsync(`${BASE}/${id}/${id}_${resolution}.gltf`).then(
      (gltf) => {
        gltf.scene.traverse((o) => {
          if (o instanceof THREE.Mesh) o.castShadow = o.receiveShadow = true;
        });
        return gltf.scene;
      },
      (error: unknown) => {
        cache.delete(key); // let the next visit try again
        throw error;
      },
    );
    cache.set(key, model);
  }
  return model.then((scene) => scene.clone());
}

export interface Placement {
  x?: number;
  y?: number;
  z?: number;
  rot?: number;
  /** Scale the model to this height, in metres */
  height?: number;
}

/** Stands a model with its base at (x, y, z), centred, turned by `rot` and optionally scaled to `height`. */
export function seat<T extends THREE.Object3D>(obj: T, { x = 0, y = 0, z = 0, rot = 0, height }: Placement = {}) {
  obj.rotation.y = rot;
  obj.position.set(0, 0, 0);
  obj.scale.setScalar(1);
  obj.updateMatrixWorld(true);
  let box = new THREE.Box3().setFromObject(obj);
  if (height) {
    obj.scale.setScalar(height / (box.max.y - box.min.y));
    obj.updateMatrixWorld(true);
    box = new THREE.Box3().setFromObject(obj);
  }
  obj.position.set(x - (box.min.x + box.max.x) / 2, y - box.min.y, z - (box.min.z + box.max.z) / 2);
  obj.updateMatrixWorld(true);
  return obj;
}
