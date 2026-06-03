// providers.tsx — wrap app with any global providers
import type { ReactNode } from 'react';

interface Props { children: ReactNode; }

export function Providers({ children }: Props): React.ReactElement {
  return <>{children}</>;
}
