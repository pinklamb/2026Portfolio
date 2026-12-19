'use client';

import { useEffect } from 'react';

/**
 * Cards stick near the top as the next one slides over them. A card taller than the screen
 * would be covered before its bottom is read, so it sticks with its bottom edge on screen instead.
 */
export function StickyFit({ selector }: { selector: string }) {
  useEffect(() => {
    const cards = Array.from(document.querySelectorAll<HTMLElement>(selector));
    const fit = () => {
      cards.forEach((card) => {
        card.style.removeProperty('--fit');
        const stick = parseFloat(getComputedStyle(card).top) || 0; // the CSS --stick, in px
        const room = window.innerHeight - stick - 16;
        if (card.offsetHeight > room) card.style.setProperty('--fit', `${window.innerHeight - card.offsetHeight - 16}px`);
      });
    };
    fit();
    const watch = new ResizeObserver(fit);
    cards.forEach((c) => watch.observe(c));
    window.addEventListener('resize', fit);
    return () => {
      watch.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, [selector]);
  return null;
}
