import type { SelectHTMLAttributes } from 'react';
import './Select.css';

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="th-sel">
      <select {...props} />
    </div>
  );
}
