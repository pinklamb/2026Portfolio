/** Runs `start` once the page has finished loading, so the animations don't compete with first paint.
 * Returns a function that cancels it if the component goes away first. */
export function afterLoad(start: () => void): () => void {
  if (document.readyState === 'complete') {
    start();
    return () => {};
  }
  window.addEventListener('load', start, { once: true });
  return () => window.removeEventListener('load', start);
}
