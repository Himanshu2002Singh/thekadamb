let supported: boolean | undefined;

/** Whether the browser can create a WebGL 2 context. Checked once. */
export function supportsWebGL() {
  if (supported === undefined) {
    try {
      supported = !!document.createElement("canvas").getContext("webgl2");
    } catch {
      supported = false;
    }
  }
  return supported;
}
