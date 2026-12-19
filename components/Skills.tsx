import { SKILLS, skillSlug } from '@/lib/data';
import styles from './Skills.module.css';

/** "What I work with": a grid of icons, no borders or tiles. */
export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className={styles.skills}>
      <p className={styles.label}>Skills</p>
      <h2 id="skills-title" className={styles.heading}>What I work with</h2>
      <ul className={styles.grid}>
        {SKILLS.map((name) => (
          <li key={name}>
            {/* eslint-disable-next-line @next/next/no-img-element -- tiny static SVGs; next/image adds nothing */}
            <img src={`/icons/skills/${skillSlug(name)}.svg`} alt="" width={40} height={40} loading="lazy" />
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
