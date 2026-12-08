import type { ReactNode } from 'react';
import './ItemRow.css';

export function ItemRow({
  avatarLabel,
  title,
  subtitle,
  trailing,
}: {
  avatarLabel: string;
  title: string;
  subtitle: string;
  trailing?: ReactNode;
}) {
  return (
    <div className="th-item-row">
      <div className="th-item-who">{avatarLabel}</div>
      <div className="th-item-meta">
        <b>{title}</b>
        <span>{subtitle}</span>
      </div>
      {trailing}
    </div>
  );
}
