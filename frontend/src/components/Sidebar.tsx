import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { useRole } from '../theme/RoleProvider';
import { usePermissions } from '../theme/PermissionsProvider';
import type { ModuleKey } from '../data/permissions';
import { DEMO_USERS, type Role } from '../data/users';
import { useAppData } from '../data/store/AppDataProvider';
import { ThemeToggle } from './ThemeToggle';
import { Select } from './Select';
import './Sidebar.css';

const NAV_ITEMS: { to: string; label: string; module: ModuleKey; count?: (ctx: ReturnType<typeof useAppData>) => number; icon: ReactNode }[] = [
  {
    to: '/dashboard',
    label: 'Dashboard',
    module: 'dashboard',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="9" rx="1.5" />
        <rect x="14" y="3" width="7" height="5" rx="1.5" />
        <rect x="14" y="12" width="7" height="9" rx="1.5" />
        <rect x="3" y="16" width="7" height="5" rx="1.5" />
      </svg>
    ),
  },
  {
    to: '/projects',
    label: 'Projects',
    module: 'projects',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 7l9-4 9 4-9 4-9-4z" />
        <path d="M3 12l9 4 9-4M3 17l9 4 9-4" />
      </svg>
    ),
  },
  {
    to: '/members',
    label: 'Members',
    module: 'members',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="8" r="3" />
        <path d="M2 20c0-3.3 3.1-6 7-6s7 2.7 7 6" />
        <circle cx="18" cy="8" r="2.4" />
        <path d="M15.5 14.2c2.9.5 5.5 2.7 5.5 5.8" />
      </svg>
    ),
  },
  {
    to: '/my-work',
    label: 'My Work',
    module: 'my-work',
    count: (ctx) => ctx.assigned.length,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
  {
    to: '/bugs',
    label: 'Bug List',
    module: 'bugs',
    count: (ctx) => ctx.bugs.filter((b) => b.status !== 'closed').length,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v5" />
        <path d="M12 16h.01" />
      </svg>
    ),
  },
  {
    to: '/tasks',
    label: 'Project Tasks',
    module: 'tasks',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 6h11M9 12h11M9 18h11" />
        <circle cx="4" cy="6" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="4" cy="12" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="4" cy="18" r="1.4" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    to: '/skills',
    label: 'Skills & Fixes',
    module: 'skills',
    count: (ctx) => ctx.fixRequests.length,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l2.4 5 5.6.8-4 4 1 5.6-5-2.7-5 2.7 1-5.6-4-4 5.6-.8z" />
      </svg>
    ),
  },
  {
    to: '/intake',
    label: 'Intake Notes',
    module: 'intake',
    count: (ctx) => ctx.notes.length,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16v16H4z" />
        <path d="M8 9h8M8 13h5" />
      </svg>
    ),
  },
  {
    to: '/reports',
    label: 'Reports',
    module: 'reports',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19h16M7 16v-5M12 16V7M17 16v-9" />
      </svg>
    ),
  },
  {
    to: '/account',
    label: 'Account',
    module: 'account',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4.4 3.6-7 8-7s8 2.6 8 7" />
      </svg>
    ),
  },
  {
    to: '/users',
    label: 'Users',
    module: 'users',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="8" cy="8" r="3" />
        <circle cx="17" cy="9" r="2.6" />
        <path d="M2 20c0-3.3 2.9-6 6.5-6S15 16.7 15 20M14.5 14.7c2.6.4 5 2.3 5 5.3" />
      </svg>
    ),
  },
  {
    to: '/roles',
    label: 'Roles & Permissions',
    module: 'roles',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
        <path d="M9.5 12l2 2 3.5-3.5" />
      </svg>
    ),
  },
];

export function Sidebar() {
  const { user, setRole, logout } = useRole();
  const { canView } = usePermissions();
  const appData = useAppData();

  const items = NAV_ITEMS.filter((item) => canView(item.module, user.role));

  return (
    <aside className="th-sidebar">
      <div className="th-brand">
        <span className="th-brand-mark">TH</span>Team Hub
      </div>

      <div className="th-user-card">
        <div className="th-user-av">{user.initials}</div>
        <div className="th-user-info">
          <b>{user.name}</b>
          <Select
            className="th-switch-role"
            value={user.role}
            onChange={(e) => setRole(e.target.value as Role)}
            title="Switch demo role (dev affordance — a real login decides this once a backend exists)"
          >
            {DEMO_USERS.map((u) => (
              <option key={u.role} value={u.role}>
                {u.label}
              </option>
            ))}
          </Select>
        </div>
        <button className="th-logout" onClick={logout} title="Sign out">
          ⏻
        </button>
      </div>

      <div className="th-nav-label">Workspace</div>
      <nav>
        {items.map((item) => {
          const count = item.count ? item.count(appData) : undefined;
          return (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? 'active' : '')}>
              <span className="th-nav-ic">{item.icon}</span>
              {item.label}
              {count != null && count > 0 && <span className="th-nav-count">{count}</span>}
            </NavLink>
          );
        })}
      </nav>
      <div className="th-sidebar-spacer" />

      <div className="th-theme-box">
        <ThemeToggle />
      </div>
    </aside>
  );
}
