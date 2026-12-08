import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import './AppShell.css';

export function AppShell() {
  return (
    <div className="th-app">
      <Sidebar />
      <div className="th-content">
        <div className="th-page">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
