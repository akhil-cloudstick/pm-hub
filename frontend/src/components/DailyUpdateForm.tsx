import { useState } from 'react';
import { Button } from './Button';
import { useToast } from './Toast';
import './DailyUpdateForm.css';

export function DailyUpdateForm({ onClose }: { onClose: () => void }) {
  const { show } = useToast();
  const [done, setDone] = useState('');
  const [pending, setPending] = useState('');
  const [next, setNext] = useState('');
  const [link, setLink] = useState('');

  function submit() {
    show('End-of-day update saved');
    onClose();
  }

  return (
    <div className="th-daily-form">
      <label>
        Done today
        <input value={done} onChange={(e) => setDone(e.target.value)} placeholder="One line" />
      </label>
      <label>
        Pending
        <input value={pending} onChange={(e) => setPending(e.target.value)} placeholder="One line" />
      </label>
      <label>
        Next day
        <input value={next} onChange={(e) => setNext(e.target.value)} placeholder="One line" />
      </label>
      <label>
        Link (optional)
        <input value={link} onChange={(e) => setLink(e.target.value)} placeholder="Build or document link" />
      </label>
      <div className="th-daily-actions">
        <Button variant="ghost" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="primary" onClick={submit}>
          Save update
        </Button>
      </div>
    </div>
  );
}
