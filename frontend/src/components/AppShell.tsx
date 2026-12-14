import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { QuickCapture } from './QuickCapture';
import { useRole } from '../theme/RoleProvider';
import { DEMO_USERS } from '../data/users';
import './AppShell.css';

export function AppShell() {
  const { user } = useRole();
  const roleLabel = DEMO_USERS.find((u) => u.role === user.role)?.label ?? user.role;

  return (
    <div className="th-app-outer">
      <div className="th-app">
        <Sidebar />
        <div className="th-content">
          <div className="th-page">
            <Outlet />
          </div>
          <QuickCapture />
        </div>
      </div>
      <div className="th-statusbar">
        <span>
          <span className="dot" />
          Signed in as {user.name} · {roleLabel}
        </span>
        <span className="sep">|</span>
        <span>Mock data · no backend connected</span>
      </div>
    </div>
  );
}
