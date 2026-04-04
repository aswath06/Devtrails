import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Shield,
  FileText,
  BarChart3,
  User,
  LogOut,
  Sun,
  Moon,
  Zap,
  X,
  ShieldAlert,
  Radio,
  PieChart,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', role: 'user' },
  { to: '/plans', icon: Shield, label: 'Insurance Plans', role: 'user' },
  { to: '/claims', icon: FileText, label: 'Claims', role: 'user' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics', role: 'user' },
  { to: '/trigger-sim', icon: Radio, label: 'Trigger Simulation', role: 'user' },
  { to: '/profile', icon: User, label: 'Profile' }, // Shared
];

const adminItems = [
  { to: '/admin-dashboard', icon: PieChart, label: 'Insurer Dashboard' },
  { to: '/admin-management', icon: ShieldAlert, label: 'Admin Management' },
  { to: '/fraud', icon: ShieldAlert, label: 'Fraud Detection' },
];

export default function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth();
  const { darkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const filteredNavItems = navItems.filter(item => !item.role || item.role === user?.role);

  return (
    <>
      {/* Overlay for mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-72 glass border-r border-surface-200 dark:border-surface-700 z-50 transition-transform duration-300 lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full p-5">
          {/* Logo */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg shadow-primary-500/30">
                <Zap size={20} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-surface-900 dark:text-white">
                  Gig<span className="text-gradient">Shield</span>
                </h1>
                <p className="text-[10px] text-surface-400 uppercase tracking-widest">AI Insurance</p>
              </div>
            </div>
            <button onClick={onClose} className="lg:hidden p-1.5 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800">
              <X size={18} className="text-surface-500" />
            </button>
          </div>

          {/* Nav links */}
          <nav className="flex-1 space-y-1 overflow-y-auto shadow-inner-transparent">
            {user?.role === 'user' && filteredNavItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) =>
                  isActive ? 'nav-link-active' : 'nav-link'
                }
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </NavLink>
            ))}

            {/* Admin section */}
            {user?.role === 'admin' && (
              <div className="space-y-1">
                <p className="px-4 mb-2 text-[10px] font-bold uppercase tracking-widest text-surface-400">Admin Panel</p>
                {adminItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={onClose}
                    className={({ isActive }) =>
                      isActive ? 'nav-link-active' : 'nav-link'
                    }
                  >
                    <item.icon size={20} />
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </div>
            )}
          </nav>

          {/* Bottom actions */}
          <div className="space-y-2 pt-4 border-t border-surface-200 dark:border-surface-700">
            <button
              onClick={toggleTheme}
              className="nav-link w-full"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
            <button
              onClick={handleLogout}
              className="nav-link w-full text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
