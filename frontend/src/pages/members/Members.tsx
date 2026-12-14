import { Panel } from '../../components/Panel';
import { ItemRow } from '../../components/ItemRow';
import { Badge } from '../../components/Badge';
import { MEMBERS } from '../../data/members';
import './Members.css';

export function Members() {
  return (
    <>
      <div className="th-page-head">
        <div>
          <h2>Members</h2>
          <p>Per-project staffing · assigned item counts from current data</p>
        </div>
      </div>

      <Panel>
        <div className="th-row-list">
          {MEMBERS.map((m) => (
            <ItemRow
              key={m.id}
              avatarLabel={m.initials}
              title={m.name}
              subtitle={`${m.project} · ${m.roleLabel}`}
              trailing={<Badge tone="muted">{m.assignedCount} assigned</Badge>}
            />
          ))}
        </div>
      </Panel>
    </>
  );
}
