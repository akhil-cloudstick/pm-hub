import { useState } from 'react';
import { Button } from './Button';
import { useToast } from './Toast';
import { useAppData } from '../data/store/AppDataProvider';
import { useRole } from '../theme/RoleProvider';
import './DailyUpdateForm.css';

interface DailyUpdateFormProps {
  onClose: () => void;
  project?: string;
  taskId?: string;
  taskName?: string;
}

export function DailyUpdateForm({ onClose, project = 'CloudHouse ERP', taskId, taskName }: DailyUpdateFormProps) {
  const { show } = useToast();
  const { user } = useRole();
  const { addUpdate } = useAppData();
  const [done, setDone] = useState('');
  const [pending, setPending] = useState('');
  const [next, setNext] = useState('');
  const [link, setLink] = useState('');

  function submit() {
    if (!done.trim() && !pending.trim() && !next.trim()) {
      show('Add at least one line before saving');
      return;
    }
    addUpdate({ person: user.name, project, taskId, taskName, done, pending, next, link: link || undefined });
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
