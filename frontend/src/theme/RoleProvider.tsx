import { createContext, useContext, useState, type ReactNode } from 'react';
import { DEMO_USERS, type DemoUser, type Role } from '../data/users';

interface RoleContextValue {
  user: DemoUser;
  setRole: (role: Role) => void;
}

const RoleContext = createContext<RoleContextValue | null>(null);

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>('developer');
  const user = DEMO_USERS.find((u) => u.role === role) ?? DEMO_USERS[2];
  return <RoleContext.Provider value={{ user, setRole }}>{children}</RoleContext.Provider>;
}

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error('useRole must be used within a RoleProvider');
  return ctx;
}
