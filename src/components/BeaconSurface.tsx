import type { ReactNode } from 'react';

export type BeaconMode = 'light' | 'dark';

export function BeaconSurface({ mode = 'light', children }: { mode?: BeaconMode; children: ReactNode }) {
  return <div className="beacon-surface" data-beacon-mode={mode}>{children}</div>;
}
