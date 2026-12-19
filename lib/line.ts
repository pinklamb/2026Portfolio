// The rainbow line's curve, shared by the WebGL shader (RainbowLine) and the circles' physics (Phase 4),
// so the circles sit exactly on the line that's drawn.

/** Where the line's canvas sits inside the hero, in CSS pixels: higher on phones, so the circles rest just
 * under the text. Must match RainbowLine.module.css. */
export const LINE_TOP = 330;
export const LINE_TOP_PHONE = 150;
export const PHONE_MAX = 860;
export const LINE_HEIGHT = 900;
export const lineTop = (w: number) => (w <= PHONE_MAX ? LINE_TOP_PHONE : LINE_TOP);
export const Y_SCALE = 0.3;

/** The line's height (from the top of the hero) and slope at x, for a hero `w` wide, at time `t`. */
export function lineAt(w: number, x: number, t: number) {
  const m = Math.min(w, LINE_HEIGHT) / 2;
  const px = (x - w / 2) / m;
  return { y: lineTop(w) + LINE_HEIGHT / 2 + Y_SCALE * m * Math.sin(px + t), slope: Y_SCALE * Math.cos(px + t) };
}

/** The line's clock. RainbowLine moves it on; the circles read it. A plain object, so no re-renders. */
export const lineClock = { t: 0 };
