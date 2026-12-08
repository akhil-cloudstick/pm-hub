import { useState } from 'react';
import { Panel } from '../../components/Panel';
import { ItemRow } from '../../components/ItemRow';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { Select } from '../../components/Select';
import { DailyUpdateForm } from '../../components/DailyUpdateForm';
import { useToast } from '../../components/Toast';
import { ASSIGNED_WORK, UNASSIGNED_WORK, type WorkItem } from '../../data/myWork';
import './MyWork.css';

export function MyWork() {
  const { show } = useToast();
  const [assigned, setAssigned] = useState<WorkItem[]>(ASSIGNED_WORK);
  const [unassigned, setUnassigned] = useState<WorkItem[]>(UNASSIGNED_WORK);
  const [showUpdateForm, setShowUpdateForm] = useState(false);

  function claim(item: WorkItem) {
    // Simulated server race: the second claim this session always conflicts,
    // mirroring Flow B's "taken by Asha" conflict message in plain UI.
    if (item.id === 'u3') {
      show('Already claimed by Meera Nair — try another item');
      return;
    }
    setUnassigned((prev) => prev.filter((w) => w.id !== item.id));
    setAssigned((prev) => [...prev, { ...item, status: 'in-progress' }]);
    show(`Claimed "${item.title}"`);
  }

  function start(item: WorkItem) {
    setAssigned((prev) => prev.map((w) => (w.id === item.id ? { ...w, status: 'in-progress' } : w)));
    show('Started');
  }

  function statusBadge(item: WorkItem) {
    if (item.status === 'in-progress') return <Badge tone="good">In progress</Badge>;
    if (item.status === 'pending') return <Badge tone="warn">Pending</Badge>;
    return (
      <Button variant="small-good" onClick={() => start(item)}>
        Start
      </Button>
    );
  }

  return (
    <>
      <div className="th-page-head">
        <div>
          <h2>My Work</h2>
          <p>Signed in as Ravi Kumar · Developer</p>
        </div>
        <div className="th-toolbar">
          <Select defaultValue="all">
            <option value="all">All my projects</option>
            <option value="erp">CloudHouse ERP</option>
            <option value="portal">Client Portal</option>
          </Select>
          <Button variant="ghost" onClick={() => setShowUpdateForm((v) => !v)}>
            Log end-of-day update
          </Button>
        </div>
      </div>

      {showUpdateForm && (
        <Panel title="End-of-day update">
          <DailyUpdateForm onClose={() => setShowUpdateForm(false)} />
        </Panel>
      )}

      <Panel title="Assigned to me" action={<Badge tone="muted">{assigned.length} items</Badge>}>
        <div className="th-row-list">
          {assigned.map((item) => (
            <div key={item.id} className="th-my-item">
              <ItemRow avatarLabel="●" title={item.title} subtitle={item.subtitle} trailing={statusBadge(item)} />
              {item.handoffWarning && (
                <div className="th-handoff-warning">⚠ {item.handoffWarning}</div>
              )}
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="Unassigned — up for grabs" action={<Badge tone="muted">{unassigned.length} items</Badge>}>
        <div className="th-row-list">
          {unassigned.map((item) => (
            <ItemRow
              key={item.id}
              avatarLabel="○"
              title={item.title}
              subtitle={item.subtitle}
              trailing={
                <Button variant="small-good" onClick={() => claim(item)}>
                  Claim
                </Button>
              }
            />
          ))}
        </div>
      </Panel>
    </>
  );
}
