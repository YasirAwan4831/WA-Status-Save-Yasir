export function showLoader(container: HTMLElement): HTMLElement {
  const loader = document.createElement('div');
  loader.setAttribute('data-wa-loader', 'true');
  loader.className = 'wa-loader';
  loader.innerHTML = `<div class="wa-loader__spin"></div>`;
  container.appendChild(loader);
  return loader;
}
export function removeLoader(container: HTMLElement): void {
  container.querySelector('[data-wa-loader]')?.remove();
}
