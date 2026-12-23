import { EDITIONS } from '@/lib/data';
import styles from './VersionFlash.module.css';

const VERSIONS = [...EDITIONS.map((_, i) => `v${i + 1}`), `v${EDITIONS.length + 1}`]; // the old ones, then this site

/** "v1 v2 v3" at the top for a few seconds after the page opens, with this site's version lit, then gone. */
export function VersionFlash() {
  return (
    <p className={styles.flash} aria-hidden="true">
      {VERSIONS.map((v, i) => (
        <span key={v} className={i === VERSIONS.length - 1 ? styles.current : undefined}>
          {v}
        </span>
      ))}
    </p>
  );
}
