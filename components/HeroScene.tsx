'use client';

import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { CIRCLES, TIMELINE } from '@/lib/data';
import { fitLine } from '@/lib/line';
import { screenScale } from '@/lib/physics';
import { Circles } from './Circles';
import { Hero } from './Hero';
import { RainbowLine } from './RainbowLine';
import styles from './Hero.module.css';

const BIGGEST = Math.max(...CIRCLES.map((c) => c.baseRadius));

/** Fits the line under the hero text and inside the window (see fitLine). */
function fitToLayout(hero: HTMLElement) {
  const box = hero.getBoundingClientRect();
  const text = hero.querySelector(`.${styles.text}`)!.getBoundingClientRect();
  const visible = Math.min(hero.offsetHeight, window.innerHeight - (box.top + window.scrollY));
  const w = hero.clientWidth;
  fitLine(w, visible, text.bottom - box.top, BIGGEST * 0.8 * screenScale(w));
}

/**
 * The landing: line, circles, then the text on top. Holds hintHidden: the first press on a circle
 * fades the "drag the circles" hint away.
 */
export function HeroScene() {
  const [hintHidden, setHintHidden] = useState(false);
  const hideHint = useCallback(() => setHintHidden(true), []);
  const ref = useRef<HTMLElement>(null);

  // A layout effect, so the line is fitted before the circles and line start (their effects run after this).
  useLayoutEffect(() => {
    const hero = ref.current!;
    const fit = () => fitToLayout(hero);
    fit();
    document.fonts?.ready.then(fit); // the name's size changes once Inter loads
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  return (
    <section ref={ref} id="top" aria-label="Introduction" className={styles.hero}>
      <ul className={styles.jump} aria-label="Jump to a card">
        {CIRCLES.map((c) => (
          <li key={c.card}>
            <a href={`#${c.card}`}>Jump to {TIMELINE.find((t) => t.id === c.card)?.title}</a>
          </li>
        ))}
      </ul>
      <RainbowLine />
      <Circles onPress={hideHint} />
      <Hero hintHidden={hintHidden} />
    </section>
  );
}
