import React from 'react';
import { Menu, Bell, Settings, User } from 'lucide-react';
import { User as UserType } from '../types';
import { useNotificationStore } from '../stores';

interface HeaderProps {
  user: UserType | null;
  onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ user, onMenuClick }) => {
  const { notifications, unreadCount } = useNotificationStore();

  return (
    <header className="bg-white border-b border-secondary-200 px-4 py-3">
      <div className="flex items-center justify-between">
        {/* Mobile menu button */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg text-secondary-500 hover:bg-secondary-100 hover:text-secondary-700"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Page title */}
        <div className="flex-1 lg:flex-none">
          <h1 className="text-lg font-semibold text-secondary-900">
            {getPageTitle()}
          </h1>
        </div>

        {/* Right side actions */}
        <div className="flex items-center space-x-2">
          {/* Notifications */}
          <button className="relative p-2 rounded-lg text-secondary-500 hover:bg-secondary-100 hover:text-secondary-700">
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-error-500 text-white text-xs rounded-full flex items-center justify-center">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          {/* Settings */}
          <button className="p-2 rounded-lg text-secondary-500 hover:bg-secondary-100 hover:text-secondary-700">
            <Settings className="w-5 h-5" />
          </button>

          {/* User menu */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                <span className="text-primary-700 font-medium text-sm">
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </span>
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-secondary-900">{user?.name}</p>
                <p className="text-xs text-secondary-500">@{user?.login}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

function getPageTitle(): string {
  const path = window.location.pathname;
  
  switch (path) {
    case '/chat':
      return 'Chat';
    case '/profile':
      return 'Profile';
    case '/admin':
      return 'Admin Panel';
    case '/achievements':
      return 'Achievements';
    case '/analytics':
      return 'Analytics';
    default:
      return 'LinkUp';
  }
}
