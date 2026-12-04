/** The 0-based screen a link's hash asks for ("#3" is screen index 2); anything else is the first screen. */
export function screenFromHash(hash: string, count: number): number {
  const match = /^#(\d+)$/.exec(hash.trim());
  if (!match) return 0;
  const n = Number(match[1]);
  return n >= 1 && n <= count ? n - 1 : 0;
}

/** Record the current screen in the address bar without adding a history entry. */
export function writeHash(index: number): void {
  if (typeof window === "undefined") return;
  const url = `${window.location.pathname}${window.location.search}#${index + 1}`;
  window.history.replaceState(window.history.state, "", url);
}
