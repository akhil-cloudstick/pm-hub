import { Panel } from '../../components/Panel';
import { ItemRow } from '../../components/ItemRow';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { useToast } from '../../components/Toast';
import { DEMO_USERS } from '../../data/users';
import './Users.css';

export function Users() {
  const { show } = useToast();

  return (
    <>
      <div className="th-page-head">
        <div>
          <h2>Users</h2>
          <p>Admin-only · add people and reset passwords (mock actions, no real backend yet)</p>
        </div>
        <div className="th-toolbar">
          <Button variant="primary" onClick={() => show('Add person — placeholder, wire up once auth is real')}>
            + Add person
          </Button>
        </div>
      </div>

      <Panel>
        <div className="th-row-list">
          {DEMO_USERS.map((u) => (
            <ItemRow
              key={u.role}
              avatarLabel={u.initials}
              title={u.name}
              subtitle={`${u.label.toLowerCase()}@cloudstick.io`}
              trailing={
                <div className="th-users-actions">
                  <Badge tone="muted">{u.label}</Badge>
                  <Button variant="ghost" onClick={() => show(`Password reset email sent to ${u.name}`)}>
                    Reset password
                  </Button>
                </div>
              }
            />
          ))}
        </div>
      </Panel>
    </>
  );
}
