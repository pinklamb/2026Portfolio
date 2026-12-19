'use client';

import { useCallback, useState } from 'react';
import { CIRCLES, TIMELINE } from '@/lib/data';
import { Circles } from './Circles';
import { Hero } from './Hero';
import { RainbowLine } from './RainbowLine';
import styles from './Hero.module.css';

/**
 * The landing: line, circles, then the text on top. Holds hintHidden: the first press on a circle
 * fades the "drag the circles" hint away.
 */
export function HeroScene() {
  const [hintHidden, setHintHidden] = useState(false);
  const hideHint = useCallback(() => setHintHidden(true), []);

  return (
    <section id="top" aria-label="Introduction" className={styles.hero}>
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
