import { CONTACT, HERO } from '@/lib/data';
import styles from './Hero.module.css';

/** The landing text: name, blurb, resume button and the hint. Sits above the line and (Phase 4) the circles. */
export function Hero({ hintHidden }: { hintHidden: boolean }) {
  return (
    <div className={styles.text}>
      <h1 className={styles.name}>
        {HERO.name[0]}
        <br />
        {HERO.name[1]}
      </h1>
      <p className={styles.blurb}>{HERO.blurb}</p>
      <div className={styles.row}>
        <a className={styles.resume} href={CONTACT.resume}>
          Resume (PDF)
        </a>
        <p className={styles.hint} data-hidden={hintHidden || undefined}>
          <span className={styles.asterisk} aria-hidden="true">*</span>
          {HERO.hint}
        </p>
      </div>
    </div>
  );
}
