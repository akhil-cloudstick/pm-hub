import { useState } from 'react';
import { Panel } from '../../components/Panel';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { Select } from '../../components/Select';
import { useToast } from '../../components/Toast';
import { useAppData } from '../../data/store/AppDataProvider';
import { useRole } from '../../theme/RoleProvider';
import { usePermissions } from '../../theme/PermissionsProvider';
import type { Skill } from '../../data/skills';
import './SkillsAndFixes.css';

export function SkillsAndFixes() {
  const { show } = useToast();
  const { user } = useRole();
  const { canEdit } = usePermissions();
  const { skills, addSkill, updateSkill, fixRequests, addFixRequest, approveFixRequest, rejectFixRequest } = useAppData();
  const [requestFor, setRequestFor] = useState<string | null>(null);
  const [oldCode, setOldCode] = useState('');
  const [newCode, setNewCode] = useState('');
  const [why, setWhy] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newMeta, setNewMeta] = useState('');
  const [editId, setEditId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editMeta, setEditMeta] = useState('');

  const canManage = canEdit('skills', user.role);

  function approve(req: (typeof fixRequests)[number]) {
    approveFixRequest(req);
    show('Fix approved — new skill version is live for everyone');
  }
  function reject(req: (typeof fixRequests)[number]) {
    rejectFixRequest(req);
    show('Fix rejected — nothing changed');
  }

  function submitFixRequest() {
    const skill = skills.find((s) => s.id === requestFor);
    if (!skill) return;
    addFixRequest({
      skillName: skill.name,
      summary: `${skill.name} — fix requested by ${user.name}`,
      sentBy: user.name,
      sentAgo: 'just now',
      oldCode: oldCode || '(unchanged)',
      newCode: newCode || '(no change given)',
      why: why || 'No reason given',
    });
    show('Fix request sent for PM review');
    setRequestFor(null);
    setOldCode('');
    setNewCode('');
    setWhy('');
  }

  function submitNewSkill() {
    const n = newName.trim();
    if (!n) {
      show('Give the skill a name first');
      return;
    }
    addSkill({ name: n, version: 1, meta: newMeta.trim() || 'just added', status: 'stable' });
    show('Skill added');
    setNewName('');
    setNewMeta('');
    setShowAdd(false);
  }

  function startEdit(skill: Skill) {
    setEditId(skill.id);
    setEditName(skill.name);
    setEditMeta(skill.meta);
  }
  function saveEdit() {
    if (!editId) return;
    updateSkill(editId, { name: editName.trim(), meta: editMeta.trim() });
    show('Skill updated');
    setEditId(null);
  }

  return (
    <>
      <div className="th-page-head">
        <div>
          <h2>Skills &amp; Fix Requests</h2>
          <p>Skills are versioned; a fix request needs PM approval before it goes live for everyone</p>
        </div>
        <div className="th-toolbar">
          <Select defaultValue="all">
            <option value="all">All skills</option>
            <option value="build">Build &amp; deploy</option>
            <option value="review">Code review</option>
          </Select>
          {canManage && (
            <Button variant="primary" onClick={() => setShowAdd((v) => !v)}>
              + Add skill
            </Button>
          )}
        </div>
      </div>

      {showAdd && (
        <Panel title="Add a skill">
          <div className="th-add-skill-form">
            <input placeholder="Skill name" value={newName} onChange={(e) => setNewName(e.target.value)} />
            <input placeholder="Short description" value={newMeta} onChange={(e) => setNewMeta(e.target.value)} />
            <div className="th-add-skill-actions">
              <Button variant="ghost" onClick={() => setShowAdd(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={submitNewSkill}>
                Save skill
              </Button>
            </div>
          </div>
        </Panel>
      )}

      <Panel title="Skills">
        <div className="th-row-list">
          {skills.map((skill) =>
            editId === skill.id ? (
              <div className="th-skill-row th-skill-row-edit" key={skill.id}>
                <input value={editName} onChange={(e) => setEditName(e.target.value)} />
                <input value={editMeta} onChange={(e) => setEditMeta(e.target.value)} />
                <div className="th-skill-actions">
                  <Button variant="ghost" onClick={() => setEditId(null)}>
                    Cancel
                  </Button>
                  <Button variant="small-good" onClick={saveEdit}>
                    Save
                  </Button>
                </div>
              </div>
            ) : (
              <div className="th-skill-row" key={skill.id}>
                <div className="th-skill-meta">
                  <b>{skill.name}</b>
                  <span>
                    v{skill.version} · {skill.meta}
                  </span>
                </div>
                <div className="th-skill-actions">
                  <Badge tone={skill.status === 'stable' ? 'good' : 'warn'}>
                    {skill.status === 'stable' ? 'Stable' : 'Fix pending'}
                  </Badge>
                  {canManage && (
                    <Button variant="ghost" onClick={() => startEdit(skill)}>
                      Edit
                    </Button>
                  )}
                  <Button variant="ghost" onClick={() => setRequestFor(skill.id)}>
                    Request a fix
                  </Button>
                </div>
              </div>
            )
          )}
        </div>
      </Panel>

      {requestFor && (
        <Panel title={`Request a fix — ${skills.find((s) => s.id === requestFor)?.name}`}>
          <div className="th-request-fix-form">
            <label>
              Old snippet
              <textarea value={oldCode} onChange={(e) => setOldCode(e.target.value)} placeholder="What's there now" />
            </label>
            <label>
              New snippet
              <textarea value={newCode} onChange={(e) => setNewCode(e.target.value)} placeholder="What it should be" />
            </label>
            <label>
              Why
              <textarea value={why} onChange={(e) => setWhy(e.target.value)} placeholder="Why this change is needed" />
            </label>
            <div className="th-request-fix-actions">
              <Button variant="ghost" onClick={() => setRequestFor(null)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={submitFixRequest}>
                Send for review
              </Button>
            </div>
          </div>
        </Panel>
      )}

      <Panel
        title="Pending fix requests"
        action={
          <Badge tone="warn">{fixRequests.length ? `${fixRequests.length} awaiting review` : 'None pending'}</Badge>
        }
      >
        <div className="th-row-list">
          {fixRequests.map((req) => (
            <div className="th-fix-card" key={req.id}>
              <div className="th-fix-head">
                <div className="th-skill-meta">
                  <b>{req.summary}</b>
                  <span>
                    Sent by {req.sentBy} · {req.sentAgo}
                  </span>
                </div>
                {canManage && (
                  <div className="th-fix-actions">
                    <Button variant="small-bad" onClick={() => reject(req)}>
                      Reject
                    </Button>
                    <Button variant="small-good" onClick={() => approve(req)}>
                      Approve
                    </Button>
                  </div>
                )}
              </div>
              <div className="th-diff">
                <div className="th-diff-old">old:
{req.oldCode}</div>
                <div className="th-diff-new">new:
{req.newCode}</div>
              </div>
              <p className="th-fix-why">Why: {req.why}</p>
            </div>
          ))}
          {fixRequests.length === 0 && <p className="th-fix-empty">No fix requests pending review.</p>}
        </div>
      </Panel>
    </>
  );
}
