import { useEffect, useRef, useState } from 'react';
import './DateRangePicker.css';

const MONTH_DAYS = [
  'Nov 24', 'Nov 25', 'Nov 26', 'Nov 27', 'Nov 28', 'Nov 29', 'Nov 30',
  'Dec 01', 'Dec 02', 'Dec 03', 'Dec 04', 'Dec 05', 'Dec 06', 'Dec 07',
  'Dec 08', 'Dec 09', 'Dec 10', 'Dec 11', 'Dec 12', 'Dec 13', 'Dec 14',
];

export function DateRangePicker({
  defaultLabel = 'Nov 24 – Dec 08',
}: {
  defaultLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const [label, setLabel] = useState(defaultLabel);
  const [rangeStart, setRangeStart] = useState<number | null>(0);
  const [rangeEnd, setRangeEnd] = useState<number | null>(14);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  function pickDay(i: number) {
    if (rangeStart === null || (rangeStart !== null && rangeEnd !== null)) {
      setRangeStart(i);
      setRangeEnd(null);
    } else {
      setRangeEnd(Math.max(i, rangeStart));
      setRangeStart(Math.min(i, rangeStart));
    }
  }

  function apply() {
    if (rangeStart != null && rangeEnd != null) {
      setLabel(`${MONTH_DAYS[rangeStart]} – ${MONTH_DAYS[rangeEnd]}`);
    }
    setOpen(false);
  }

  return (
    <div className="th-dr" ref={ref}>
      <button type="button" className="th-dr-btn" onClick={() => setOpen((v) => !v)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
        <span>{label}</span>
      </button>
      {open && (
        <div className="th-dr-pop">
          <div className="th-dr-calhead">
            <span>Nov – Dec 2026</span>
          </div>
          <div className="th-dr-calgrid">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <div className="th-dr-dow" key={`${d}-${i}`}>
                {d}
              </div>
            ))}
            <div />
            <div />
            <div />
            <div />
            <div />
            {MONTH_DAYS.map((d, i) => {
              const day = d.split(' ')[1];
              const isSel = i === rangeStart || i === rangeEnd;
              const inRange = rangeStart != null && rangeEnd != null && i > rangeStart && i < rangeEnd;
              return (
                <button
                  key={d}
                  type="button"
                  className={isSel ? 'sel-day' : inRange ? 'in-range' : ''}
                  onClick={() => pickDay(i)}
                >
                  {parseInt(day, 10)}
                </button>
              );
            })}
          </div>
          <div className="th-dr-actions">
            <button type="button" className="ghost" onClick={() => setOpen(false)}>
              Cancel
            </button>
            <button type="button" className="primary" onClick={apply}>
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
