import Image from 'next/image';
import { TIMELINE, type TimelineItem } from '@/lib/data';
import { Arrow } from './Arrow';
import { StickyFit } from './StickyFit';
import styles from './Timeline.module.css';

function Card({ item, index }: { item: TimelineItem; index: number }) {
  return (
    <article
      id={item.id}
      className={styles.card}
      style={{ background: item.background, color: item.text, '--i': index } as React.CSSProperties}
      data-card
      aria-labelledby={`${item.id}-title`}
    >
      <div className={styles.left}>
        <p className={styles.kind}>{item.kind}</p>
        <h3 id={`${item.id}-title`} className={styles.title}>{item.title}</h3>
        {item.shot && (
          <div className={styles.shot}>
            <Image
              src={item.shot.src}
              alt={item.shot.alt}
              fill
              sizes="(max-width: 860px) 100vw, 480px"
              style={item.shot.focus ? { objectPosition: item.shot.focus } : undefined}
            />
          </div>
        )}
        <p className={styles.dates}>{item.dates}</p>
      </div>
      <div className={styles.right}>
        <p className={styles.summary}>{item.summary}</p>
        {item.bullets.length > 0 && (
          <ul className={styles.bullets}>
            {item.bullets.map((b) => <li key={b}><Arrow />{b}</li>)}
          </ul>
        )}
        {item.links && (
          <p className={styles.links}>
            {item.links.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a>
            ))}
          </p>
        )}
      </div>
    </article>
  );
}

/** "2022 to now": the cards stack over each other as you scroll (position: sticky, no JavaScript). */
export function Timeline() {
  return (
    <section id="timeline" aria-labelledby="timeline-title" className={styles.timeline}>
      <p className={styles.label}>Timeline</p>
      <h2 id="timeline-title" className={styles.heading}>2022 <Arrow /><span className="visually-hidden">to</span> now</h2>
      <div className={styles.cards}>
        {TIMELINE.map((item, i) => <Card key={item.id} item={item} index={i} />)}
      </div>
      <StickyFit selector="[data-card]" />
    </section>
  );
}
