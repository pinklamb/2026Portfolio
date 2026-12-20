import { CONTACT } from '@/lib/data';
import { Arrow } from './Arrow';
import { EmailLink } from './EmailLink';
import styles from './Contact.module.css';

/** The red contact section: email, LinkedIn, GitHub, resume, place, copyright. */
export function Contact() {
  return (
    <section id="contact" aria-label="Contact" className={styles.contact}>
      <EmailLink email={CONTACT.email} className={styles.big}>
        Contact <Arrow /><span className="visually-hidden">: email {CONTACT.email}</span>
      </EmailLink>
      <ul className={styles.links}>
        <li><EmailLink email={CONTACT.email}>{CONTACT.email}</EmailLink></li>
        <li><a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
        <li><a href={CONTACT.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
        <li><a href={CONTACT.resume}>Resume (PDF)</a></li>
        <li>{CONTACT.place}</li>
      </ul>
      <p className={styles.copy}>© 2026 {CONTACT.name}</p>
    </section>
  );
}
