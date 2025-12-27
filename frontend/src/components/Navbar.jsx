import { NavLink, useNavigate } from 'react-router-dom';
import { setAuthToken } from '../services/api.js';

const links = [
  { to: '/kanban', label: 'Dashboard' },
  { to: '/requests/new', label: 'Create Request' },
  { to: '/equipment', label: 'Equipment' },
  { to: '/calendar', label: 'Calendar' },
  { to: '/teams', label: 'Teams' },
  { to: '/overview', label: 'Overview' },
];

export default function Navbar() {
  const navigate = useNavigate();
  const hasToken = typeof window !== 'undefined' ? Boolean(localStorage.getItem('authToken')) : false;

  const handleLogout = () => {
    setAuthToken(null);
    navigate('/login');
  };

  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-ink text-white flex items-center justify-center text-sm font-semibold shadow-sm">
            GG
          </div>
          <div>
            <p className="text-sm text-slate-500">GearGuard</p>
            <p className="text-base font-semibold text-ink">Maintenance Tracker</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <nav className="flex items-center gap-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `px-3 py-1.5 rounded-lg border text-slate-700 transition ${isActive ? 'border-ink text-ink bg-slate-100' : 'border-slate-200 hover:bg-slate-100'}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          {hasToken ? (
            <button onClick={handleLogout} className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100">Logout</button>
          ) : (
            <NavLink to="/login" className="px-3 py-1.5 rounded-lg bg-ink text-white hover:bg-slate-900">Login</NavLink>
          )}
        </div>
      </div>
    </header>
  );
}
