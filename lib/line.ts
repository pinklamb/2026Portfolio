// The rainbow line's curve, shared by the WebGL shader (RainbowLine) and the circles' physics (Phase 4),
// so the circles sit exactly on the line that's drawn.

export const LINE_TOP_PHONE = 150;
export const PHONE_MAX = 860;
export const LINE_HEIGHT = 900;
export const Y_SCALE = 0.3;
const LOWEST = LINE_HEIGHT / 2 + Y_SCALE * (LINE_HEIGHT / 2); // the line's lowest point, below its canvas top

/**
 * Where the line's canvas sits inside the hero, in CSS pixels. Phones: fixed, just under the text.
 * Desktop: high enough that the line's lowest point (and the circles on it) stays inside the window,
 * between 40px and 280px. RainbowLine sets its canvas to this.
 */
export function lineTop(w: number) {
  if (w <= PHONE_MAX) return LINE_TOP_PHONE;
  const h = typeof window === 'undefined' ? 900 : window.innerHeight;
  return Math.round(Math.min(280, Math.max(40, h - LOWEST - 50)));
}

/** The line's height (from the top of the hero) and slope at x, for a hero `w` wide, at time `t`. */
export function lineAt(w: number, x: number, t: number) {
  const m = Math.min(w, LINE_HEIGHT) / 2;
  const px = (x - w / 2) / m;
  return { y: lineTop(w) + LINE_HEIGHT / 2 + Y_SCALE * m * Math.sin(px + t), slope: Y_SCALE * Math.cos(px + t) };
}

/** The line's clock. RainbowLine moves it on; the circles read it. A plain object, so no re-renders. */
export const lineClock = { t: 0 };
