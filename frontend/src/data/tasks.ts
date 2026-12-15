import type { Attachment } from './attachments';

export interface TaskRow {
  id: string;
  level: 0 | 1 | 2; // 0 = milestone, 1 = task, 2 = sub-task
  name: string;
  assignee: string;
  status: 'on-track' | 'in-progress' | 'blocked' | 'not-started';
  percent: number;
  updated: string;
  attachments?: Attachment[];
}

export const TASK_ROWS: TaskRow[] = [
  { id: 't1', level: 0, name: '▸ Milestone — v2.1 Release', assignee: '—', status: 'in-progress', percent: 62, updated: 'today' },
  { id: 't2', level: 1, name: 'Task — Reporting module rewrite', assignee: 'Ravi Kumar', status: 'on-track', percent: 70, updated: '14 min ago' },
  { id: 't3', level: 2, name: 'Sub-task — Add CSV export', assignee: 'Ravi Kumar', status: 'not-started', percent: 0, updated: '2 days ago' },
  { id: 't4', level: 2, name: 'Sub-task — Fix slow query', assignee: 'Ravi Kumar', status: 'in-progress', percent: 40, updated: '1 hr ago' },
  { id: 't5', level: 1, name: 'Task — Login page redesign', assignee: 'Asha Shah', status: 'blocked', percent: 35, updated: '3 days ago' },
  { id: 't6', level: 2, name: 'Sub-task — New design assets', assignee: 'Asha Shah', status: 'blocked', percent: 10, updated: '3 days ago' },
  { id: 't7', level: 0, name: '▸ Milestone — Client onboarding', assignee: '—', status: 'on-track', percent: 30, updated: 'yesterday' },
  { id: 't8', level: 1, name: 'Task — Import existing client data', assignee: 'Meera Nair', status: 'on-track', percent: 30, updated: 'yesterday' },
];
