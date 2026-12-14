export interface Member {
  id: string;
  name: string;
  initials: string;
  project: string;
  roleLabel: string;
  assignedCount: number;
}

export const MEMBERS: Member[] = [
  { id: 'm1', name: 'Priya Menon', initials: 'PM', project: 'CloudHouse ERP', roleLabel: 'Admin', assignedCount: 2 },
  { id: 'm2', name: 'Jon Peters', initials: 'JP', project: 'CloudHouse ERP', roleLabel: 'Project Manager', assignedCount: 5 },
  { id: 'm3', name: 'Ravi Kumar', initials: 'RK', project: 'CloudHouse ERP', roleLabel: 'Developer', assignedCount: 4 },
  { id: 'm4', name: 'Asha Shah', initials: 'AS', project: 'CloudHouse ERP', roleLabel: 'Tester', assignedCount: 6 },
  { id: 'm5', name: 'Meera Nair', initials: 'MN', project: 'Client Portal', roleLabel: 'Developer', assignedCount: 3 },
  { id: 'm6', name: 'Arjun Das', initials: 'AD', project: 'Mobile App', roleLabel: 'Developer', assignedCount: 2 },
];
