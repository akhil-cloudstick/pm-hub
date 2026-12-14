import { useState } from 'react';
import { Button } from './Button';
import { Select } from './Select';
import { useToast } from './Toast';
import { useAppData } from '../data/store/AppDataProvider';
import { useRole } from '../theme/RoleProvider';
import './QuickCapture.css';

export function QuickCapture() {
  const { show } = useToast();
  const { user } = useRole();
  const { addTask, addBug } = useAppData();
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<'task' | 'bug'>('task');
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');

  function submit() {
    const t = title.trim();
    if (!t) {
      show('Give it a title first');
      return;
    }
    if (type === 'task') {
      addTask({ level: 1, name: t, assignee: 'Unassigned', status: 'not-started', percent: 0, updated: 'just now' });
      show(`Task added — "${t}"`);
    } else {
      addBug({
        number: '#new',
        title: t,
        subtitle: desc || `Reported by ${user.name}`,
        module: 'billing',
        status: 'open',
        reporter: user.name,
        attachments: [],
      });
      show(`Bug added — "${t}"`);
    }
    setTitle('');
    setDesc('');
    setOpen(false);
  }

  return (
    <>
      <button
        className="th-quick-fab"
        onClick={() => setOpen(true)}
        title="Quickly add a task or bug from anywhere"
        aria-label="Quick add"
      >
        +
      </button>

      {open && (
        <div className="th-quick-overlay" onClick={() => setOpen(false)}>
          <div className="th-quick-modal" onClick={(e) => e.stopPropagation()}>
            <h3>Quick add</h3>
            <p className="th-quick-hint">Add a task or bug without navigating into a project first.</p>
            <Select value={type} onChange={(e) => setType(e.target.value as 'task' | 'bug')}>
              <option value="task">Task</option>
              <option value="bug">Bug</option>
            </Select>
            <input
              autoFocus
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              placeholder="Optional one-line description"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />
            <div className="th-quick-actions">
              <Button variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={submit}>
                Add {type}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
