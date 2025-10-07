import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { User, Room, Message, Notification, Theme, AuthState, ChatState, NotificationState, NotificationSettings } from '../types';
import apiClient from '../services/api';
import wsService from '../services/websocket';

// Auth Store
interface AuthStore extends AuthState {
  login: (credentials: { login: string; password: string }) => Promise<void>;
  register: (userData: { login: string; password: string; name: string; avatarUrl?: string }) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => Promise<void>;
  setup2FA: () => Promise<{ secret: string; backupCodes: string[]; qrCode: string }>;
  verify2FA: (code: string) => Promise<void>;
  getCurrentUser: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (credentials) => {
        set({ isLoading: true, error: null });
        try {
          const response = await apiClient.login(credentials);
          set({
            user: response.user,
            token: response.token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
          wsService.setToken(response.token);
        } catch (error: any) {
          set({
            isLoading: false,
            error: error.error || 'Login failed',
          });
          throw error;
        }
      },

      register: async (userData) => {
        set({ isLoading: true, error: null });
        try {
          const response = await apiClient.register(userData);
          set({
            user: response.user,
            token: response.token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
          wsService.setToken(response.token);
        } catch (error: any) {
          set({
            isLoading: false,
            error: error.error || 'Registration failed',
          });
          throw error;
        }
      },

      logout: () => {
        apiClient.clearToken();
        wsService.disconnect();
        wsService.setToken(null);
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
          error: null,
        });
      },

      updateProfile: async (data) => {
        set({ isLoading: true, error: null });
        try {
          const updatedUser = await apiClient.updateProfile(data);
          set({
            user: updatedUser,
            isLoading: false,
            error: null,
          });
        } catch (error: any) {
          set({
            isLoading: false,
            error: error.error || 'Profile update failed',
          });
          throw error;
        }
      },

      setup2FA: async () => {
        set({ isLoading: true, error: null });
        try {
          const result = await apiClient.setup2FA();
          set({ isLoading: false, error: null });
          return result;
        } catch (error: any) {
          set({
            isLoading: false,
            error: error.error || '2FA setup failed',
          });
          throw error;
        }
      },

      verify2FA: async (code) => {
        set({ isLoading: true, error: null });
        try {
          await apiClient.verify2FA(code);
          set({ isLoading: false, error: null });
        } catch (error: any) {
          set({
            isLoading: false,
            error: error.error || '2FA verification failed',
          });
          throw error;
        }
      },

      getCurrentUser: async () => {
        set({ isLoading: true, error: null });
        try {
          const token = apiClient.getToken();
          if (token) {
            wsService.setToken(token);
          }
          const user = await apiClient.getCurrentUser();
          set({ user, isAuthenticated: true, isLoading: false, error: null });
        } catch (error: any) {
          set({ isLoading: false, isAuthenticated: false, error: error.error || 'Failed to load current user' });
        }
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

// Chat Store
interface ChatStore extends ChatState {
  loadRooms: () => Promise<void>;
  createRoom: (data: { slug: string; name: string; isPrivate: boolean }) => Promise<void>;
  joinRoom: (roomId: number) => Promise<void>;
  leaveRoom: (roomId: number) => Promise<void>;
  setCurrentRoom: (room: Room | null) => void;
  loadMessages: (roomId: number) => Promise<void>;
  sendMessage: (text: string, type?: string, imageUrl?: string) => Promise<void>;
  addReaction: (messageId: number, reaction: string) => Promise<void>;
  removeReaction: (messageId: number, reaction: string) => Promise<void>;
  loadRoomMembers: (roomId: number) => Promise<void>;
  searchMessages: (query: string, roomId?: number) => Promise<Message[]>;
  createPoll: (data: { question: string; options: string[]; multipleChoice?: boolean; anonymous?: boolean; expiresAt?: string }) => Promise<void>;
  votePoll: (pollId: number, option: string) => Promise<void>;
}

export const useChatStore = create<ChatStore>((set, get) => ({
  rooms: [],
  currentRoom: null,
  messages: [],
  users: [],
  typingUsers: [],
  isLoading: false,
  error: null,

  loadRooms: async () => {
    set({ isLoading: true, error: null });
    try {
      const rooms = await apiClient.getRooms();
      set({ rooms, isLoading: false, error: null });
    } catch (error: any) {
      set({
        isLoading: false,
        error: error.error || 'Failed to load rooms',
      });
    }
  },

  createRoom: async (data) => {
    set({ isLoading: true, error: null });
    try {
      const newRoom = await apiClient.createRoom(data);
      set((state) => ({
        rooms: [...state.rooms, newRoom],
        isLoading: false,
        error: null,
      }));
    } catch (error: any) {
      set({
        isLoading: false,
        error: error.error || 'Failed to create room',
      });
      throw error;
    }
  },

  joinRoom: async (roomId) => {
    try {
      await apiClient.joinRoom(roomId);
      await get().loadRooms(); // Refresh rooms list
    } catch (error: any) {
      set({ error: error.error || 'Failed to join room' });
      throw error;
    }
  },

  leaveRoom: async (roomId) => {
    try {
      await apiClient.leaveRoom(roomId);
      await get().loadRooms(); // Refresh rooms list
      
      // If leaving current room, clear it
      const { currentRoom } = get();
      if (currentRoom?.id === roomId) {
        set({ currentRoom: null, messages: [] });
        wsService.disconnect();
      }
    } catch (error: any) {
      set({ error: error.error || 'Failed to leave room' });
      throw error;
    }
  },

  setCurrentRoom: (room) => {
    const { currentRoom } = get();
    
    // Disconnect from current room
    if (currentRoom) {
      wsService.disconnect();
    }
    
    set({ currentRoom: room, messages: [], typingUsers: [] });
    
    // Connect to new room
    if (room) {
      get().loadMessages(room.id);
      get().loadRoomMembers(room.id);
      wsService.connect(room.id).catch((err) => {
        console.error('WebSocket connect failed:', err);
      });
    }
  },

  loadMessages: async (roomId) => {
    set({ isLoading: true, error: null });
    try {
      const messages = await apiClient.getRoomHistory(roomId);
      set({ messages, isLoading: false, error: null });
    } catch (error: any) {
      set({
        isLoading: false,
        error: error.error || 'Failed to load messages',
      });
    }
  },

  sendMessage: async (text, type = 'text', imageUrl) => {
    const { currentRoom } = get();
    if (!currentRoom) return;

    try {
      const message = await apiClient.sendMessage(currentRoom.id, { type, text, imageUrl });
      set((state) => ({
        messages: [...state.messages, message],
      }));
    } catch (error: any) {
      set({ error: error.error || 'Failed to send message' });
      throw error;
    }
  },

  addReaction: async (messageId, reaction) => {
    try {
      await apiClient.addReaction(messageId, reaction);
    } catch (error: any) {
      set({ error: error.error || 'Failed to add reaction' });
      throw error;
    }
  },

  removeReaction: async (messageId, reaction) => {
    try {
      await apiClient.removeReaction(messageId, reaction);
    } catch (error: any) {
      set({ error: error.error || 'Failed to remove reaction' });
      throw error;
    }
  },

  loadRoomMembers: async (roomId) => {
    try {
      const members = await apiClient.getRoomMembers(roomId);
      set({ users: members });
    } catch (error: any) {
      set({ error: error.error || 'Failed to load room members' });
    }
  },

  searchMessages: async (query, roomId) => {
    try {
      return await apiClient.searchMessages(query, roomId);
    } catch (error: any) {
      set({ error: error.error || 'Search failed' });
      return [];
    }
  },

  createPoll: async (data) => {
    const { currentRoom } = get();
    if (!currentRoom) return;

    try {
      await apiClient.createPoll(currentRoom.id, data);
    } catch (error: any) {
      set({ error: error.error || 'Failed to create poll' });
      throw error;
    }
  },

  votePoll: async (pollId, option) => {
    try {
      await apiClient.votePoll(pollId, option);
    } catch (error: any) {
      set({ error: error.error || 'Failed to vote' });
      throw error;
    }
  },
}));

// Notification Store
interface NotificationStore extends NotificationState {
  addNotification: (notification: Omit<Notification, 'id'>) => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;
  loadSettings: () => Promise<void>;
  updateSettings: (settings: Partial<NotificationSettings>) => Promise<void>;
  loadMentions: () => Promise<void>;
  markMentionRead: (mentionId: number) => Promise<void>;
}

export const useNotificationStore = create<NotificationStore>((set, get) => ({
  notifications: [],
  settings: null,
  unreadCount: 0,

  addNotification: (notification) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newNotification = { ...notification, id };
    
    set((state) => ({
      notifications: [...state.notifications, newNotification],
      unreadCount: state.unreadCount + 1,
    }));

    // Auto-remove notification after duration
    if (notification.duration !== 0) {
      setTimeout(() => {
        get().removeNotification(id);
      }, notification.duration || 5000);
    }
  },

  removeNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.filter(n => n.id !== id),
      unreadCount: Math.max(0, state.unreadCount - 1),
    }));
  },

  clearNotifications: () => {
    set({ notifications: [], unreadCount: 0 });
  },

  loadSettings: async () => {
    try {
      const settings = await apiClient.getNotificationSettings();
      set({ settings });
    } catch (error: any) {
      console.error('Failed to load notification settings:', error);
    }
  },

  updateSettings: async (newSettings) => {
    try {
      const settings = await apiClient.updateNotificationSettings(newSettings);
      set({ settings });
    } catch (error: any) {
      console.error('Failed to update notification settings:', error);
      throw error;
    }
  },

  loadMentions: async () => {
    try {
      const mentions = await apiClient.getMentions();
      // Process mentions and create notifications
      mentions.forEach(mention => {
        if (!mention.read) {
          get().addNotification({
            type: 'info',
            title: 'New Mention',
            message: `You were mentioned in a message`,
            duration: 0,
          });
        }
      });
    } catch (error: any) {
      console.error('Failed to load mentions:', error);
    }
  },

  markMentionRead: async (mentionId) => {
    try {
      await apiClient.markMentionRead(mentionId);
    } catch (error: any) {
      console.error('Failed to mark mention as read:', error);
    }
  },
}));

