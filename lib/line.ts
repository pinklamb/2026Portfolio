// The rainbow line's curve, shared by the WebGL shader (RainbowLine) and the circles' physics,
// so the circles sit exactly on the line that's drawn.

export const LINE_HEIGHT = 900;
const MAX_WAVE = 0.3; // the wave's height, as a share of half the line's width
const MIN_WAVE = 0.1; // flattest it gets, on short screens
const MAX_TOP = 280; // never lower than this, on tall screens

/**
 * Where the line sits (its canvas top, in CSS pixels from the top of the hero) and how tall its wave is.
 * fitLine() sets it from the page's layout; RainbowLine and the physics read it every frame.
 */
export const lineFit = { top: MAX_TOP, wave: MAX_WAVE };

const half = (w: number) => Math.min(w, LINE_HEIGHT) / 2;

/**
 * Fits the line below the hero text and inside the window. Its peak stays far enough under the text
 * (`textBottom`) for the biggest circle (`radius`), floating about half above it, not to cover the text, and its
 * lowest point stays high enough above `bottom` for the half under the water to show. When there isn't room for both, the wave flattens; if that still isn't
 * enough, the text wins and the lowest circles may dip off the bottom.
 */
export function fitLine(w: number, bottom: number, textBottom: number, radius: number) {
  const m = half(w);
  const peak = textBottom + radius * 1.05 + 8; // highest the line may go (circles there are rarely the biggest)
  const low = bottom - radius * 0.8 - 16; // lowest it may go, leaving room for the circles' lower halves
  const amp = Math.min(MAX_WAVE * m, Math.max(MIN_WAVE * m, (low - peak) / 2));
  const top = Math.max(Math.min(MAX_TOP, low - LINE_HEIGHT / 2 - amp), peak - LINE_HEIGHT / 2 + amp);
  lineFit.top = Math.round(top);
  lineFit.wave = amp / m;
}

/** The line's canvas top. */
export const lineTop = () => lineFit.top;

/** The line's height (from the top of the hero) and slope at x, for a hero `w` wide, at time `t`. */
export function lineAt(w: number, x: number, t: number) {
  const m = half(w);
  const px = (x - w / 2) / m;
  return { y: lineFit.top + LINE_HEIGHT / 2 + lineFit.wave * m * Math.sin(px + t), slope: lineFit.wave * Math.cos(px + t) };
}

/** The line's clock. RainbowLine moves it on; the circles read it. A plain object, so no re-renders. */
export const lineClock = { t: 0 };
