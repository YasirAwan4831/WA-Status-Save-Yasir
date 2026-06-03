import { APP_CONFIG } from '@shared/constants/config';
type ToastType = 'success' | 'error' | 'info' | 'loading';

export function showToast(type: ToastType, message: string, duration?: number): void {
  document.querySelector('[data-wa-toast]')?.remove();
  const t = document.createElement('div');
  t.setAttribute('data-wa-toast', type);
  t.className = `wa-toast wa-toast--${type}`;
  const icons: Record<ToastType,string> = { success:'✓', error:'✕', info:'ℹ', loading:'↻' };
  t.innerHTML = `<span class="wa-toast__icon${type==='loading'?' wa-spin':''}">${icons[type]}</span><span class="wa-toast__msg">${message}</span><button class="wa-toast__close">✕</button>`;
  t.querySelector('.wa-toast__close')?.addEventListener('click', () => dismiss(t));
  document.body.appendChild(t);
  requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('wa-toast--show')));
  if (type !== 'loading') setTimeout(() => dismiss(t), duration ?? APP_CONFIG.TOAST_DURATION_MS);
}

function dismiss(t: HTMLElement): void {
  t.classList.remove('wa-toast--show');
  setTimeout(() => t.remove(), 300);
}
