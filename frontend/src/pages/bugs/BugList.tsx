import { useState } from 'react';
import { Panel } from '../../components/Panel';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { Select } from '../../components/Select';
import { DateRangePicker } from '../../components/DateRangePicker';
import { Tabs } from '../../components/Tabs';
import { DailyUpdateForm } from '../../components/DailyUpdateForm';
import { useToast } from '../../components/Toast';
import { useAppData } from '../../data/store/AppDataProvider';
import { useRole } from '../../theme/RoleProvider';
import type { Bug, BugAttachment } from '../../data/bugs';
import './BugList.css';

const ATTACHMENT_ICON: Record<BugAttachment['type'], string> = {
  image: '🖼',
  video: '🎬',
  link: '🔗',
  document: '📄',
};

export function BugList() {
  const { show } = useToast();
  const { user } = useRole();
  const { bugs, addBug, verifyBug, reopenBug } = useAppData();
  const [moduleTab, setModuleTab] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [title, setTitle] = useState('');
  const [bugModule, setBugModule] = useState<Bug['module']>('billing');
  const [steps, setSteps] = useState('');
  const [attachments, setAttachments] = useState<BugAttachment[]>([]);
  const [linkInput, setLinkInput] = useState('');

  const visible = bugs.filter((b) => {
    if (moduleTab !== 'all' && b.module !== moduleTab) return false;
    if (statusFilter !== 'all' && b.status !== statusFilter) return false;
    if (search.trim() && !b.title.toLowerCase().includes(search.trim().toLowerCase())) return false;
    return true;
  });

  function verify(bug: Bug) {
    verifyBug(bug);
    show('Bug verified and closed');
  }
  function reopen(bug: Bug) {
    reopenBug(bug);
    show('Bug reopened');
  }

  function onFiles(e: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'video' | 'document') {
    const files = Array.from(e.target.files ?? []);
    setAttachments((prev) => [...prev, ...files.map((f) => ({ type, name: f.name }))]);
    e.target.value = '';
  }
  function addLink() {
    const url = linkInput.trim();
    if (!url) return;
    setAttachments((prev) => [...prev, { type: 'link', name: url, url }]);
    setLinkInput('');
  }
  function removeAttachment(i: number) {
    setAttachments((prev) => prev.filter((_, idx) => idx !== i));
  }

  function addBugSubmit() {
    const t = title.trim() || 'Untitled bug';
    addBug({
      number: '#new',
      title: t,
      subtitle: steps.trim() || `Reported by ${user.name}`,
      module: bugModule,
      status: 'open',
      reporter: user.name,
      attachments,
    });
    setTitle('');
    setSteps('');
    setAttachments([]);
    setShowAdd(false);
    show('Bug added');
  }

  function statusBadge(bug: Bug) {
    if (bug.status === 'fixed')
      return (
        <div className="th-bug-actions">
          <Badge tone="warn">Fixed</Badge>
          <Button variant="small-good" onClick={() => verify(bug)}>
            Verify
          </Button>
          <Button variant="small-bad" onClick={() => reopen(bug)}>
            Reopen
          </Button>
        </div>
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
          <input
            className="th-bug-search"
            placeholder="Search title…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">Status: all</option>
            <option value="open">Open</option>
            <option value="in-progress">In progress</option>
            <option value="fixed">Fixed, unverified</option>
            <option value="closed">Closed</option>
          </Select>
          <DateRangePicker />
          {user.role === 'tester' && (
            <Button variant="ghost" onClick={() => setShowUpdateForm((v) => !v)}>
              Log end-of-day update
            </Button>
          )}
          <Button variant="primary" onClick={() => setShowAdd((v) => !v)}>
            + Add bug
          </Button>
        </div>
      </div>

      {showUpdateForm && (
        <Panel title="End-of-day update — my bugs">
          <DailyUpdateForm onClose={() => setShowUpdateForm(false)} />
        </Panel>
      )}

      {showAdd && (
        <Panel>
          <div className="th-add-bug">
            <div className="th-add-bug-row">
              <input type="text" placeholder="Bug title" value={title} onChange={(e) => setTitle(e.target.value)} />
              <Select value={bugModule} onChange={(e) => setBugModule(e.target.value as Bug['module'])}>
                <option value="billing">Module: Billing</option>
                <option value="auth">Module: Auth</option>
                <option value="reports">Module: Reports</option>
              </Select>
            </div>
            <textarea placeholder="Steps to reproduce" value={steps} onChange={(e) => setSteps(e.target.value)} />

            <div className="th-attach-section">
              <span className="th-attach-label">Attachments</span>
              <div className="th-attach-controls">
                <label className="th-attach-btn">
                  Image
                  <input type="file" accept="image/*" multiple hidden onChange={(e) => onFiles(e, 'image')} />
                </label>
                <label className="th-attach-btn">
                  Video
                  <input type="file" accept="video/*" multiple hidden onChange={(e) => onFiles(e, 'video')} />
                </label>
                <label className="th-attach-btn">
                  Document
                  <input type="file" multiple hidden onChange={(e) => onFiles(e, 'document')} />
                </label>
                <input
                  className="th-attach-link-input"
                  placeholder="Paste a link…"
                  value={linkInput}
                  onChange={(e) => setLinkInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addLink()}
                />
                <Button variant="small" onClick={addLink}>
                  Add link
                </Button>
              </div>
              {attachments.length > 0 && (
                <div className="th-attach-chips">
                  {attachments.map((a, i) => (
                    <span className="th-attach-chip" key={i}>
                      {ATTACHMENT_ICON[a.type]} {a.name}
                      <button onClick={() => removeAttachment(i)} aria-label={`Remove ${a.name}`}>
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="th-add-bug-actions">
              <Button variant="ghost" onClick={() => setShowAdd(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={addBugSubmit}>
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
        <div className="th-tlist-wrap">
          <table className="th-tlist th-bug-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Module</th>
                <th>Reporter</th>
                <th>Attachments</th>
                <th>Status / actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((bug) => (
                <tr key={bug.id}>
                  <td className="th-bug-num">{bug.number}</td>
                  <td className="th-tname">
                    {bug.title}
                    <div className="th-bug-subtitle">{bug.subtitle}</div>
                  </td>
                  <td>{bug.module}</td>
                  <td>{bug.reporter ?? '—'}</td>
                  <td>
                    {bug.attachments && bug.attachments.length > 0 ? (
                      <div className="th-bug-attach-cell">
                        {bug.attachments.map((a, i) => (
                          <span key={i} title={a.name}>
                            {ATTACHMENT_ICON[a.type]}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="th-bug-none">—</span>
                    )}
                  </td>
                  <td>{statusBadge(bug)}</td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr>
                  <td colSpan={6} className="th-bug-empty">
                    No bugs match this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}
