export function injectContextMenu(container: HTMLElement, items: { label: string; onClick: () => void }[]): void {
  container.querySelector('[data-wa-menu]')?.remove();
  const menu = document.createElement('div');
  menu.setAttribute('data-wa-menu', 'true');
  menu.className = 'wa-menu';
  items.forEach(({ label, onClick }) => {
    const btn = document.createElement('button');
    btn.className = 'wa-menu__item';
    btn.textContent = label;
    btn.addEventListener('click', (e) => { e.stopPropagation(); onClick(); menu.remove(); });
    menu.appendChild(btn);
  });
  container.appendChild(menu);
  const closeOnOutside = (e: MouseEvent) => { if (!menu.contains(e.target as Node)) { menu.remove(); document.removeEventListener('click', closeOnOutside); } };
  setTimeout(() => document.addEventListener('click', closeOnOutside), 0);
}
