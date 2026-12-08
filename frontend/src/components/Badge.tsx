import type { ReactNode } from 'react';
import './Badge.css';

export type BadgeTone = 'good' | 'warn' | 'bad' | 'muted';

export function Badge({ tone = 'muted', children }: { tone?: BadgeTone; children: ReactNode }) {
  return <span className={`th-badge th-badge-${tone}`}>{children}</span>;
}
