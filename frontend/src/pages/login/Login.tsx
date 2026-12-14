import { useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useRole } from '../../theme/RoleProvider';
import { DEMO_USERS, type Role } from '../../data/users';
import { DEFAULT_ROUTE_BY_ROLE } from '../../data/permissions';
import { Button } from '../../components/Button';
import './Login.css';

export function Login() {
  const { isAuthenticated, login } = useRole();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [picked, setPicked] = useState<Role>('developer');

  if (isAuthenticated) {
    const from = (location.state as { from?: string } | null)?.from;
    return <Navigate to={from ?? DEFAULT_ROUTE_BY_ROLE[picked]} replace />;
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    login(picked);
  }

  return (
    <div className="th-login-screen">
      <form className="th-login-card" onSubmit={submit}>
        <div className="th-login-brand">
          <span className="th-brand-mark">TH</span>Team Hub
        </div>
        <p className="th-login-sub">Sign in to continue. This is a mock login for the demo build — any email/password works.</p>

        <label className="th-login-field">
          <span>Email</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@cloudstick.io" />
        </label>
        <label className="th-login-field">
          <span>Password</span>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
        </label>

        <div className="th-login-divider">or sign in as a demo user</div>

        <div className="th-login-roles">
          {DEMO_USERS.map((u) => (
            <button
              type="button"
              key={u.role}
              className={`th-login-role ${picked === u.role ? 'active' : ''}`}
              onClick={() => setPicked(u.role)}
            >
              <span className="th-login-role-av">{u.initials}</span>
              <span>
                <b>{u.name}</b>
                <em>{u.label}</em>
              </span>
            </button>
          ))}
        </div>

        <Button variant="primary" type="submit">
          Sign in as {DEMO_USERS.find((u) => u.role === picked)?.label}
        </Button>
      </form>
    </div>
  );
}
