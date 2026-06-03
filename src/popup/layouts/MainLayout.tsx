import { Navbar } from '@popup/components/Navbar/Navbar';
import { ToastContainer } from '@popup/components/Toast/Toast';

export function MainLayout({ children }: { children: React.ReactNode }): React.ReactElement {
  return (
    <div className="relative flex flex-col" style={{ width: 380, height: 560, background: 'var(--bg-base)', overflow: 'hidden' }}>
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-60 h-28 rounded-full blur-3xl"
        style={{ background: 'var(--wa-green)', opacity: 0.05 }} />
      <main className="flex-1 overflow-hidden">{children}</main>
      <Navbar />
      <ToastContainer />
    </div>
  );
}
