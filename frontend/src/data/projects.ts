export interface Project {
  id: string;
  name: string;
  members: number;
  openTasks: number;
  openBugs: number;
  status: 'on-track' | 'at-risk' | 'planning';
}

export const PROJECTS: Project[] = [
  { id: 'erp', name: 'CloudHouse ERP', members: 6, openTasks: 18, openBugs: 5, status: 'on-track' },
  { id: 'portal', name: 'Client Portal', members: 4, openTasks: 9, openBugs: 2, status: 'on-track' },
  { id: 'mobile', name: 'Mobile App', members: 5, openTasks: 11, openBugs: 3, status: 'at-risk' },
  { id: 'billing', name: 'Billing Revamp', members: 3, openTasks: 6, openBugs: 1, status: 'on-track' },
  { id: 'analytics', name: 'Analytics Suite', members: 2, openTasks: 4, openBugs: 0, status: 'planning' },
  { id: 'onboarding', name: 'Client Onboarding', members: 4, openTasks: 7, openBugs: 1, status: 'on-track' },
];
