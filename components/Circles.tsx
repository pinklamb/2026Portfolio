'use client';

import { useEffect, useRef } from 'react';
import { CIRCLES, TIMELINE } from '@/lib/data';
import { drawCircle, type Look } from '@/lib/drawCircle';
import { lineClock } from '@/lib/line';
import { type Ball, screenScale, startBall, step } from '@/lib/physics';
import { afterLoad } from '@/lib/afterLoad';
import styles from './Circles.module.css';

const CLICK_PX = 5; // a mouse press that moves less than this is a click
const TAP_PX = 16; // fingers wobble more, so a touch gets more room
const TAP_MS = 350; // and any quick touch counts as a tap
const SETTLE_STEPS = 900; // frames of physics run at once when motion is reduced
const LOOKS: Look[] = CIRCLES.map((c) => {
  const card = TIMELINE.find((t) => t.id === c.card)!;
  return { ...c, background: card.background, text: card.text };
});

type Drag = { ball: Ball; look: Look; dx: number; dy: number; startX: number; startY: number; moved: number; lastX: number; lastY: number; touch: boolean; at: number };

/** The circle under a point, topmost (last drawn) first. */
function hit(balls: Ball[], x: number, y: number) {
  for (let i = balls.length - 1; i >= 0; i--) {
    if (Math.hypot(balls[i].x - x, balls[i].y - y) <= balls[i].r) return i;
  }
  return -1;
}

/** Scrolls to the circle's timeline card; until the cards exist (Phase 5), to the timeline section. */
function open(look: Look) {
  (document.getElementById(look.card) ?? document.getElementById('timeline'))?.scrollIntoView();
}

/** Draggable, throwable circles sitting on the rainbow line. A click opens that circle's card. */
export function Circles({ onPress }: { onPress: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const pressRef = useRef(onPress);
  useEffect(() => {
    pressRef.current = onPress;
  }, [onPress]);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const family = getComputedStyle(document.body).fontFamily;
    let w = canvas.clientWidth;
    let h = canvas.clientHeight;
    const looks = [...LOOKS]; // reordered as circles come to the front, kept in step with `balls`
    const balls = looks.map((l, i) => startBall(i, l.baseRadius, w));
    let drag: Drag | null = null;
    let frame = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      balls.forEach((b, i) => (b.r = looks[i].baseRadius * 0.8 * screenScale(w)));
    };
    const tick = () => {
      step(balls, w, h, lineClock.t);
      ctx.clearRect(0, 0, w, h);
      balls.forEach((b, i) => drawCircle(ctx, b, looks[i], family));
      frame = visible ? requestAnimationFrame(tick) : 0;
    };

    const point = (e: PointerEvent) => {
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
      balls.push(balls.splice(i, 1)[0]); // bring it to the front
      looks.push(looks.splice(i, 1)[0]);
      drag = { ball, look: looks[looks.length - 1], dx: ball.x - p.x, dy: ball.y - p.y, startX: p.x, startY: p.y, moved: 0, lastX: p.x, lastY: p.y, touch: e.pointerType !== 'mouse', at: performance.now() };
      canvas.setPointerCapture(e.pointerId);
      canvas.dataset.dragging = '';
      pressRef.current();
    };
    const move = (e: PointerEvent) => {
      const p = point(e);
      if (!drag) {
        if (hit(balls, p.x, p.y) >= 0) canvas.dataset.over = '';
        else delete canvas.dataset.over;
        return;
      }
      const { ball } = drag;
      ball.x = p.x + drag.dx;
      ball.y = p.y + drag.dy;
      ball.vx = ball.vx * 0.5 + (p.x - drag.lastX) * 0.5; // keep its speed for the throw
      ball.vy = ball.vy * 0.5 + (p.y - drag.lastY) * 0.5;
      drag.lastX = p.x;
      drag.lastY = p.y;
      drag.moved = Math.max(drag.moved, Math.hypot(p.x - drag.startX, p.y - drag.startY));
    };
    const isTap = (d: Drag) =>
      d.touch ? d.moved < TAP_PX || (d.moved < TAP_PX * 3 && performance.now() - d.at < TAP_MS) : d.moved < CLICK_PX;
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
      const box = canvas.getBoundingClientRect();
      const t = e.touches[0];
      if (hit(balls, t.clientX - box.left, t.clientY - box.top) >= 0) e.preventDefault();
    };
    // Off screen: pause, so it doesn't use battery.
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(tick);
    });

    resize();
    // Reduced motion: settle them on the (still) line right away, so nothing visibly falls or rolls.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (let i = 0; i < SETTLE_STEPS; i++) step(balls, w, h, lineClock.t);
    }
    window.addEventListener('resize', resize);
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('touchstart', touch, { passive: false });
    const cancelStart = afterLoad(() => {
      watch.observe(canvas);
      frame = requestAnimationFrame(tick);
    });
    return () => {
      cancelStart();
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', up);
      canvas.removeEventListener('touchstart', touch);
      watch.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className={styles.circles}
      role="img"
      aria-label="Circles for my experience and projects, sitting on the line. Drag and throw them, or click one to jump to its card in the timeline."
    />
  );
}
