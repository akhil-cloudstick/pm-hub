import { useState } from 'react';
import { Panel } from '../../components/Panel';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { Select } from '../../components/Select';
import { useToast } from '../../components/Toast';
import { useAppData } from '../../data/store/AppDataProvider';
import { useRole } from '../../theme/RoleProvider';
import { usePermissions } from '../../theme/PermissionsProvider';
import './SkillsAndFixes.css';

export function SkillsAndFixes() {
  const { show } = useToast();
  const { user } = useRole();
  const { canEdit } = usePermissions();
  const { skills, fixRequests, addFixRequest, approveFixRequest, rejectFixRequest } = useAppData();
  const [requestFor, setRequestFor] = useState<string | null>(null);
  const [oldCode, setOldCode] = useState('');
  const [newCode, setNewCode] = useState('');
  const [why, setWhy] = useState('');

  const canApprove = canEdit('skills', user.role);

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
        </div>
      </div>

      <Panel title="Skills">
        <div className="th-row-list">
          {skills.map((skill) => (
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
                <Button variant="ghost" onClick={() => setRequestFor(skill.id)}>
                  Request a fix
                </Button>
              </div>
            </div>
          ))}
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
                {canApprove && (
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
