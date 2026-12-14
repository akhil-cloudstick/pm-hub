import { Panel } from '../../components/Panel';
import { usePermissions } from '../../theme/PermissionsProvider';
import { MODULES, ROLES } from '../../data/permissions';
import { DEMO_USERS } from '../../data/users';
import './RolesAndPermissions.css';

export function RolesAndPermissions() {
  const { matrix, setPermission } = usePermissions();

  return (
    <>
      <div className="th-page-head">
        <div>
          <h2>Roles &amp; Permissions</h2>
          <p>Admin-only · tick view/edit per module per role. Changes apply immediately — switch roles to see the effect on navigation.</p>
        </div>
      </div>

      <Panel>
        <div className="th-tlist-wrap">
          <table className="th-perm-table">
            <thead>
              <tr>
                <th>Module</th>
                {ROLES.map((r) => (
                  <th key={r}>{DEMO_USERS.find((u) => u.role === r)?.label ?? r}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MODULES.map((mod) => (
                <tr key={mod.key}>
                  <td className="th-tname">{mod.label}</td>
                  {ROLES.map((r) => {
                    const cell = matrix[mod.key][r];
                    return (
                      <td key={r}>
                        <div className="th-perm-cell">
                          <label title="Can see this module">
                            <input
                              type="checkbox"
                              checked={cell.view}
                              onChange={(e) => setPermission(mod.key, r, 'view', e.target.checked)}
                            />
                            View
                          </label>
                          <label title="Can create/change things in this module">
                            <input
                              type="checkbox"
                              checked={cell.edit}
                              onChange={(e) => setPermission(mod.key, r, 'edit', e.target.checked)}
                            />
                            Edit
                          </label>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}
