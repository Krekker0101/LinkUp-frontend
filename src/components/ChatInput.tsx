import React, { useState, useRef } from 'react';
import { Send, Smile, Paperclip, Image, Mic, MoreHorizontal } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import { useChatStore } from '../stores';
import { clsx } from 'clsx';
import toast from 'react-hot-toast';

interface ChatInputProps {
  onSendMessage: (text: string, type?: string, imageUrl?: string) => void;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage }) => {
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { currentRoom } = useChatStore();

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'],
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
    onDrop: async (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        try {
          // Handle file upload
          const file = acceptedFiles[0];
          console.log('Uploading file:', file);
          toast.success('File uploaded successfully');
        } catch (error) {
          toast.error('Failed to upload file');
        }
      }
    },
    onDropRejected: (fileRejections) => {
      fileRejections.forEach(({ errors }) => {
        errors.forEach((error) => {
          if (error.code === 'file-too-large') {
            toast.error('File is too large. Maximum size is 10MB.');
          } else if (error.code === 'file-invalid-type') {
            toast.error('Invalid file type. Only images are allowed.');
          }
        });
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && currentRoom) {
      onSendMessage(message.trim());
      setMessage('');
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    
    if (e.target.value.trim() && !isTyping) {
      setIsTyping(true);
      // Send typing indicator
    } else if (!e.target.value.trim() && isTyping) {
      setIsTyping(false);
      // Stop typing indicator
    }
  };

  const handleEmojiSelect = (emoji: string) => {
    setMessage(prev => prev + emoji);
    setShowEmojiPicker(false);
    textareaRef.current?.focus();
  };

  const handleImageUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        // Handle image upload
        console.log('Uploading image:', file);
        toast.success('Image uploaded successfully');
      }
    };
    input.click();
  };

  const handleVoiceRecord = () => {
    if (!isRecording) {
      setIsRecording(true);
      // Start voice recording
      toast.success('Voice recording started');
    } else {
      setIsRecording(false);
      // Stop voice recording
      toast.success('Voice recording stopped');
    }
  };

  const commonEmojis = [
    '😀', '😂', '😍', '🥰', '😎', '🤔', '😢', '😡',
    '👍', '👎', '❤️', '🔥', '💯', '🎉', '👏', '🙌',
    '😊', '😘', '😜', '🤗', '😴', '🤤', '😷', '🤒',
  ];

  if (!currentRoom) {
    return null;
  }

  return (
    <div className="bg-white border-t border-secondary-200 px-6 py-4">
      <form onSubmit={handleSubmit} className="relative">
        {/* Drag overlay */}
        {isDragActive && (
          <div className="absolute inset-0 bg-primary-50 border-2 border-dashed border-primary-300 rounded-lg flex items-center justify-center z-10">
            <div className="text-center">
              <Paperclip className="w-8 h-8 text-primary-500 mx-auto mb-2" />
              <p className="text-primary-700 font-medium">Drop image here to upload</p>
            </div>
          </div>
        )}

        <div className="flex items-end space-x-3">
          {/* Attachment button */}
          <div {...getRootProps()} className="flex-shrink-0">
            <input {...getInputProps()} />
            <button
              type="button"
              className="p-2 text-secondary-500 hover:text-secondary-700 hover:bg-secondary-100 rounded-lg transition-colors"
            >
              <Paperclip className="w-5 h-5" />
            </button>
          </div>

          {/* Message input */}
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              value={message}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder={`Message #${currentRoom.slug}`}
              className="w-full px-4 py-3 pr-12 border border-secondary-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              rows={1}
              style={{
                minHeight: '44px',
                maxHeight: '120px',
                height: 'auto',
              }}
              onInput={(e) => {
                const target = e.target as HTMLTextAreaElement;
                target.style.height = 'auto';
                target.style.height = Math.min(target.scrollHeight, 120) + 'px';
              }}
            />

            {/* Emoji button */}
            <button
              type="button"
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 text-secondary-500 hover:text-secondary-700 hover:bg-secondary-100 rounded transition-colors"
            >
              <Smile className="w-5 h-5" />
            </button>
          </div>

          {/* Action buttons */}
          <div className="flex items-center space-x-1">
            {/* Image upload */}
            <button
              type="button"
              onClick={handleImageUpload}
              className="p-2 text-secondary-500 hover:text-secondary-700 hover:bg-secondary-100 rounded-lg transition-colors"
            >
              <Image className="w-5 h-5" />
            </button>

            {/* Voice record */}
            <button
              type="button"
              onClick={handleVoiceRecord}
              className={clsx(
                'p-2 rounded-lg transition-colors',
                isRecording 
                  ? 'bg-error-100 text-error-600' 
                  : 'text-secondary-500 hover:text-secondary-700 hover:bg-secondary-100'
              )}
            >
              <Mic className="w-5 h-5" />
            </button>

            {/* Send button */}
            <button
              type="submit"
              disabled={!message.trim()}
              className="btn btn-primary btn-sm"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Emoji picker */}
        {showEmojiPicker && (
          <div className="absolute bottom-full left-0 mb-2 bg-white border border-secondary-200 rounded-lg shadow-lg p-3 z-20">
            <div className="grid grid-cols-8 gap-1">
              {commonEmojis.map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => handleEmojiSelect(emoji)}
                  className="p-2 hover:bg-secondary-50 rounded-lg transition-colors text-lg"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Typing indicator */}
        {isTyping && (
          <div className="absolute -top-8 left-0 text-xs text-secondary-500">
            <span className="flex items-center">
              <span className="animate-pulse">●</span>
              <span className="ml-1">Typing...</span>
            </span>
          </div>
        )}
      </form>
    </div>
  );
};
