import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Code2, Moon, Sun, LogOut, Bell } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";

const navClass = ({ isActive }) =>
  `px-3 py-2 rounded-full text-sm font-medium transition ${
    isActive
      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
      : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
  }`;

export default function Navbar({ notifications = [], onOpenNotifications = () => {} }) {
  const { darkMode, setDarkMode } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-white shadow-soft">
            <Code2 size={22} />
          </div>
          <div>
            <div className="text-lg font-semibold text-slate-900 dark:text-white">BuildSpace</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Developer collaboration hub</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          <NavLink to="/" className={navClass}>Dashboard</NavLink>
          <NavLink to="/opportunities" className={navClass}>Opportunities</NavLink>
          <NavLink to="/profile" className={navClass}>Profile</NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenNotifications}
            className="relative rounded-full border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Bell size={18} />
            {notifications.filter((n) => !n.read).length > 0 && (
              <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-rose-500" />
            )}
          </button>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="rounded-full border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {user ? (
            <div className="hidden items-center gap-3 sm:flex">
              <div className="text-right">
                <div className="text-sm font-semibold text-slate-900 dark:text-white">{user.name}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 capitalize">{user.role}</div>
              </div>
              <button
                onClick={() => {
                  logout();
                  navigate("/");
                }}
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 dark:bg-white dark:text-slate-900"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/auth" className="rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
                Sign in
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
