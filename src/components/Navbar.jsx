import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const toggleDarkMode = () => {
  const root = document.documentElement;
  const isDark = root.classList.contains('dark');
  if (isDark) {
    root.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  } else {
    root.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  }
};

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="border-b border-slate-800 bg-slate-900/70 backdrop-blur sticky top-0 z-10">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/" className="font-semibold text-lg">
          HabitQuest
        </Link>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleDarkMode}
            className="px-3 py-1 rounded-full text-xs border border-slate-600 hover:border-slate-300"
          >
            Dark Mode
          </button>
          {user ? (
            <>
              <span className="hidden sm:inline text-sm text-slate-300">
                {user.name} · Lv {user.level} · {user.totalPoints} pts
              </span>
              <button
                onClick={handleLogout}
                className="px-3 py-1 rounded-full text-xs bg-rose-600 hover:bg-rose-500"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              {location.pathname !== '/login' && (
                <Link
                  to="/login"
                  className="px-3 py-1 rounded-full text-xs border border-slate-600 hover:border-slate-300"
                >
                  Login
                </Link>
              )}
              {location.pathname !== '/register' && (
                <Link
                  to="/register"
                  className="px-3 py-1 rounded-full text-xs bg-emerald-600 hover:bg-emerald-500"
                >
                  Sign up
                </Link>
              )}
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
