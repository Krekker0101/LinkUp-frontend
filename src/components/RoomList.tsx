import React from 'react';
import { Room } from '../types';
import { clsx } from 'clsx';
import { Lock, Hash, Users } from 'lucide-react';

interface RoomListProps {
  rooms: Room[];
  currentRoom: Room | null;
  onRoomSelect: (room: Room) => void;
}

export const RoomList: React.FC<RoomListProps> = ({ 
  rooms, 
  currentRoom, 
  onRoomSelect 
}) => {
  if (rooms.length === 0) {
    return (
      <div className="p-4 text-center text-secondary-500">
        <p>No rooms available</p>
        <p className="text-sm mt-1">Create a room to get started</p>
      </div>
    );
  }

  return (
    <div className="p-2">
      {rooms.map((room) => (
        <RoomItem
          key={room.id}
          room={room}
          isActive={currentRoom?.id === room.id}
          onClick={() => onRoomSelect(room)}
        />
      ))}
    </div>
  );
};

interface RoomItemProps {
  room: Room;
  isActive: boolean;
  onClick: () => void;
}

const RoomItem: React.FC<RoomItemProps> = ({ room, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={clsx(
        'w-full flex items-center p-3 rounded-lg text-left transition-colors',
        isActive
          ? 'bg-primary-50 text-primary-700 border border-primary-200'
          : 'hover:bg-secondary-50 text-secondary-700'
      )}
    >
      {/* Room icon */}
      <div className={clsx(
        'w-10 h-10 rounded-lg flex items-center justify-center mr-3',
        isActive ? 'bg-primary-100' : 'bg-secondary-100'
      )}>
        {room.isPrivate ? (
          <Lock className={clsx(
            'w-5 h-5',
            isActive ? 'text-primary-600' : 'text-secondary-500'
          )} />
        ) : (
          <Hash className={clsx(
            'w-5 h-5',
            isActive ? 'text-primary-600' : 'text-secondary-500'
          )} />
        )}
      </div>

      {/* Room info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <h4 className={clsx(
            'font-medium truncate',
            isActive ? 'text-primary-900' : 'text-secondary-900'
          )}>
            {room.name}
          </h4>
          {room.unread && room.unread > 0 && (
            <span className="bg-error-500 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
              {room.unread > 99 ? '99+' : room.unread}
            </span>
          )}
        </div>
        <div className="flex items-center justify-between mt-1">
          <p className={clsx(
            'text-sm truncate',
            isActive ? 'text-primary-600' : 'text-secondary-500'
          )}>
            #{room.slug}
          </p>
          <div className="flex items-center text-xs text-secondary-400">
            <Users className="w-3 h-3 mr-1" />
            {/* This would be populated with actual member count */}
            <span>0</span>
          </div>
        </div>
      </div>
    </button>
  );
};
