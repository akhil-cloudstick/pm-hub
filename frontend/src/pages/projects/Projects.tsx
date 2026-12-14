import { Panel } from '../../components/Panel';
import { Badge } from '../../components/Badge';
import { PROJECTS } from '../../data/projects';
import './Projects.css';

export function Projects() {
  return (
    <>
      <div className="th-page-head">
        <div>
          <h2>Projects</h2>
          <p>Pulled from ERP · 6 active projects across the org</p>
        </div>
      </div>

      <Panel>
        <div className="th-tlist-wrap">
          <table className="th-tlist">
            <thead>
              <tr>
                <th>Project</th>
                <th>Members</th>
                <th>Open tasks</th>
                <th>Open bugs</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {PROJECTS.map((p) => (
                <tr key={p.id}>
                  <td className="th-tname">{p.name}</td>
                  <td>{p.members}</td>
                  <td>{p.openTasks}</td>
                  <td>{p.openBugs}</td>
                  <td>
                    <Badge tone={p.status === 'on-track' ? 'good' : p.status === 'at-risk' ? 'warn' : 'muted'}>
                      {p.status === 'on-track' ? 'On track' : p.status === 'at-risk' ? 'At risk' : 'Planning'}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}
