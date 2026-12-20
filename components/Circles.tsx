'use client';

import { useEffect, useRef } from 'react';
import { CIRCLES, TIMELINE } from '@/lib/data';
import { drawCircle, type Look } from '@/lib/drawCircle';
import { lineClock } from '@/lib/line';
import { type Ball, screenScale, startBall, step } from '@/lib/physics';
import { afterLoad } from '@/lib/afterLoad';
import { attachDrag } from '@/lib/dragCircles';
import styles from './Circles.module.css';

const SETTLE_STEPS = 900; // frames of physics run at once when motion is reduced
const LOOKS: Look[] = CIRCLES.map((c) => {
  const card = TIMELINE.find((t) => t.id === c.card)!;
  return { ...c, background: card.background, text: card.text };
});

/** Reduced motion: run the physics ahead, so the circles start already floating on the (still) line and nothing falls. */
function settle(balls: Ball[], w: number, h: number) {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < SETTLE_STEPS; i++) step(balls, w, h, lineClock.t);
}

/** Draggable, throwable circles floating on the rainbow line. A click opens that circle's card. */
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

    // Off screen: pause, so it doesn't use battery.
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(tick);
    });

    resize();
    settle(balls, w, h);
    window.addEventListener('resize', resize);
    const detach = attachDrag(canvas, balls, looks, () => pressRef.current());
    const cancelStart = afterLoad(() => {
      watch.observe(canvas);
      frame = requestAnimationFrame(tick);
    });
    return () => {
      cancelStart();
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      detach();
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
