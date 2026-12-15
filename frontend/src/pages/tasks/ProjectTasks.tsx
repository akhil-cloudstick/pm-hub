import { Fragment, useState } from 'react';
import { Panel } from '../../components/Panel';
import { Badge, type BadgeTone } from '../../components/Badge';
import { Button } from '../../components/Button';
import { Select } from '../../components/Select';
import { ProgressBar } from '../../components/ProgressBar';
import { DailyUpdateForm } from '../../components/DailyUpdateForm';
import { useToast } from '../../components/Toast';
import { useAppData } from '../../data/store/AppDataProvider';
import type { TaskRow } from '../../data/tasks';
import type { Attachment } from '../../data/attachments';
import './ProjectTasks.css';

const STATUS_LABEL: Record<TaskRow['status'], { label: string; tone: BadgeTone }> = {
  'on-track': { label: 'On track', tone: 'good' },
  'in-progress': { label: 'In progress', tone: 'muted' },
  blocked: { label: 'Blocked', tone: 'bad' },
  'not-started': { label: 'Not started', tone: 'muted' },
};

function initials(name: string) {
  if (!name || name === '—' || name === 'Unassigned') return '—';
  return name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function ProjectTasks() {
  const { show } = useToast();
  const { tasks, addTask, updatesForTask } = useAppData();

  const [showAddTask, setShowAddTask] = useState(false);
  const [name, setName] = useState('');
  const [assignee, setAssignee] = useState('');

  const [showAddMilestone, setShowAddMilestone] = useState(false);
  const [milestoneName, setMilestoneName] = useState('');
  const [milestoneAttachments, setMilestoneAttachments] = useState<Attachment[]>([]);

  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [loggingFor, setLoggingFor] = useState<TaskRow | null>(null);

  function submitTask() {
    const n = name.trim();
    if (!n) {
      show('Give the task a name first');
      return;
    }
    addTask({ level: 1, name: `Task — ${n}`, assignee: assignee.trim() || 'Unassigned', status: 'not-started', percent: 0, updated: 'just now' });
    show('Task added');
    setName('');
    setAssignee('');
    setShowAddTask(false);
  }

  function onMilestoneFile(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    setMilestoneAttachments((prev) => [...prev, ...files.map((f) => ({ type: 'document' as const, name: f.name }))]);
    e.target.value = '';
  }

  function submitMilestone() {
    const n = milestoneName.trim();
    if (!n) {
      show('Give the milestone a name first');
      return;
    }
    addTask({
      level: 0,
      name: `▸ Milestone — ${n}`,
      assignee: '—',
      status: 'not-started',
      percent: 0,
      updated: 'just now',
      attachments: milestoneAttachments,
    });
    show('Milestone added');
    setMilestoneName('');
    setMilestoneAttachments([]);
    setShowAddMilestone(false);
  }

  function toggleExpand(id: string) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <>
      <div className="th-page-head">
        <div>
          <h2>Project Tasks</h2>
          <p>CloudHouse ERP · milestone → task → sub-task</p>
        </div>
        <div className="th-toolbar">
          <Select defaultValue="all">
            <option value="all">Milestone: all</option>
            <option value="v21">v2.1 Release</option>
            <option value="onboarding">Client onboarding</option>
          </Select>
          <Button variant="ghost" onClick={() => setShowAddMilestone((v) => !v)}>
            + Add milestone
          </Button>
          <Button variant="primary" onClick={() => setShowAddTask((v) => !v)}>
            + Add task
          </Button>
        </div>
      </div>

      {showAddMilestone && (
        <Panel title="Add milestone">
          <div className="th-add-task-form">
            <input placeholder="Milestone name" value={milestoneName} onChange={(e) => setMilestoneName(e.target.value)} />
            <label className="th-attach-btn">
              Attach file
              <input type="file" multiple hidden onChange={onMilestoneFile} />
            </label>
            {milestoneAttachments.length > 0 && (
              <div className="th-attach-chips">
                {milestoneAttachments.map((a, i) => (
                  <span className="th-attach-chip" key={i}>
                    {a.name}
                    <button
                      onClick={() => setMilestoneAttachments((prev) => prev.filter((_, idx) => idx !== i))}
                      aria-label={`Remove ${a.name}`}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
            <div className="th-add-task-actions">
              <Button variant="ghost" onClick={() => setShowAddMilestone(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={submitMilestone}>
                Save milestone
              </Button>
            </div>
          </div>
        </Panel>
      )}

      {showAddTask && (
        <Panel title="Add task">
          <div className="th-add-task-form">
            <input placeholder="Task name" value={name} onChange={(e) => setName(e.target.value)} />
            <input placeholder="Assignee (optional)" value={assignee} onChange={(e) => setAssignee(e.target.value)} />
            <div className="th-add-task-actions">
              <Button variant="ghost" onClick={() => setShowAddTask(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={submitTask}>
                Save task
              </Button>
            </div>
          </div>
        </Panel>
      )}

      <Panel>
        <div className="th-tlist-wrap">
          <table className="th-tlist">
            <thead>
              <tr>
                <th>Item</th>
                <th>Assignee</th>
                <th>Status</th>
                <th>Progress</th>
                <th>Updated</th>
                <th>Updates</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((row) => {
                const status = STATUS_LABEL[row.status];
                const rowUpdates = updatesForTask(row.id);
                const expanded = expandedId === row.id;
                return (
                  <Fragment key={row.id}>
                    <tr>
                      <td className={`th-tname th-indent-${row.level}`}>
                        {row.name}
                        {row.attachments && row.attachments.length > 0 && (
                          <span className="th-task-attach-count"> · {row.attachments.length} file(s)</span>
                        )}
                      </td>
                      <td>
                        <span className="th-assignee-chip">
                          <span className="th-avatar-mini">{initials(row.assignee)}</span>
                          {row.assignee}
                        </span>
                      </td>
                      <td>
                        <Badge tone={status.tone}>{status.label}</Badge>
                      </td>
                      <td>
                        <ProgressBar percent={row.percent} />
                      </td>
                      <td>{row.updated}</td>
                      <td>
                        <div className="th-updates-cell">
                          <Button variant="ghost" onClick={() => toggleExpand(row.id)}>
                            {rowUpdates.length > 0 ? `${rowUpdates.length} update(s)` : 'No updates'}
                          </Button>
                          <Button variant="ghost" onClick={() => setLoggingFor(row)}>
                            + Log
                          </Button>
                        </div>
                      </td>
                    </tr>
                    {expanded && (
                      <tr className="th-updates-row">
                        <td colSpan={6}>
                          {rowUpdates.length === 0 ? (
                            <p className="th-updates-empty">No end-of-day updates logged against this item yet.</p>
                          ) : (
                            <div className="th-updates-list">
                              {rowUpdates.map((u) => (
                                <div className="th-update-entry" key={u.id}>
                                  <b>{u.person}</b> <span>· {u.time}</span>
                                  <p>Done: {u.done || '—'}</p>
                                  <p>Pending: {u.pending || '—'}</p>
                                  <p>Next: {u.next || '—'}</p>
                                </div>
                              ))}
                            </div>
                          )}
                        </td>
                      </tr>
                    )}
                    {loggingFor?.id === row.id && (
                      <tr className="th-updates-row">
                        <td colSpan={6}>
                          <DailyUpdateForm
                            onClose={() => setLoggingFor(null)}
                            taskId={row.id}
                            taskName={row.name}
                          />
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}
