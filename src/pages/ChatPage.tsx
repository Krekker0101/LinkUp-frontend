import React, { useState, useEffect, useRef } from 'react';
import { useChatStore } from '../stores';
import { RoomList } from '../components/RoomList';
import { ChatMessages } from '../components/ChatMessages';
import { ChatInput } from '../components/ChatInput';
import { UserList } from '../components/UserList';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Plus, Users, Settings } from 'lucide-react';
import { CreateRoomModal } from '../components/CreateRoomModal';

export const ChatPage: React.FC = () => {
  const [showCreateRoom, setShowCreateRoom] = useState(false);
  const [showUserList, setShowUserList] = useState(false);
  const { 
    rooms, 
    currentRoom, 
    messages, 
    users, 
    isLoading, 
    loadRooms, 
    setCurrentRoom 
  } = useChatStore();

  useEffect(() => {
    loadRooms();
  }, [loadRooms]);

  if (isLoading && rooms.length === 0) {
    return (
      <div className="h-full flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="h-full flex">
      {/* Sidebar with rooms */}
      <div className="w-80 bg-white border-r border-secondary-200 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-secondary-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-secondary-900">Rooms</h2>
            <button
              onClick={() => setShowCreateRoom(true)}
              className="btn btn-primary btn-sm"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Room
            </button>
          </div>
        </div>

        {/* Room list */}
        <div className="flex-1 overflow-y-auto">
          <RoomList 
            rooms={rooms}
            currentRoom={currentRoom}
            onRoomSelect={setCurrentRoom}
          />
        </div>
      </div>

      {/* Main chat area */}
      <div className="flex-1 flex flex-col">
        {currentRoom ? (
          <>
            {/* Chat header */}
            <div className="bg-white border-b border-secondary-200 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                  <span className="text-primary-700 font-medium">
                    {currentRoom.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-secondary-900">
                    {currentRoom.name}
                  </h3>
                  <p className="text-sm text-secondary-500">
                    {currentRoom.isPrivate ? 'Private room' : 'Public room'}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setShowUserList(!showUserList)}
                  className="btn btn-secondary btn-sm"
                >
                  <Users className="w-4 h-4 mr-2" />
                  {users.length} members
                </button>
                <button className="btn btn-ghost btn-sm">
                  <Settings className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chat messages */}
            <div className="flex-1 flex">
              <div className="flex-1 flex flex-col">
                <ChatMessages 
                  messages={messages}
                  currentRoom={currentRoom}
                />
                <ChatInput 
                  onSendMessage={(text, type, imageUrl) => {
                    // Handle sending message
                    console.log('Sending message:', text, type, imageUrl);
                  }}
                />
              </div>

              {/* User list sidebar */}
              {showUserList && (
                <div className="w-64 bg-secondary-50 border-l border-secondary-200">
                  <UserList users={users} />
                </div>
              )}
            </div>
          </>
        ) : (
          /* No room selected */
          <div className="flex-1 flex items-center justify-center bg-secondary-50">
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus className="w-8 h-8 text-secondary-400" />
              </div>
              <h3 className="text-lg font-medium text-secondary-900 mb-2">
                Select a room to start chatting
              </h3>
              <p className="text-secondary-500 mb-6">
                Choose a room from the sidebar or create a new one
              </p>
              <button
                onClick={() => setShowCreateRoom(true)}
                className="btn btn-primary"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Room
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Create Room Modal */}
      <CreateRoomModal
        isOpen={showCreateRoom}
        onClose={() => setShowCreateRoom(false)}
      />
    </div>
  );
};
