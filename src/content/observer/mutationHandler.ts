export function onAddedNodes(root: Element | Document, cb: (node: Element) => void): MutationObserver {
  const obs = new MutationObserver((muts) => {
    for (const m of muts) {
      m.addedNodes.forEach(n => { if (n.nodeType === Node.ELEMENT_NODE) cb(n as Element); });
    }
  });
  obs.observe(root, { childList: true, subtree: true });
  return obs;
}
