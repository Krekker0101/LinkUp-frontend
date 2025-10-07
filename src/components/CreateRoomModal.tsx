import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { X, Lock, Hash } from 'lucide-react';
import { useChatStore } from '../stores';
import { Modal } from './Modal';
import toast from 'react-hot-toast';

interface CreateRoomModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CreateRoomForm {
  name: string;
  slug: string;
  isPrivate: boolean;
}

export const CreateRoomModal: React.FC<CreateRoomModalProps> = ({ 
  isOpen, 
  onClose 
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const { createRoom } = useChatStore();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm<CreateRoomForm>({
    defaultValues: {
      name: '',
      slug: '',
      isPrivate: false,
    },
  });

  const isPrivate = watch('isPrivate');

  const onSubmit = async (data: CreateRoomForm) => {
    setIsLoading(true);
    try {
      await createRoom({
        name: data.name,
        slug: data.slug,
        isPrivate: data.isPrivate,
      });
      toast.success('Room created successfully!');
      reset();
      onClose();
    } catch (error: any) {
      toast.error(error.error || 'Failed to create room');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Create New Room">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Room name */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-secondary-700">
            Room Name *
          </label>
          <input
            {...register('name', { 
              required: 'Room name is required',
              minLength: { value: 2, message: 'Name must be at least 2 characters' },
              maxLength: { value: 50, message: 'Name must be less than 50 characters' }
            })}
            type="text"
            className="mt-1 input"
            placeholder="Enter room name"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-error-600">{errors.name.message}</p>
          )}
        </div>

        {/* Room slug */}
        <div>
          <label htmlFor="slug" className="block text-sm font-medium text-secondary-700">
            Room Slug *
          </label>
          <div className="mt-1 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="text-secondary-500 text-sm">#</span>
            </div>
            <input
              {...register('slug', { 
                required: 'Room slug is required',
                minLength: { value: 2, message: 'Slug must be at least 2 characters' },
                maxLength: { value: 20, message: 'Slug must be less than 20 characters' },
                pattern: {
                  value: /^[a-z0-9-]+$/,
                  message: 'Slug can only contain lowercase letters, numbers, and hyphens'
                }
              })}
              type="text"
              className="input pl-8"
              placeholder="room-slug"
            />
          </div>
          {errors.slug && (
            <p className="mt-1 text-sm text-error-600">{errors.slug.message}</p>
          )}
          <p className="mt-1 text-xs text-secondary-500">
            This will be the room's URL identifier
          </p>
        </div>

        {/* Privacy setting */}
        <div>
          <label className="flex items-center">
            <input
              {...register('isPrivate')}
              type="checkbox"
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-secondary-300 rounded"
            />
            <span className="ml-2 text-sm text-secondary-700">
              Make this a private room
            </span>
          </label>
          <p className="mt-1 text-xs text-secondary-500">
            Private rooms require an invitation to join
          </p>
        </div>

        {/* Room preview */}
        <div className="bg-secondary-50 rounded-lg p-4">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center mr-3">
              {isPrivate ? (
                <Lock className="w-4 h-4 text-primary-600" />
              ) : (
                <Hash className="w-4 h-4 text-primary-600" />
              )}
            </div>
            <div>
              <p className="text-sm font-medium text-secondary-900">
                {watch('name') || 'Room Name'}
              </p>
              <p className="text-xs text-secondary-500">
                #{watch('slug') || 'room-slug'}
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-3 pt-4">
          <button
            type="button"
            onClick={handleClose}
            className="btn btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="btn btn-primary"
          >
            {isLoading ? 'Creating...' : 'Create Room'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
