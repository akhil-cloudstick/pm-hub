import './ProgressBar.css';

export function ProgressBar({ percent }: { percent: number }) {
  return (
    <div className="th-progress">
      <i style={{ width: `${Math.max(0, Math.min(100, percent))}%` }} />
    </div>
  );
}
