export type Role = 'admin' | 'pm' | 'developer' | 'tester';

export interface DemoUser {
  role: Role;
  name: string;
  initials: string;
  label: string;
}

export const DEMO_USERS: DemoUser[] = [
  { role: 'admin', name: 'Priya Menon', initials: 'PM', label: 'Admin' },
  { role: 'pm', name: 'Jon Peters', initials: 'JP', label: 'Project Manager' },
  { role: 'developer', name: 'Ravi Kumar', initials: 'RK', label: 'Developer' },
  { role: 'tester', name: 'Asha Shah', initials: 'AS', label: 'Tester' },
];
