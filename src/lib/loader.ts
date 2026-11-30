// The splash screen in index.html stays up until the first page is ready, and never longer than MAX_WAIT_MS.
const MAX_WAIT_MS = 6000;

/** Fades the splash screen out. Safe to call more than once. */
export function hideLoader() {
  document.body.classList.add("loaded");
}

/**
 * On the home page the 3D hero hides the splash screen once its first frame is drawn.
 * Every other page only waits for the web fonts, not for every product photo.
 */
export function startLoader(isHomePage: boolean) {
  if (!isHomePage) void document.fonts.ready.then(hideLoader);
  window.setTimeout(hideLoader, MAX_WAIT_MS);
}