// Theme Store
interface ThemeStore {
  theme: Theme;
  setTheme: (theme: Partial<Theme>) => void;
  toggleDarkMode: () => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set, get) => ({
      theme: {
        mode: 'light',
        primary: '#3b82f6',
        secondary: '#64748b',
        accent: '#8b5cf6',
        background: '#ffffff',
        surface: '#f8fafc',
        text: '#0f172a',
        textSecondary: '#64748b',
        border: '#e2e8f0',
        error: '#ef4444',
        warning: '#f59e0b',
        success: '#22c55e',
        info: '#3b82f6',
      },

      setTheme: (newTheme) => {
        set((state) => ({
          theme: { ...state.theme, ...newTheme },
        }));
      },

      toggleDarkMode: () => {
        set((state) => ({
          theme: {
            ...state.theme,
            mode: state.theme.mode === 'light' ? 'dark' : 'light',
          },
        }));
      },
    }),
    {
      name: 'theme-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// Initialize WebSocket event handlers
wsService.onMessage((message) => {
  useChatStore.setState((state) => ({
    messages: [...state.messages, message],
  }));
});

wsService.onTyping((data) => {
  useChatStore.setState((state) => ({
    typingUsers: [...state.typingUsers.filter(id => id !== data.userId), data.userId],
  }));
});

wsService.onPresenceUpdate((data) => {
  // Update user online status
  useChatStore.setState((state) => ({
    users: state.users.map(user => 
      user.id === data.userId 
        ? { ...user, online: data.online, lastSeen: data.lastSeen }
        : user
    ),
  }));
});

wsService.onMention((data) => {
  useNotificationStore.getState().addNotification({
    type: 'info',
    title: 'New Mention',
    message: 'You were mentioned in a message',
    duration: 0,
  });
});

wsService.onAchievement((data) => {
  useNotificationStore.getState().addNotification({
    type: 'success',
    title: 'Achievement Unlocked!',
    message: `You earned the "${data.achievement.name}" achievement`,
    duration: 5000,
  });
});
