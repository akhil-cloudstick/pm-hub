import { useState } from 'react';
import { Panel } from '../../components/Panel';
import { StatCard } from '../../components/StatCard';
import { ItemRow } from '../../components/ItemRow';
import { Badge } from '../../components/Badge';
import { Tabs } from '../../components/Tabs';
import { Select } from '../../components/Select';
import { DateRangePicker } from '../../components/DateRangePicker';
import { Button } from '../../components/Button';
import { useAppData } from '../../data/store/AppDataProvider';
import { STUCK_WORK, WORKLOAD } from '../../data/dashboard';
import './Dashboard.css';

const ICONS = {
  tasks: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  ),
  stuck: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </svg>
  ),
  bugs: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v5" />
      <path d="M12 16h.01" />
    </svg>
  ),
  fix: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l2.4 5 5.6.8-4 4 1 5.6-5-2.7-5 2.7 1-5.6-4-4 5.6-.8z" />
    </svg>
  ),
};

export function Dashboard() {
  const [range, setRange] = useState('week');
  const { tasks, bugs, fixRequests, activity } = useAppData();
  const openTasks = tasks.filter((t) => t.status !== 'on-track' || t.percent < 100).length;
  const openBugs = bugs.filter((b) => b.status !== 'closed').length;

  return (
    <>
      <div className="th-page-head">
        <div>
          <h2>Dashboard</h2>
          <p>Across 6 active projects · updated just now</p>
        </div>
        <div className="th-toolbar">
          <Tabs
            value={range}
            onChange={setRange}
            options={[
              { value: 'week', label: 'Week' },
              { value: 'month', label: 'Month' },
              { value: 'quarter', label: 'Quarter' },
            ]}
          />
          <Select defaultValue="all">
            <option value="all">All projects</option>
            <option value="erp">CloudHouse ERP</option>
            <option value="mobile">Mobile App</option>
            <option value="portal">Client Portal</option>
          </Select>
          <DateRangePicker />
          <Button variant="primary">+ New task</Button>
        </div>
      </div>

      <div className="th-stat-grid">
        <StatCard icon={ICONS.tasks} label="Open tasks" value={openTasks} delta="▲ 4 since Monday" deltaTone="good" />
        <StatCard icon={ICONS.stuck} label="Stuck >2 days" value={STUCK_WORK.length} delta="▲ 2 new" deltaTone="bad" />
        <StatCard icon={ICONS.bugs} label="Open bugs" value={openBugs} delta="▼ 3 fixed" deltaTone="good" />
        <StatCard icon={ICONS.fix} label="Fix requests" value={fixRequests.length} delta="awaiting review" deltaTone="muted" />
      </div>

      <div className="th-main-grid">
        <div className="th-col">
          <Panel title="Stuck work" action={<Badge tone="warn">{STUCK_WORK.length} items</Badge>}>
            <div className="th-row-list">
              {STUCK_WORK.map((item) => (
                <ItemRow
                  key={item.title}
                  avatarLabel={item.initials}
                  title={item.title}
                  subtitle={item.subtitle}
                  trailing={<Badge tone={item.tone}>{item.label}</Badge>}
                />
              ))}
            </div>
          </Panel>

          <Panel title="Workload by person">
            <div className="th-chart-bars">
              {WORKLOAD.map((w) => (
                <div className="th-chart-col" key={w.name}>
                  <div className="th-chart-bar" style={{ height: `${w.percent}%` }} />
                  <span>{w.name}</span>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        <div className="th-col">
          <Panel title="Recent AI updates">
            <div className="th-feed">
              {activity.map((u) => (
                <div className="th-feed-item" key={u.id}>
                  <div className="th-feed-dot" />
                  <div className="th-feed-txt">
                    <b>{u.name}</b>
                    <p>{u.text}</p>
                    <time>{u.time}</time>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </>
  );
}
