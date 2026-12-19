import styles from './Nav.module.css';

const LINKS = [
  { href: '#timeline', label: 'Timeline' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

/** Sticky top bar. mix-blend-mode: difference keeps it readable over black, the cards and the red contact. */
export function Nav() {
  return (
    <nav className={styles.nav} aria-label="Sections">
      <ul className={styles.links}>
        {LINKS.map((l) => (
          <li key={l.href}>
            <a href={l.href}>{l.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
