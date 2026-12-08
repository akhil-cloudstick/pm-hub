import type { ReactNode } from 'react';
import './StatCard.css';

export function StatCard({
  icon,
  label,
  value,
  delta,
  deltaTone = 'muted',
}: {
  icon: ReactNode;
  label: string;
  value: ReactNode;
  delta?: string;
  deltaTone?: 'good' | 'bad' | 'muted';
}) {
  return (
    <div className="th-stat-card">
      <div className="th-stat-icwrap">{icon}</div>
      <div className="th-stat-lbl">{label}</div>
      <div className="th-stat-val">{value}</div>
      {delta && <div className={`th-stat-delta th-stat-delta-${deltaTone}`}>{delta}</div>}
    </div>
  );
}
