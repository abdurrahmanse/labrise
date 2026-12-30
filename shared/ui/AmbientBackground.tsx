/** The colour field behind every page. It stays in place while the page scrolls, so long pages keep the same depth. */
export function AmbientBackground() {
  return <div className="pointer-events-none fixed inset-0 -z-10 bg-field" aria-hidden="true" />;
}
