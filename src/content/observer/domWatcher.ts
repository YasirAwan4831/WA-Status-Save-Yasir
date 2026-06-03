export function watchForElement(selector: string, cb: (el: Element) => void, timeout = 10000): void {
  const existing = document.querySelector(selector);
  if (existing) { cb(existing); return; }
  const obs = new MutationObserver(() => {
    const el = document.querySelector(selector);
    if (el) { obs.disconnect(); cb(el); }
  });
  obs.observe(document.body, { childList: true, subtree: true });
  setTimeout(() => obs.disconnect(), timeout);
}
