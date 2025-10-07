import React from 'react';
import { Shield, Users, BarChart3, Settings } from 'lucide-react';

export const AdminPage: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-secondary-900">Admin Panel</h1>
        <p className="text-secondary-600">Manage users, roles, and system settings</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Stats Cards */}
        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-primary-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-secondary-600">Total Users</p>
                <p className="text-2xl font-bold text-secondary-900">1,234</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-success-100 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-success-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-secondary-600">Active Users</p>
                <p className="text-2xl font-bold text-secondary-900">856</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-warning-100 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-warning-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-secondary-600">Moderators</p>
                <p className="text-2xl font-bold text-secondary-900">12</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-error-100 rounded-lg flex items-center justify-center">
                <Settings className="w-6 h-6 text-error-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-secondary-600">Reports</p>
                <p className="text-2xl font-bold text-secondary-900">3</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Management */}
        <div className="card">
          <div className="card-header">
            <h2 className="text-lg font-semibold text-secondary-900">User Management</h2>
          </div>
          <div className="card-body">
            <p className="text-secondary-600 mb-4">Manage user accounts and permissions</p>
            <div className="space-y-3">
              <button className="w-full btn btn-primary">
                View All Users
              </button>
              <button className="w-full btn btn-secondary">
                Manage Roles
              </button>
              <button className="w-full btn btn-secondary">
                User Reports
              </button>
            </div>
          </div>
        </div>

        {/* System Settings */}
        <div className="card">
          <div className="card-header">
            <h2 className="text-lg font-semibold text-secondary-900">System Settings</h2>
          </div>
          <div className="card-body">
            <p className="text-secondary-600 mb-4">Configure system-wide settings</p>
            <div className="space-y-3">
              <button className="w-full btn btn-primary">
                General Settings
              </button>
              <button className="w-full btn btn-secondary">
                Security Settings
              </button>
              <button className="w-full btn btn-secondary">
                Backup & Restore
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
