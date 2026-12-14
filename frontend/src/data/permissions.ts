import type { Role } from './users';

export type ModuleKey =
  | 'dashboard'
  | 'projects'
  | 'members'
  | 'my-work'
  | 'bugs'
  | 'tasks'
  | 'skills'
  | 'intake'
  | 'reports'
  | 'account'
  | 'users'
  | 'roles';

export interface ModuleInfo {
  key: ModuleKey;
  label: string;
}

export const MODULES: ModuleInfo[] = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'projects', label: 'Projects' },
  { key: 'members', label: 'Members' },
  { key: 'my-work', label: 'My Work' },
  { key: 'bugs', label: 'Bug List' },
  { key: 'tasks', label: 'Project Tasks' },
  { key: 'skills', label: 'Skills & Fixes' },
  { key: 'intake', label: 'Intake Notes' },
  { key: 'reports', label: 'Reports' },
  { key: 'account', label: 'Account' },
  { key: 'users', label: 'Users' },
  { key: 'roles', label: 'Roles & Permissions' },
];

export const ROLES: Role[] = ['admin', 'pm', 'developer', 'tester'];

export type PermissionMatrix = Record<ModuleKey, Record<Role, { view: boolean; edit: boolean }>>;

// Seeded directly from the plan artifact's section 4 "Who can do what" table.
export const DEFAULT_PERMISSIONS: PermissionMatrix = {
  dashboard: {
    admin: { view: true, edit: true },
    pm: { view: true, edit: true },
    developer: { view: false, edit: false },
    tester: { view: false, edit: false },
  },
  projects: {
    admin: { view: true, edit: true },
    pm: { view: true, edit: true },
    developer: { view: false, edit: false },
    tester: { view: false, edit: false },
  },
  members: {
    admin: { view: true, edit: true },
    pm: { view: true, edit: true },
    developer: { view: false, edit: false },
    tester: { view: false, edit: false },
  },
  'my-work': {
    admin: { view: false, edit: false },
    pm: { view: false, edit: false },
    developer: { view: true, edit: true },
    tester: { view: false, edit: false },
  },
  bugs: {
    admin: { view: true, edit: true },
    pm: { view: true, edit: true },
    developer: { view: true, edit: true },
    tester: { view: true, edit: true },
  },
  tasks: {
    admin: { view: true, edit: true },
    pm: { view: true, edit: true },
    developer: { view: true, edit: false },
    tester: { view: false, edit: false },
  },
  skills: {
    admin: { view: true, edit: true },
    pm: { view: true, edit: true },
    developer: { view: true, edit: false },
    tester: { view: false, edit: false },
  },
  intake: {
    admin: { view: true, edit: true },
    pm: { view: true, edit: true },
    developer: { view: true, edit: false },
    tester: { view: false, edit: false },
  },
  reports: {
    admin: { view: true, edit: false },
    pm: { view: true, edit: false },
    developer: { view: false, edit: false },
    tester: { view: false, edit: false },
  },
  account: {
    admin: { view: false, edit: false },
    pm: { view: false, edit: false },
    developer: { view: true, edit: true },
    tester: { view: false, edit: false },
  },
  users: {
    admin: { view: true, edit: true },
    pm: { view: false, edit: false },
    developer: { view: false, edit: false },
    tester: { view: false, edit: false },
  },
  roles: {
    admin: { view: true, edit: true },
    pm: { view: false, edit: false },
    developer: { view: false, edit: false },
    tester: { view: false, edit: false },
  },
};

export const DEFAULT_ROUTE_BY_ROLE: Record<Role, string> = {
  admin: '/dashboard',
  pm: '/dashboard',
  developer: '/my-work',
  tester: '/bugs',
};
