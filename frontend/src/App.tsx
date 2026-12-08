import { Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { Dashboard } from './pages/dashboard/Dashboard';
import { MyWork } from './pages/myWork/MyWork';
import { BugList } from './pages/bugs/BugList';
import { ProjectTasks } from './pages/tasks/ProjectTasks';
import { SkillsAndFixes } from './pages/skills/SkillsAndFixes';
import { IntakeNotes } from './pages/intake/IntakeNotes';

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/my-work" element={<MyWork />} />
        <Route path="/bugs" element={<BugList />} />
        <Route path="/tasks" element={<ProjectTasks />} />
        <Route path="/skills" element={<SkillsAndFixes />} />
        <Route path="/intake" element={<IntakeNotes />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
}
