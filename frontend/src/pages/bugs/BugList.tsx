import { useState } from 'react';
import { Panel } from '../../components/Panel';
import { ItemRow } from '../../components/ItemRow';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { Select } from '../../components/Select';
import { DateRangePicker } from '../../components/DateRangePicker';
import { Tabs } from '../../components/Tabs';
import { useToast } from '../../components/Toast';
import { BUGS, type Bug } from '../../data/bugs';
import './BugList.css';

export function BugList() {
  const { show } = useToast();
  const [bugs, setBugs] = useState<Bug[]>(BUGS);
  const [moduleTab, setModuleTab] = useState('all');
  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState('');
  const [bugModule, setBugModule] = useState<Bug['module']>('billing');

  const visible = bugs.filter((b) => moduleTab === 'all' || b.module === moduleTab);

  function verify(bug: Bug) {
    setBugs((prev) => prev.map((b) => (b.id === bug.id ? { ...b, status: 'closed' } : b)));
    show('Bug verified and closed');
  }
  function reopen(bug: Bug) {
    setBugs((prev) => prev.map((b) => (b.id === bug.id ? { ...b, status: 'open' } : b)));
    show('Bug reopened');
  }
  function addBug() {
    const t = title.trim() || 'Untitled bug';
    setBugs((prev) => [
      { id: `new-${Date.now()}`, number: '#new', title: t, subtitle: 'Just added', module: bugModule, status: 'open' },
      ...prev,
    ]);
    setTitle('');
    setShowAdd(false);
    show('Bug added');
  }

  function statusBadge(bug: Bug) {
    if (bug.status === 'fixed')
      return (
        <>
          <Badge tone="warn">Fixed</Badge>
          <Button variant="small-good" onClick={() => verify(bug)}>
            Verify
          </Button>
          <Button variant="small-bad" onClick={() => reopen(bug)}>
            Reopen
          </Button>
        </>
      );
    if (bug.status === 'open') return <Badge tone="bad">Open</Badge>;
    if (bug.status === 'in-progress') return <Badge tone="muted">In progress</Badge>;
    return <Badge tone="good">Closed</Badge>;
  }

  return (
    <>
      <div className="th-page-head">
        <div>
          <h2>Bug List</h2>
          <p>CloudHouse ERP · logged by testers, verified before close</p>
        </div>
        <div className="th-toolbar">
          <Select defaultValue="all">
            <option value="all">Status: all</option>
            <option value="open">Open</option>
            <option value="fixed">Fixed, unverified</option>
            <option value="closed">Closed</option>
          </Select>
          <DateRangePicker />
          <Button variant="primary" onClick={() => setShowAdd((v) => !v)}>
            + Add bug
          </Button>
        </div>
      </div>

      {showAdd && (
        <Panel>
          <div className="th-add-bug">
            <div className="th-add-bug-row">
              <input
                type="text"
                placeholder="Bug title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <Select value={bugModule} onChange={(e) => setBugModule(e.target.value as Bug['module'])}>
                <option value="billing">Module: Billing</option>
                <option value="auth">Module: Auth</option>
                <option value="reports">Module: Reports</option>
              </Select>
            </div>
            <textarea placeholder="Steps to reproduce" />
            <div className="th-add-bug-actions">
              <Button variant="ghost" onClick={() => setShowAdd(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={addBug}>
                Save bug
              </Button>
            </div>
          </div>
        </Panel>
      )}

      <Tabs
        value={moduleTab}
        onChange={setModuleTab}
        options={[
          { value: 'all', label: 'All modules' },
          { value: 'billing', label: 'Billing' },
          { value: 'auth', label: 'Auth' },
          { value: 'reports', label: 'Reports' },
        ]}
      />

      <Panel>
        <div className="th-row-list">
          {visible.map((bug) => (
            <ItemRow
              key={bug.id}
              avatarLabel={bug.number}
              title={bug.title}
              subtitle={bug.subtitle}
              trailing={<div className="th-bug-actions">{statusBadge(bug)}</div>}
            />
          ))}
        </div>
      </Panel>
    </>
  );
}
