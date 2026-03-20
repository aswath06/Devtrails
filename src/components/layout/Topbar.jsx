import { Menu } from 'lucide-react';
import NotificationBell from '../ui/NotificationBell';
import { useAuth } from '../../context/AuthContext';

export default function Topbar({ onMenuClick }) {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 glass border-b border-surface-200 dark:border-surface-700">
      <div className="flex items-center justify-between h-16 px-4 lg:px-8">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
          >
            <Menu size={20} className="text-surface-600 dark:text-surface-300" />
          </button>
          <div className="hidden sm:block">
            <h2 className="text-sm font-medium text-surface-500 dark:text-surface-400">
              Welcome back,
            </h2>
            <p className="text-sm font-semibold text-surface-900 dark:text-white">
              {user?.name || 'User'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <NotificationBell />
          <div className="flex items-center gap-3 pl-3 border-l border-surface-200 dark:border-surface-700">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-surface-900 dark:text-white leading-tight">
                {user?.name || 'User'}
              </p>
              <p className="text-xs text-surface-400">{user?.platform || 'Platform'}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
