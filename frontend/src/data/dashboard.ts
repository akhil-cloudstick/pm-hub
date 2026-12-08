export const STUCK_WORK = [
  { initials: 'AS', title: 'Login page redesign', subtitle: 'Asha Shah · CloudHouse ERP · 3 days idle', tone: 'bad' as const, label: 'Blocked' },
  { initials: 'RK', title: 'Payment webhook retry', subtitle: 'Ravi Kumar · Client Portal · 2 days idle', tone: 'warn' as const, label: 'No update' },
  { initials: 'MN', title: 'Push notification service', subtitle: 'Meera Nair · Mobile App · 2 days idle', tone: 'warn' as const, label: 'No update' },
];

export const WORKLOAD = [
  { name: 'Asha', percent: 70 },
  { name: 'Ravi', percent: 45 },
  { name: 'Meera', percent: 90 },
  { name: 'Jon', percent: 30 },
  { name: 'Priya', percent: 55 },
];

export const RECENT_UPDATES = [
  { name: 'Ravi Kumar', text: 'done — fixed webhook retry limit, deployed to staging', time: '14 min ago' },
  { name: 'Asha Shah', text: 'log — blocked: waiting on design asset from client', time: '1 hr ago' },
  { name: 'Meera Nair', text: 'claim — took "Push notification service"', time: '2 hr ago' },
  { name: 'Jon Peters', text: 'done — verified bug #118, closed by tester', time: '3 hr ago' },
];
