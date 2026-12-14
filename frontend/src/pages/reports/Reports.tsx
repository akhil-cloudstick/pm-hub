import { Panel } from '../../components/Panel';
import { Badge } from '../../components/Badge';
import { useAppData } from '../../data/store/AppDataProvider';
import './Reports.css';

export function Reports() {
  const { updates } = useAppData();

  const byProject = updates.reduce<Record<string, typeof updates>>((acc, u) => {
    (acc[u.project] ??= []).push(u);
    return acc;
  }, {});

  return (
    <>
      <div className="th-page-head">
        <div>
          <h2>Reports</h2>
          <p>Built from the same end-of-day updates everyone logs — nothing typed twice</p>
        </div>
      </div>

      {Object.keys(byProject).length === 0 && (
        <Panel>
          <p className="th-report-empty">
            No end-of-day updates logged yet. As Developers and Testers log updates from My Work or Bug List,
            they'll be grouped here by project and person automatically.
          </p>
        </Panel>
      )}

      {Object.entries(byProject).map(([project, entries]) => (
        <Panel key={project} title={project} action={<Badge tone="muted">{entries.length} updates</Badge>}>
          <div className="th-row-list">
            {entries.map((u) => (
              <div className="th-report-row" key={u.id}>
                <div className="th-report-head">
                  <b>{u.person}</b>
                  <span>{u.time}</span>
                </div>
                <p>
                  <strong>Done:</strong> {u.done || '—'}
                </p>
                <p>
                  <strong>Pending:</strong> {u.pending || '—'}
                </p>
                <p>
                  <strong>Next:</strong> {u.next || '—'}
                </p>
                {u.link && (
                  <p>
                    <strong>Link:</strong> {u.link}
                  </p>
                )}
              </div>
            ))}
          </div>
        </Panel>
      ))}
    </>
  );
}
