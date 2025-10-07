import React from 'react';
import { User, Settings, Shield, Bell } from 'lucide-react';
import { useAuthStore } from '../stores';

export const ProfilePage: React.FC = () => {
  const { user } = useAuthStore();

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-secondary-900">Profile</h1>
        <p className="text-secondary-600">Manage your account settings and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Info */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="card-header">
              <h2 className="text-lg font-semibold text-secondary-900">Profile Information</h2>
            </div>
            <div className="card-body">
              <div className="flex items-center space-x-6">
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-primary-700 font-medium text-2xl">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-secondary-900">{user?.name}</h3>
                  <p className="text-secondary-600">@{user?.login}</p>
                  <p className="text-sm text-secondary-500 mt-1">
                    Member since {new Date().toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <div className="card">
            <div className="card-header">
              <h2 className="text-lg font-semibold text-secondary-900">Quick Actions</h2>
            </div>
            <div className="card-body space-y-3">
              <button className="w-full btn btn-secondary">
                <Settings className="w-4 h-4 mr-2" />
                Account Settings
              </button>
              <button className="w-full btn btn-secondary">
                <Shield className="w-4 h-4 mr-2" />
                Security Settings
              </button>
              <button className="w-full btn btn-secondary">
                <Bell className="w-4 h-4 mr-2" />
                Notifications
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
