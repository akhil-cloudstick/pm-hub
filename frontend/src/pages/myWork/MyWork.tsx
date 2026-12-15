import { useState } from 'react';
import { Panel } from '../../components/Panel';
import { ItemRow } from '../../components/ItemRow';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { Select } from '../../components/Select';
import { DailyUpdateForm } from '../../components/DailyUpdateForm';
import { useToast } from '../../components/Toast';
import { useAppData } from '../../data/store/AppDataProvider';
import { useRole } from '../../theme/RoleProvider';
import { MEMBERS } from '../../data/members';
import type { WorkItem } from '../../data/myWork';
import './MyWork.css';

export function MyWork() {
  const { show } = useToast();
  const { user } = useRole();
  const { assigned, unassigned, claimWork, startWork, finishWork, reassignWork } = useAppData();
  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [doneFor, setDoneFor] = useState<WorkItem | null>(null);
  const [summary, setSummary] = useState('');
  const [reassignFor, setReassignFor] = useState<WorkItem | null>(null);

  function claim(item: WorkItem) {
    const result = claimWork(item);
    show(result.message);
  }

  function finish() {
    if (!doneFor) return;
    finishWork(doneFor, summary);
    show('Marked done');
    setDoneFor(null);
    setSummary('');
  }

  function doReassign(toName: string) {
    if (!reassignFor) return;
    reassignWork(reassignFor, toName);
    show(`Reassigned to ${toName}`);
    setReassignFor(null);
  }

  function statusBadge(item: WorkItem) {
    if (item.status === 'pending') return <Badge tone="warn">Pending</Badge>;
    if (item.status === 'in-progress') {
      return (
        <div className="th-mywork-actions">
          <Button variant="small-good" onClick={() => setDoneFor(item)}>
            Done
          </Button>
          <Button variant="small" onClick={() => setReassignFor(item)}>
            Reassign
          </Button>
        </div>
      );
    }
    return (
      <div className="th-mywork-actions">
        <Button variant="small-good" onClick={() => startWork(item)}>
          Start
        </Button>
        <Button variant="small" onClick={() => setReassignFor(item)}>
          Reassign
        </Button>
      </div>
    );
  }

  return (
    <>
      <div className="th-page-head">
        <div>
          <h2>My Work</h2>
          <p>Signed in as {user.name} · {user.role === 'developer' ? 'Developer' : user.role}</p>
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

      {doneFor && (
        <Panel title={`Mark "${doneFor.title}" done`}>
          <div className="th-done-form">
            <input
              autoFocus
              placeholder="One-line summary of what was finished"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
            <div className="th-done-actions">
              <Button variant="ghost" onClick={() => setDoneFor(null)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={finish}>
                Mark done
              </Button>
            </div>
          </div>
        </Panel>
      )}

      {reassignFor && (
        <Panel title={`Reassign "${reassignFor.title}"`}>
          <p className="th-reassign-hint">Picking a new assignee adds a handoff warning until it's cleared.</p>
          <div className="th-reassign-list">
            {MEMBERS.map((m) => (
              <Button key={m.id} variant="small" onClick={() => doReassign(m.name)}>
                {m.name}
              </Button>
            ))}
            <Button variant="ghost" onClick={() => setReassignFor(null)}>
              Cancel
            </Button>
          </div>
        </Panel>
      )}

      <Panel title="Assigned to me" action={<Badge tone="muted">{assigned.length} items</Badge>}>
        <div className="th-row-list">
          {assigned.map((item) => (
            <div key={item.id} className="th-my-item">
              <ItemRow avatarLabel="●" title={item.title} subtitle={item.subtitle} trailing={statusBadge(item)} />
              {item.handoffWarning && <div className="th-handoff-warning">Warning: {item.handoffWarning}</div>}
            </div>
          ))}
          {assigned.length === 0 && <p className="th-mywork-empty">Nothing assigned — claim something below.</p>}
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
          {unassigned.length === 0 && <p className="th-mywork-empty">Nothing unclaimed right now.</p>}
        </div>
      </Panel>
    </>
  );
}
