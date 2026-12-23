import './EditionNav.css'

// The versions of this portfolio. This site is v2: the left arrow goes back to v1, the right one forward to v3.
const PREVIOUS = 'https://chanellelegrandportfolio.up.railway.app'
const NEXT = 'https://chanellelegrand.dev'
const VERSIONS = ['v1', 'v2', 'v3']
const CURRENT = 'v2'

/** Arrows at the sides of the first screen, linking to the previous and next versions of the site. */
export function EditionArrows() {
  return (
    <>
      <a className="edition-arrow edition-prev" href={PREVIOUS} aria-label="See the previous version of this site (v1)">
        <span className="edition-arrow-icon" aria-hidden="true" />
      </a>
      <a className="edition-arrow edition-next" href={NEXT} aria-label="See the newest version of this site (v3)">
        <span className="edition-arrow-icon" aria-hidden="true" />
      </a>
    </>
  )
}

/** "v1 v2 v3" near the top for a few seconds after the page opens, with this version lit, then gone. */
export function VersionFlash() {
  return (
    <p className="version-flash" aria-hidden="true">
      {VERSIONS.map((v) => (
        <span key={v} className={v === CURRENT ? 'version-current' : undefined}>
          {v}
        </span>
      ))}
    </p>
  )
}
