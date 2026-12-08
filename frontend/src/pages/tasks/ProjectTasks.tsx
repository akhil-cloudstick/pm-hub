import { Panel } from '../../components/Panel';
import { Badge, type BadgeTone } from '../../components/Badge';
import { Button } from '../../components/Button';
import { Select } from '../../components/Select';
import { ProgressBar } from '../../components/ProgressBar';
import { TASK_ROWS, type TaskRow } from '../../data/tasks';
import './ProjectTasks.css';

const STATUS_LABEL: Record<TaskRow['status'], { label: string; tone: BadgeTone }> = {
  'on-track': { label: 'On track', tone: 'good' },
  'in-progress': { label: 'In progress', tone: 'muted' },
  blocked: { label: 'Blocked', tone: 'bad' },
  'not-started': { label: 'Not started', tone: 'muted' },
};

export function ProjectTasks() {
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
          <Button variant="primary">+ Add task</Button>
        </div>
      </div>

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
              </tr>
            </thead>
            <tbody>
              {TASK_ROWS.map((row) => {
                const status = STATUS_LABEL[row.status];
                return (
                  <tr key={row.id}>
                    <td className={`th-tname th-indent-${row.level}`}>{row.name}</td>
                    <td>{row.assignee}</td>
                    <td>
                      <Badge tone={status.tone}>{status.label}</Badge>
                    </td>
                    <td>
                      <ProgressBar percent={row.percent} />
                    </td>
                    <td>{row.updated}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}
