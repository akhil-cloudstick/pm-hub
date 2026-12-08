export interface WorkItem {
  id: string;
  title: string;
  subtitle: string;
  status: 'in-progress' | 'not-started' | 'pending';
  handoffWarning?: string;
}

export const ASSIGNED_WORK: WorkItem[] = [
  { id: 'w1', title: 'Payment webhook retry', subtitle: 'Client Portal · sub-task · in progress', status: 'in-progress' },
  { id: 'w2', title: 'Fix: duplicate invoice emails', subtitle: 'Client Portal · bug · not started', status: 'not-started' },
  {
    id: 'w3',
    title: 'Add CSV export to reports',
    subtitle: 'CloudHouse ERP · task · not started',
    status: 'not-started',
    handoffWarning: 'may have unpushed work from Meera Nair',
  },
  { id: 'w4', title: 'Update skill: deploy-staging', subtitle: 'fix request · pending PM review', status: 'pending' },
];

export const UNASSIGNED_WORK: WorkItem[] = [
  { id: 'u1', title: 'Dark mode toggle for settings page', subtitle: 'Mobile App · task', status: 'not-started' },
  { id: 'u2', title: 'Investigate slow report query', subtitle: 'CloudHouse ERP · bug', status: 'not-started' },
  { id: 'u3', title: 'Add retry limit config to webhook', subtitle: 'Client Portal · sub-task', status: 'not-started' },
];
