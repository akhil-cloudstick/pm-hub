export interface Bug {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  module: 'billing' | 'auth' | 'reports';
  status: 'open' | 'in-progress' | 'fixed' | 'closed';
}

export const BUGS: Bug[] = [
  { id: 'b1', number: '#118', title: 'Duplicate invoice emails sent twice', subtitle: 'Billing · reported by Priya · fixed by Ravi, awaiting verify', module: 'billing', status: 'fixed' },
  { id: 'b2', number: '#121', title: 'Session expires after 2 minutes idle', subtitle: 'Auth · reported by Priya · unassigned', module: 'auth', status: 'open' },
  { id: 'b3', number: '#124', title: 'CSV export missing last row', subtitle: 'Reports · reported by Jon · assigned to Ravi', module: 'reports', status: 'in-progress' },
  { id: 'b4', number: '#109', title: 'Login button misaligned on Safari', subtitle: 'Auth · verified, closed', module: 'auth', status: 'closed' },
];
