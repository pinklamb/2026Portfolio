import { CONTACT } from '@/lib/data';
import { Arrow } from './Arrow';
import styles from './Contact.module.css';

/** The red contact section: email, GitHub, resume, place, copyright. */
export function Contact() {
  return (
    <section id="contact" aria-label="Contact" className={styles.contact}>
      <a className={styles.big} href={`mailto:${CONTACT.email}`}>
        Contact <Arrow /><span className="visually-hidden">: email {CONTACT.email}</span>
      </a>
      <ul className={styles.links}>
        <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
        <li><a href={CONTACT.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
        <li><a href={CONTACT.resume}>Resume (PDF)</a></li>
        <li>{CONTACT.place}</li>
      </ul>
      <p className={styles.copy}>© 2026 {CONTACT.name}</p>
    </section>
  );
}
