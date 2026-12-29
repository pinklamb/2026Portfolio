import { EDITIONS } from '@/lib/data';
import styles from './Journey.module.css';

/** One slide: a looping GIF of the site and its name, linking to it. The copy used for the loop is hidden from screen readers and Tab. */
function Slide({ index, copy }: { index: number; copy: boolean }) {
  const e = EDITIONS[index];
  return (
    <li className={styles.slide} aria-hidden={copy || undefined}>
      <a href={e.url} target="_blank" rel="noopener noreferrer" tabIndex={copy ? -1 : undefined}>
        <span className={styles.shot}>
          {/* eslint-disable-next-line @next/next/no-img-element -- an animated GIF; next/image would only pass it through */}
          <img src={e.gif.src} alt={copy ? '' : e.gif.alt} width={640} height={317} loading="lazy" />
        </span>
        <span className={styles.name}>
          <b>{e.edition}</b>
          <span className={styles.url}>{e.url.replace('https://', '')}</span>
        </span>
      </a>
    </li>
  );
}

/**
 * "Previous portfolios": the earlier versions of this site drift sideways in a loop, two in view at a time.
 * Hovering (or tabbing into) it stops the drift. The list is drawn twice so the loop has no seam.
 */
export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title" className={styles.journey}>
      <p className={styles.label}>Journey</p>
      <h2 id="journey-title" className={styles.heading}>Previous portfolios</h2>
      <div className={styles.window}>
        <ul className={styles.track}>
          {[false, true].map((copy) => EDITIONS.map((e, i) => <Slide key={`${copy}-${e.url}`} index={i} copy={copy} />))}
        </ul>
      </div>
    </section>
  );
}
