import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  MessageSquare, 
  User, 
  Settings, 
  Shield, 
  Trophy, 
  BarChart3, 
  LogOut,
  Plus,
  Search,
  Bell
} from 'lucide-react';
import { useAuthStore, useNotificationStore } from '../stores';
import { clsx } from 'clsx';

interface SidebarProps {
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onClose }) => {
  const location = useLocation();
  const { logout, user } = useAuthStore();
  const { unreadCount } = useNotificationStore();

  const navigation = [
    { name: 'Chat', href: '/chat', icon: MessageSquare },
    { name: 'Profile', href: '/profile', icon: User },
    { name: 'Achievements', href: '/achievements', icon: Trophy },
    { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  ];

  const adminNavigation = [
    { name: 'Admin Panel', href: '/admin', icon: Shield },
  ];

  const isCurrentPath = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    onClose();
  };

  return (
    <div className="flex flex-col h-full bg-white border-r border-secondary-200">
      {/* Logo */}
      <div className="flex items-center px-6 py-4 border-b border-secondary-200">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-white" />
          </div>
          <span className="ml-3 text-xl font-bold text-secondary-900">LinkUp</span>
        </div>
      </div>

      {/* User Info */}
      <div className="px-6 py-4 border-b border-secondary-200">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
            <span className="text-primary-700 font-medium">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </span>
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-secondary-900">{user?.name}</p>
            <p className="text-xs text-secondary-500">@{user?.login}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4 space-y-1">
        {/* Main Navigation */}
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = isCurrentPath(item.href);
          
          return (
            <Link
              key={item.name}
              to={item.href}
              onClick={onClose}
              className={clsx(
                'group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                isActive
                  ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-600'
                  : 'text-secondary-700 hover:bg-secondary-50 hover:text-secondary-900'
              )}
            >
              <Icon className={clsx(
                'mr-3 h-5 w-5 flex-shrink-0',
                isActive ? 'text-primary-500' : 'text-secondary-400 group-hover:text-secondary-500'
              )} />
              {item.name}
              {item.name === 'Chat' && unreadCount > 0 && (
                <span className="ml-auto bg-error-500 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                  {unreadCount}
                </span>
              )}
            </Link>
          );
        })}

        {/* Admin Navigation */}
        {user && (user as any).role === 'admin' && (
          <>
            <div className="pt-4 mt-4 border-t border-secondary-200">
              <p className="px-3 text-xs font-semibold text-secondary-500 uppercase tracking-wider">
                Administration
              </p>
            </div>
            {adminNavigation.map((item) => {
              const Icon = item.icon;
              const isActive = isCurrentPath(item.href);
              
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={onClose}
                  className={clsx(
                    'group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                    isActive
                      ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-600'
                      : 'text-secondary-700 hover:bg-secondary-50 hover:text-secondary-900'
                  )}
                >
                  <Icon className={clsx(
                    'mr-3 h-5 w-5 flex-shrink-0',
                    isActive ? 'text-primary-500' : 'text-secondary-400 group-hover:text-secondary-500'
                  )} />
                  {item.name}
                </Link>
              );
            })}
          </>
        )}
      </nav>

      {/* Bottom Actions */}
      <div className="px-4 py-4 border-t border-secondary-200 space-y-2">
        {/* Quick Actions */}
        <div className="flex space-x-2">
          <button className="flex-1 btn btn-primary btn-sm">
            <Plus className="w-4 h-4 mr-2" />
            New Room
          </button>
          <button className="btn btn-secondary btn-sm">
            <Search className="w-4 h-4" />
          </button>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center px-3 py-2 text-sm font-medium text-secondary-700 rounded-lg hover:bg-secondary-50 hover:text-secondary-900 transition-colors"
        >
          <LogOut className="mr-3 h-5 w-5 text-secondary-400" />
          Logout
        </button>
      </div>
    </div>
  );
};
