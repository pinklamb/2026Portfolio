// The circles' physics: gravity, walls, pushing apart, and sitting on the rainbow line (values from the build guide).
import { lineAt } from './line';

export type Ball = { x: number; y: number; vx: number; vy: number; r: number; held: boolean };

const GRAVITY = 0.45;
const WALL_BOUNCE = 0.5;
const LINE_BOUNCE = 0.3;
const ROLL = 0.45;
const FRICTION = 0.985;

/** Circles shrink on narrow screens so they fit on phones. */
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

/** The line is a floor: a circle below it is lifted onto it, bounces a little and rolls down its slope. */
function onLine(b: Ball, w: number, t: number) {
  const line = lineAt(w, b.x, t);
  if (b.y + b.r <= line.y) return;
  b.y = line.y - b.r;
  if (b.vy > 0) b.vy = -b.vy * LINE_BOUNCE;
  b.vx += ROLL * line.slope;
  b.vx *= FRICTION;
}

/** One frame for every circle in a canvas `w` × `h`, with the line at time `t`. */
export function step(balls: Ball[], w: number, h: number, t: number) {
  for (const b of balls) {
    if (b.held) continue;
    b.vy += GRAVITY;
    b.x += b.vx;
    b.y += b.vy;
    walls(b, w, h);
  }
  for (let i = 0; i < balls.length; i++) {
    for (let j = i + 1; j < balls.length; j++) separate(balls[i], balls[j]);
  }
  for (const b of balls) if (!b.held) onLine(b, w, t);
}
