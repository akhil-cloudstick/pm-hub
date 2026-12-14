import { createContext, useContext, useState, type ReactNode } from 'react';
import { DEMO_USERS, type DemoUser, type Role } from '../data/users';

const STORAGE_KEY = 'team-hub-session-role';

interface RoleContextValue {
  user: DemoUser;
  isAuthenticated: boolean;
  setRole: (role: Role) => void;
  login: (role: Role) => void;
  logout: () => void;
}

const RoleContext = createContext<RoleContextValue | null>(null);

function readStoredRole(): Role | null {
  if (typeof window === 'undefined') return null;
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return (DEMO_USERS.find((u) => u.role === saved)?.role as Role | undefined) ?? null;
}

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<Role>(readStoredRole() ?? 'developer');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => readStoredRole() !== null);
  const user = DEMO_USERS.find((u) => u.role === role) ?? DEMO_USERS[2];

  function setRole(next: Role) {
    setRoleState(next);
    if (isAuthenticated) window.localStorage.setItem(STORAGE_KEY, next);
  }
  function login(next: Role) {
    setRoleState(next);
    setIsAuthenticated(true);
    window.localStorage.setItem(STORAGE_KEY, next);
  }
  function logout() {
    setIsAuthenticated(false);
    window.localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <RoleContext.Provider value={{ user, isAuthenticated, setRole, login, logout }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error('useRole must be used within a RoleProvider');
  return ctx;
}
