import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';
import { AppShell } from './components/AppShell';
import { useRole } from './theme/RoleProvider';
import { Login } from './pages/login/Login';
import { StickyNote } from './pages/stickyNote/StickyNote';
import { Dashboard } from './pages/dashboard/Dashboard';
import { MyWork } from './pages/myWork/MyWork';
import { BugList } from './pages/bugs/BugList';
import { ProjectTasks } from './pages/tasks/ProjectTasks';
import { SkillsAndFixes } from './pages/skills/SkillsAndFixes';
import { IntakeNotes } from './pages/intake/IntakeNotes';
import { Projects } from './pages/projects/Projects';
import { Members } from './pages/members/Members';
import { Reports } from './pages/reports/Reports';
import { Users } from './pages/users/Users';
import { RolesAndPermissions } from './pages/roles/RolesAndPermissions';
import { Account } from './pages/account/Account';

function RequireAuth({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useRole();
  const location = useLocation();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return <>{children}</>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/sticky-note" element={<StickyNote />} />

      <Route
        element={
          <RequireAuth>
            <AppShell />
          </RequireAuth>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/members" element={<Members />} />
        <Route path="/my-work" element={<MyWork />} />
        <Route path="/bugs" element={<BugList />} />
        <Route path="/tasks" element={<ProjectTasks />} />
        <Route path="/skills" element={<SkillsAndFixes />} />
        <Route path="/intake" element={<IntakeNotes />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/account" element={<Account />} />
        <Route path="/users" element={<Users />} />
        <Route path="/roles" element={<RolesAndPermissions />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
}
