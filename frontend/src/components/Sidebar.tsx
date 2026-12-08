import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { useRole } from '../theme/RoleProvider';
import { DEMO_USERS, type Role } from '../data/users';
import { ThemeToggle } from './ThemeToggle';
import './Sidebar.css';

const NAV_ITEMS: { to: string; label: string; count?: number; icon: ReactNode }[] = [
  {
    to: '/dashboard',
    label: 'Dashboard',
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
    to: '/my-work',
    label: 'My Work',
    count: 4,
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
    count: 12,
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
    count: 3,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l2.4 5 5.6.8-4 4 1 5.6-5-2.7-5 2.7 1-5.6-4-4 5.6-.8z" />
      </svg>
    ),
  },
  {
    to: '/intake',
    label: 'Intake Notes',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16v16H4z" />
        <path d="M8 9h8M8 13h5" />
      </svg>
    ),
  },
];

export function Sidebar() {
  const { user, setRole } = useRole();

  return (
    <aside className="th-sidebar">
      <div className="th-brand">
        <span className="th-brand-mark">TH</span>Team Hub
      </div>

      <div className="th-user-card">
        <div className="th-user-av">{user.initials}</div>
        <div className="th-user-info">
          <b>{user.name}</b>
          <select value={user.role} onChange={(e) => setRole(e.target.value as Role)}>
            {DEMO_USERS.map((u) => (
              <option key={u.role} value={u.role}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="th-nav-label">Workspace</div>
      <nav>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            <span className="th-nav-ic">{item.icon}</span>
            {item.label}
            {item.count != null && <span className="th-nav-count">{item.count}</span>}
          </NavLink>
        ))}
      </nav>
      <div className="th-sidebar-spacer" />

      <div className="th-theme-box">
        <ThemeToggle />
      </div>
    </aside>
  );
}
