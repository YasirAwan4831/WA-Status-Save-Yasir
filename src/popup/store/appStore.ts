import { create } from 'zustand';

export type PopupPage = 'home' | 'downloads' | 'history' | 'settings' | 'about';

interface AppState {
  currentPage: PopupPage;
  toastMsg: string | null;
  toastType: 'success' | 'error' | 'info';
  navigateTo: (page: PopupPage) => void;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
  dismissToast: () => void;
}

export const useAppStore = create<AppState>()((set) => ({
  currentPage: 'home',
  toastMsg: null,
  toastType: 'success',
  navigateTo: (page) => set({ currentPage: page }),
  showToast: (msg, type = 'success') => {
    set({ toastMsg: msg, toastType: type });
    setTimeout(() => set({ toastMsg: null }), 3200);
  },
  dismissToast: () => set({ toastMsg: null }),
}));
