// Mouse and touch handling for the circles canvas: press to pick a circle up, drag and throw it, tap to open its card.
import type { Look } from './drawCircle';
import type { Ball } from './physics';

const CLICK_PX = 5; // a mouse press that moves less than this is a click
const TAP_PX = 16; // fingers wobble more, so a touch gets more room
const TAP_MS = 350; // and any quick touch counts as a tap

type Drag = {
  ball: Ball;
  look: Look;
  dx: number;
  dy: number;
  startX: number;
  startY: number;
  moved: number;
  lastX: number;
  lastY: number;
  touch: boolean;
  at: number;
};

/** The circle under a point, topmost (last drawn) first. */
function hit(balls: Ball[], x: number, y: number) {
  for (let i = balls.length - 1; i >= 0; i--) {
    if (Math.hypot(balls[i].x - x, balls[i].y - y) <= balls[i].r) return i;
  }
  return -1;
}

/** Scrolls to the circle's timeline card. */
function open(look: Look) {
  (document.getElementById(look.card) ?? document.getElementById('timeline'))?.scrollIntoView();
}

function isTap(d: Drag) {
  if (!d.touch) return d.moved < CLICK_PX;
  return d.moved < TAP_PX || (d.moved < TAP_PX * 3 && performance.now() - d.at < TAP_MS);
}

/** Moves the held circle with the pointer and keeps its speed for the throw. */
function follow(drag: Drag, x: number, y: number) {
  const { ball } = drag;
  ball.x = x + drag.dx;
  ball.y = y + drag.dy;
  ball.vx = ball.vx * 0.5 + (x - drag.lastX) * 0.5;
  ball.vy = ball.vy * 0.5 + (y - drag.lastY) * 0.5;
  drag.lastX = x;
  drag.lastY = y;
  drag.moved = Math.max(drag.moved, Math.hypot(x - drag.startX, y - drag.startY));
}

/**
 * Wires up the canvas. `balls` and `looks` are kept in step: a pressed circle moves to the end of both, so it's drawn
 * on top. `onPress` runs on every press of a circle (the hero uses it to hide the hint). Returns a cleanup function.
 */
export function attachDrag(canvas: HTMLCanvasElement, balls: Ball[], looks: Look[], onPress: () => void) {
  let drag: Drag | null = null;
  const point = (e: { clientX: number; clientY: number }) => {
    const box = canvas.getBoundingClientRect();
    return { x: e.clientX - box.left, y: e.clientY - box.top };
  };

  const down = (e: PointerEvent) => {
    const p = point(e);
    const i = hit(balls, p.x, p.y);
    if (i < 0) return;
    const ball = balls[i];
    ball.held = true;
    ball.vx = ball.vy = 0;
    balls.push(balls.splice(i, 1)[0]);
    looks.push(looks.splice(i, 1)[0]);
    drag = {
      ball,
      look: looks[looks.length - 1],
      dx: ball.x - p.x,
      dy: ball.y - p.y,
      startX: p.x,
      startY: p.y,
      moved: 0,
      lastX: p.x,
      lastY: p.y,
      touch: e.pointerType !== 'mouse',
      at: performance.now(),
    };
    canvas.setPointerCapture(e.pointerId);
    canvas.dataset.dragging = '';
    onPress();
  };

  const move = (e: PointerEvent) => {
    const p = point(e);
    if (drag) return follow(drag, p.x, p.y);
    if (hit(balls, p.x, p.y) >= 0) canvas.dataset.over = '';
    else delete canvas.dataset.over;
  };

  const up = (e: PointerEvent) => {
    if (!drag) return;
    drag.ball.held = false;
    if (e.type === 'pointerup' && isTap(drag)) {
      drag.ball.vx = drag.ball.vy = 0; // a tap shouldn't fling it
      open(drag.look);
    }
    drag = null;
    delete canvas.dataset.dragging;
  };

  // Phones: a touch on a circle drags it; a touch anywhere else still scrolls the page.
  const touch = (e: TouchEvent) => {
    const p = point(e.touches[0]);
    if (hit(balls, p.x, p.y) >= 0) e.preventDefault();
  };

  canvas.addEventListener('pointerdown', down);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('touchstart', touch, { passive: false });
  return () => {
    canvas.removeEventListener('pointerdown', down);
    canvas.removeEventListener('pointermove', move);
    canvas.removeEventListener('pointerup', up);
    canvas.removeEventListener('pointercancel', up);
    canvas.removeEventListener('touchstart', touch);
  };
}
