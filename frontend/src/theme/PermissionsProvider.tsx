import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Role } from '../data/users';
import { DEFAULT_PERMISSIONS, type ModuleKey, type PermissionMatrix } from '../data/permissions';

interface PermissionsContextValue {
  matrix: PermissionMatrix;
  canView: (moduleKey: ModuleKey, role: Role) => boolean;
  canEdit: (moduleKey: ModuleKey, role: Role) => boolean;
  setPermission: (moduleKey: ModuleKey, role: Role, field: 'view' | 'edit', value: boolean) => void;
}

const PermissionsContext = createContext<PermissionsContextValue | null>(null);

export function PermissionsProvider({ children }: { children: ReactNode }) {
  const [matrix, setMatrix] = useState<PermissionMatrix>(DEFAULT_PERMISSIONS);

  function canView(moduleKey: ModuleKey, role: Role) {
    return matrix[moduleKey]?.[role]?.view ?? false;
  }
  function canEdit(moduleKey: ModuleKey, role: Role) {
    return matrix[moduleKey]?.[role]?.edit ?? false;
  }
  function setPermission(moduleKey: ModuleKey, role: Role, field: 'view' | 'edit', value: boolean) {
    setMatrix((prev) => ({
      ...prev,
      [moduleKey]: {
        ...prev[moduleKey],
        [role]: {
          ...prev[moduleKey][role],
          [field]: value,
          // Editing requires viewing — turning edit on implies view on;
          // turning view off implies edit off. Keeps the matrix consistent
          // without needing a separate rule explained anywhere else.
          ...(field === 'edit' && value ? { view: true } : {}),
          ...(field === 'view' && !value ? { edit: false } : {}),
        },
      },
    }));
  }

  return (
    <PermissionsContext.Provider value={{ matrix, canView, canEdit, setPermission }}>
      {children}
    </PermissionsContext.Provider>
  );
}

export function usePermissions() {
  const ctx = useContext(PermissionsContext);
  if (!ctx) throw new Error('usePermissions must be used within a PermissionsProvider');
  return ctx;
}
