import React, { useEffect, useRef, useState } from 'react';
import { Message, Room, User } from '../types';
import { formatDistanceToNow } from 'date-fns';
import { Heart, ThumbsUp, Smile, MoreHorizontal, MessageSquare as IconMessageSquare } from 'lucide-react';
import { clsx } from 'clsx';
import { useAuthStore } from '../stores';

interface ChatMessagesProps {
  messages: Message[];
  currentRoom: Room;
}

export const ChatMessages: React.FC<ChatMessagesProps> = ({ 
  messages, 
  currentRoom 
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { user } = useAuthStore();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center bg-secondary-50">
        <div className="text-center">
          <div className="w-16 h-16 bg-secondary-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <IconMessageSquare className="w-8 h-8 text-secondary-400" />
          </div>
          <h3 className="text-lg font-medium text-secondary-900 mb-2">
            No messages yet
          </h3>
          <p className="text-secondary-500">
            Be the first to send a message in #{currentRoom.slug}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-4">
      {messages.map((message, index) => (
        <MessageItem
          key={message.id}
          message={message}
          isOwn={message.userId === user?.id}
          showAvatar={index === 0 || messages[index - 1].userId !== message.userId}
        />
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
};

interface MessageItemProps {
  message: Message;
  isOwn: boolean;
  showAvatar: boolean;
}

const MessageItem: React.FC<MessageItemProps> = ({ 
  message, 
  isOwn, 
  showAvatar 
}) => {
  const [showReactions, setShowReactions] = useState(false);

  const handleReaction = (reaction: string) => {
    // Handle reaction
    console.log('Adding reaction:', reaction);
    setShowReactions(false);
  };

  const commonReactions = [
    { emoji: '👍', label: 'Thumbs up' },
    { emoji: '❤️', label: 'Heart' },
    { emoji: '😂', label: 'Laugh' },
    { emoji: '😮', label: 'Surprised' },
    { emoji: '😢', label: 'Sad' },
    { emoji: '😡', label: 'Angry' },
  ];

  return (
    <div className={clsx(
      'flex',
      isOwn ? 'justify-end' : 'justify-start'
    )}>
      <div className={clsx(
        'flex max-w-xs lg:max-w-md',
        isOwn ? 'flex-row-reverse' : 'flex-row'
      )}>
        {/* Avatar */}
        {showAvatar && !isOwn && (
          <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mr-3 mt-1">
            <span className="text-primary-700 font-medium text-sm">
              {message.user?.name?.charAt(0).toUpperCase() || 'U'}
            </span>
          </div>
        )}

        {/* Message content */}
        <div className={clsx(
          'relative group',
          isOwn ? 'mr-3' : 'ml-3'
        )}>
          {/* Message bubble */}
          <div className={clsx(
            'px-4 py-2 rounded-2xl break-words',
            isOwn 
              ? 'bg-primary-600 text-white' 
              : 'bg-secondary-100 text-secondary-900'
          )}>
            {/* Message text */}
            <div className="text-sm">
              {message.text}
            </div>

            {/* Image */}
            {message.imageUrl && (
              <div className="mt-2">
                <img
                  src={message.imageUrl}
                  alt="Message attachment"
                  className="max-w-full h-auto rounded-lg"
                />
              </div>
            )}

            {/* Reactions */}
            {message.reactions && Object.keys(message.reactions).length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {Object.entries(message.reactions).map(([reaction, userIds]) => (
                  <button
                    key={reaction}
                    className={clsx(
                      'px-2 py-1 rounded-full text-xs flex items-center space-x-1',
                      isOwn 
                        ? 'bg-primary-500 text-white' 
                        : 'bg-secondary-200 text-secondary-700'
                    )}
                  >
                    <span>{reaction}</span>
                    <span>{userIds.length}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Message info */}
          <div className={clsx(
            'flex items-center mt-1 text-xs text-secondary-500',
            isOwn ? 'justify-end' : 'justify-start'
          )}>
            <span>
              {formatDistanceToNow(new Date(message.createdAt), { addSuffix: true })}
            </span>
            {isOwn && (
              <span className="ml-2 text-primary-500">✓</span>
            )}
          </div>

          {/* Reaction button */}
          <button
            onClick={() => setShowReactions(!showReactions)}
            className={clsx(
              'absolute -bottom-6 opacity-0 group-hover:opacity-100 transition-opacity',
              isOwn ? 'right-0' : 'left-0'
            )}
          >
            <div className="bg-white border border-secondary-200 rounded-full p-1 shadow-sm">
              <Smile className="w-4 h-4 text-secondary-500" />
            </div>
          </button>

          {/* Reactions popup */}
          {showReactions && (
            <div className={clsx(
              'absolute bottom-8 bg-white border border-secondary-200 rounded-lg shadow-lg p-2 flex space-x-1',
              isOwn ? 'right-0' : 'left-0'
            )}>
              {commonReactions.map((reaction) => (
                <button
                  key={reaction.emoji}
                  onClick={() => handleReaction(reaction.emoji)}
                  className="p-2 hover:bg-secondary-50 rounded-lg transition-colors"
                  title={reaction.label}
                >
                  <span className="text-lg">{reaction.emoji}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
