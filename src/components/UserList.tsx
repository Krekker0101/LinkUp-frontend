import React from 'react';
import { User } from '../types';
import { clsx } from 'clsx';
import { Users, Crown, Shield } from 'lucide-react';

interface UserListProps {
  users: User[];
}

export const UserList: React.FC<UserListProps> = ({ users }) => {
  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-secondary-900">Members</h3>
        <div className="flex items-center text-sm text-secondary-500">
          <Users className="w-4 h-4 mr-1" />
          {users.length}
        </div>
      </div>

      <div className="space-y-2">
        {users.map((user) => (
          <UserItem key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
};

interface UserItemProps {
  user: User;
}

const UserItem: React.FC<UserItemProps> = ({ user }) => {
  return (
    <div className="flex items-center p-2 rounded-lg hover:bg-secondary-50 transition-colors">
      {/* Avatar */}
      <div className="relative">
        <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
          <span className="text-primary-700 font-medium text-sm">
            {user.name?.charAt(0).toUpperCase() || 'U'}
          </span>
        </div>
        {/* Online indicator */}
        <div className={clsx(
          'absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white',
          user.online ? 'bg-success-500' : 'bg-secondary-400'
        )} />
      </div>

      {/* User info */}
      <div className="ml-3 flex-1 min-w-0">
        <div className="flex items-center">
          <p className="text-sm font-medium text-secondary-900 truncate">
            {user.name}
          </p>
          {/* Role indicator */}
          {(user as any).role === 'admin' && (
            <Crown className="w-4 h-4 text-warning-500 ml-1" />
          )}
          {(user as any).role === 'moderator' && (
            <Shield className="w-4 h-4 text-primary-500 ml-1" />
          )}
        </div>
        <p className="text-xs text-secondary-500 truncate">
          @{user.login}
        </p>
      </div>

      {/* Status */}
      <div className="text-xs text-secondary-400">
        {user.online ? 'Online' : 'Offline'}
      </div>
    </div>
  );
};
