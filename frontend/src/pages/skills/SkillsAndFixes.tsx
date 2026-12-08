import { useState } from 'react';
import { Panel } from '../../components/Panel';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { Select } from '../../components/Select';
import { useToast } from '../../components/Toast';
import { SKILLS, FIX_REQUESTS, type FixRequest } from '../../data/skills';
import './SkillsAndFixes.css';

export function SkillsAndFixes() {
  const { show } = useToast();
  const [requests, setRequests] = useState<FixRequest[]>(FIX_REQUESTS);

  function approve(req: FixRequest) {
    setRequests((prev) => prev.filter((r) => r.id !== req.id));
    show('Fix approved — new skill version is live for everyone');
  }
  function reject(req: FixRequest) {
    setRequests((prev) => prev.filter((r) => r.id !== req.id));
    show('Fix rejected — nothing changed');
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
          {SKILLS.map((skill) => (
            <div className="th-skill-row" key={skill.id}>
              <div className="th-skill-meta">
                <b>{skill.name}</b>
                <span>
                  v{skill.version} · {skill.meta}
                </span>
              </div>
              <Badge tone={skill.status === 'stable' ? 'good' : 'warn'}>
                {skill.status === 'stable' ? 'Stable' : 'Fix pending'}
              </Badge>
            </div>
          ))}
        </div>
      </Panel>

      <Panel
        title="Pending fix requests"
        action={
          <Badge tone="warn">{requests.length ? `${requests.length} awaiting review` : 'None pending'}</Badge>
        }
      >
        <div className="th-row-list">
          {requests.map((req) => (
            <div className="th-fix-card" key={req.id}>
              <div className="th-fix-head">
                <div className="th-skill-meta">
                  <b>{req.summary}</b>
                  <span>
                    Sent by {req.sentBy} · {req.sentAgo}
                  </span>
                </div>
                <div className="th-fix-actions">
                  <Button variant="small-bad" onClick={() => reject(req)}>
                    Reject
                  </Button>
                  <Button variant="small-good" onClick={() => approve(req)}>
                    Approve
                  </Button>
                </div>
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
          {requests.length === 0 && <p className="th-fix-empty">No fix requests pending review.</p>}
        </div>
      </Panel>
    </>
  );
}
