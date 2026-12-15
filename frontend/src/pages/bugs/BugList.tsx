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

const ATTACHMENT_LABEL: Record<BugAttachment['type'], string> = {
  image: 'IMG',
  video: 'VID',
  link: 'LINK',
  document: 'DOC',
};

export function BugList() {
  const { show } = useToast();
  const { user } = useRole();
  const { bugs, addBug, verifyBug, reopenBug } = useAppData();
  const [moduleTab, setModuleTab] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [showUpdateForm, setShowUpdateForm] = useState(false);

  const [adding, setAdding] = useState(false);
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

  function startAdd() {
    setAdding(true);
    setTitle('');
    setSteps('');
    setAttachments([]);
  }
  function cancelAdd() {
    setAdding(false);
  }
  function saveAdd() {
    const t = title.trim();
    if (!t) {
      show('Give the bug a title first');
      return;
    }
    addBug({
      number: '#new',
      title: t,
      subtitle: steps.trim() || `Reported by ${user.name}`,
      module: bugModule,
      status: 'open',
      reporter: user.name,
      attachments,
    });
    setAdding(false);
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
          <Button variant="primary" onClick={startAdd} disabled={adding}>
            + Add bug
          </Button>
        </div>
      </div>

      {showUpdateForm && (
        <Panel title="End-of-day update — my bugs">
          <DailyUpdateForm onClose={() => setShowUpdateForm(false)} />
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
        <p className="th-sheet-hint">Click + Add bug for a new row, fill the cells directly, then save — like a spreadsheet.</p>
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
              {adding && (
                <tr className="th-bug-add-row">
                  <td className="th-bug-num">#new</td>
                  <td>
                    <input
                      autoFocus
                      className="th-cell-input"
                      placeholder="Bug title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                    <input
                      className="th-cell-input th-cell-input-sub"
                      placeholder="Steps to reproduce (optional)"
                      value={steps}
                      onChange={(e) => setSteps(e.target.value)}
                    />
                  </td>
                  <td>
                    <Select value={bugModule} onChange={(e) => setBugModule(e.target.value as Bug['module'])}>
                      <option value="billing">Billing</option>
                      <option value="auth">Auth</option>
                      <option value="reports">Reports</option>
                    </Select>
                  </td>
                  <td>{user.name}</td>
                  <td>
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
                        File
                        <input type="file" multiple hidden onChange={(e) => onFiles(e, 'document')} />
                      </label>
                      <input
                        className="th-attach-link-input"
                        placeholder="Link…"
                        value={linkInput}
                        onChange={(e) => setLinkInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && addLink()}
                      />
                    </div>
                    {attachments.length > 0 && (
                      <div className="th-attach-chips">
                        {attachments.map((a, i) => (
                          <span className="th-attach-chip" key={i}>
                            {ATTACHMENT_LABEL[a.type]} {a.name}
                            <button onClick={() => removeAttachment(i)} aria-label={`Remove ${a.name}`}>
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </td>
                  <td>
                    <div className="th-bug-actions">
                      <Button variant="ghost" onClick={cancelAdd}>
                        Cancel
                      </Button>
                      <Button variant="small-good" onClick={saveAdd}>
                        Save
                      </Button>
                    </div>
                  </td>
                </tr>
              )}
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
                          <span key={i} title={a.name} className="th-attach-label-chip">
                            {ATTACHMENT_LABEL[a.type]}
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
              {!adding && visible.length === 0 && (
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
