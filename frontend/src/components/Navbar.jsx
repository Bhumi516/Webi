import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/start-project', label: 'Start Project' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { user, logout, isAdmin, isClient } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <nav className="container-max flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary-600 to-accent-600">
            <span className="text-lg font-bold text-white">W</span>
          </div>
          <span className="text-xl font-bold text-slate-900">Webi</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition ${
                location.pathname === link.to
                  ? 'text-primary-600'
                  : 'text-slate-600 hover:text-primary-600'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              {isAdmin && (
                <Link to="/admin" className="btn-outline text-xs">
                  Admin Dashboard
                </Link>
              )}
              {isClient && (
                <Link to="/dashboard" className="btn-outline text-xs">
                  My Projects
                </Link>
              )}
              <button onClick={logout} className="text-sm text-slate-600 hover:text-slate-900">
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="btn-primary text-xs">
              Client Login
            </Link>
          )}
        </div>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm font-medium text-slate-700"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-4 border-t border-slate-200 pt-4">
            {user ? (
              <>
                {isAdmin && (
                  <Link to="/admin" onClick={() => setOpen(false)} className="block py-2 text-sm">
                    Admin Dashboard
                  </Link>
                )}
                {isClient && (
                  <Link to="/dashboard" onClick={() => setOpen(false)} className="block py-2 text-sm">
                    My Projects
                  </Link>
                )}
                <button onClick={() => { logout(); setOpen(false); }} className="py-2 text-sm text-slate-600">
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" onClick={() => setOpen(false)} className="btn-primary w-full text-center">
                Client Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
