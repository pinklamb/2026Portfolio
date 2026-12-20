// The circles' physics: the rainbow line is water. Circles fall in, sink, get pushed back up and bob about half under,
// drifting along the waves. They also bounce off the edges and push each other apart.
import { lineAt } from './line';

export type Ball = { x: number; y: number; vx: number; vy: number; r: number; held: boolean };

const GRAVITY = 0.35;
const FLOAT = 0.8; // push up when fully under; floats where FLOAT × share under = GRAVITY (a bit under half)
const WATER = 0.94; // the water slows them down
const DRIFT = 0.08; // how much the waves carry them sideways
const WALL_BOUNCE = 0.5;

/** Circle size: smaller on narrow screens, and on short laptop screens (phones keep their width-based size). */
export function screenScale(w: number) {
  const h = typeof window === 'undefined' || w <= 860 ? 900 : window.innerHeight;
  return Math.max(0.45, Math.min(1, w / 1440, h / 950));
}

/** Starting spots: a row across the top, staggered in three heights. */
export function startBall(i: number, baseRadius: number, w: number): Ball {
  const r = baseRadius * 0.8 * screenScale(w);
  return { x: Math.min(110 + i * 190, w - r), y: 80 + (i % 3) * 40, vx: 0, vy: 0, r, held: false };
}

function walls(b: Ball, w: number, h: number) {
  if (b.x < b.r) [b.x, b.vx] = [b.r, Math.abs(b.vx) * WALL_BOUNCE];
  if (b.x > w - b.r) [b.x, b.vx] = [w - b.r, -Math.abs(b.vx) * WALL_BOUNCE];
  if (b.y < b.r) [b.y, b.vy] = [b.r, Math.abs(b.vy) * WALL_BOUNCE];
  if (b.y > h - b.r) [b.y, b.vy] = [h - b.r, -Math.abs(b.vy) * WALL_BOUNCE];
}

/** Two overlapping circles: move each half the overlap apart and take out their speed toward each other. */
function separate(a: Ball, b: Ball) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dist = Math.hypot(dx, dy) || 0.01;
  const overlap = a.r + b.r - dist;
  if (overlap <= 0) return;
  const nx = dx / dist;
  const ny = dy / dist;
  const share = a.held ? 0 : b.held ? 1 : 0.5; // a circle being dragged doesn't get pushed
  a.x -= nx * overlap * share;
  a.y -= ny * overlap * share;
  b.x += nx * overlap * (1 - share);
  b.y += ny * overlap * (1 - share);
  const closing = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
  if (closing < 0) {
    a.vx += nx * closing * 0.5;
    a.vy += ny * closing * 0.5;
    b.vx -= nx * closing * 0.5;
    b.vy -= ny * closing * 0.5;
  }
}

/** Gravity, plus floating: the more of the circle is under the line, the harder it's pushed up, and the water slows it. */
function float(b: Ball, w: number, t: number) {
  const surface = lineAt(w, b.x, t);
  const under = Math.min(1, Math.max(0, (b.y + b.r - surface.y) / (2 * b.r)));
  b.vy += GRAVITY - FLOAT * under;
  if (under > 0) {
    b.vx = (b.vx + surface.slope * DRIFT) * WATER;
    b.vy *= WATER;
  }
}

/** One frame for every circle in a canvas `w` × `h`, with the line at time `t`. */
export function step(balls: Ball[], w: number, h: number, t: number) {
  for (const b of balls) {
    if (b.held) continue;
    float(b, w, t);
    b.x += b.vx;
    b.y += b.vy;
    walls(b, w, h);
  }
  for (let i = 0; i < balls.length; i++) {
    for (let j = i + 1; j < balls.length; j++) separate(balls[i], balls[j]);
  }
}
