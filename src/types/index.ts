// API Types
export interface User {
  id: number;
  login: string;
  name: string;
  avatarUrl?: string;
  online: boolean;
  lastSeen?: string;
}

export interface Room {
  id: number;
  slug: string;
  name: string;
  isPrivate: boolean;
  ownerId: number;
  unread?: number;
}

export interface Message {
  id: number;
  roomId: number;
  userId: number;
  type: 'text' | 'image' | 'system' | 'poll';
  text: string;
  imageUrl?: string;
  createdAt: string;
  reactions?: Record<string, number[]>;
  user?: User;
}

export interface Reaction {
  id: number;
  messageId: number;
  userId: number;
  reaction: string;
}

export interface RoomMember {
  id: number;
  roomId: number;
  userId: number;
  lastReadAt?: string;
}

// Auth Types
export interface LoginRequest {
  login: string;
  password: string;
}

export interface RegisterRequest {
  login: string;
  password: string;
  name: string;
  avatarUrl?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

// Extended Types
export interface Role {
  id: number;
  name: string;
  description: string;
  permissions: string[];
  isDefault: boolean;
}

export interface UserRole {
  id: number;
  userId: number;
  roleId: number;
  roomId?: number;
  grantedBy: number;
  expiresAt?: string;
}

export interface TwoFactorAuth {
  id: number;
  userId: number;
  secret: string;
  enabled: boolean;
  backupCodes: string[];
  lastUsed?: string;
}

export interface Analytics {
  id: number;
  userId: number;
  messagesSent: number;
  timeSpent: number;
  lastActive: string;
  loginCount: number;
  filesUploaded: number;
  roomsJoined: number;
}

export interface AdminDashboard {
  totalUsers: number;
  activeUsers: number;
  messagesToday: number;
  roomsCount: number;
  filesUploaded: number;
  storageUsed: number;
  lastUpdated: string;
}

export interface Poll {
  id: number;
  messageId: number;
  question: string;
  options: string[];
  votes: Record<string, number[]>;
  expiresAt?: string;
  multipleChoice: boolean;
  anonymous: boolean;
  totalVotes: number;
}

export interface PollVote {
  id: number;
  pollId: number;
  userId: number;
  option: string;
}

export interface Mention {
  id: number;
  messageId: number;
  userId: number;
  mentionedBy: number;
  read: boolean;
  createdAt: string;
}

export interface Achievement {
  id: number;
  name: string;
  description: string;
  icon: string;
  points: number;
  category: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  condition: Record<string, any>;
  enabled: boolean;
}

export interface UserAchievement {
  id: number;
  userId: number;
  achievementId: number;
  progress: number;
  completed: boolean;
  completedAt?: string;
  achievement?: Achievement;
}

export interface UserLevel {
  id: number;
  userId: number;
  level: number;
  experience: number;
  badges: string[];
  title: string;
  nextLevelXp: number;
}

export interface FileStorage {
  id: number;
  userId: number;
  roomId?: number;
  filename: string;
  originalName: string;
  size: number;
  mimeType: string;
  storageType: string;
  url: string;
  thumbnail?: string;
  hash: string;
  tags: string[];
  isPublic: boolean;
  downloadCount: number;
}

export interface NotificationSettings {
  id: number;
  userId: number;
  emailEnabled: boolean;
  pushEnabled: boolean;
  mentionOnly: boolean;
  quietHours: string;
  keywords: string[];
  roomSettings: Record<number, RoomNotificationSettings>;
}

export interface RoomNotificationSettings {
  roomId: number;
  muted: boolean;
  mentionOnly: boolean;
  keywords: string[];
}

export interface AIAssistant {
  id: number;
  roomId: number;
  name: string;
  personality: string;
  commands: string[];
  enabled: boolean;
  model: string;
  apiKey: string;
  settings: Record<string, any>;
}

export interface ContentModeration {
  id: number;
  messageId: number;
  toxicityScore: number;
  categories: string[];
  action: 'warn' | 'delete' | 'mute';
  reviewed: boolean;
  reviewedBy?: number;
  reviewNote?: string;
}

export interface GitHubIntegration {
  id: number;
  userId: number;
  accessToken: string;
  refreshToken: string;
  repositories: string[];
  notifications: boolean;
  webhookSecret: string;
  lastSync?: string;
}

export interface CalendarEvent {
  id: number;
  roomId: number;
  userId: number;
  title: string;
  description: string;
  startTime: string;
  endTime: string;
  attendees: number[];
  location: string;
  recurring: boolean;
  recurrenceRule: string;
}

export interface MusicRoom {
  id: number;
  roomId: number;
  currentSong: string;
  queue: string[];
  playing: boolean;
  volume: number;
  dj?: number;
  playlist: MusicTrack[];
}

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  duration: number;
  url: string;
  thumbnail: string;
}

export interface ChatGame {
  id: number;
  roomId: number;
  type: 'trivia' | 'word' | 'drawing' | 'quiz';
  players: number[];
  status: 'waiting' | 'playing' | 'finished';
  score: Record<number, number>;
  settings: Record<string, any>;
  winner?: number;
  endedAt?: string;
}

export interface PushSubscription {
  id: number;
  userId: number;
  endpoint: string;
  keys: Record<string, string>;
  deviceInfo: string;
  active: boolean;
  lastUsed?: string;
}

// WebSocket Types
export interface WebSocketEvent {
  type: string;
  payload: any;
}

export interface TypingEvent {
  userId: number;
  roomId: number;
}

export interface MessageEvent {
  id: number;
  roomId: number;
  userId: number;
  type: string;
  text: string;
  imageUrl?: string;
  createdAt: string;
}

export interface ReactionEvent {
  messageId: number;
  userId: number;
  reaction: string;
}

export interface PresenceEvent {
  userId: number;
  online: boolean;
  lastSeen?: string;
}

export interface PollEvent {
  pollId: number;
  votes: Record<string, number[]>;
  totalVotes: number;
}

// UI Types
export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export interface DropdownItem {
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  divider?: boolean;
}

export interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  content: React.ReactNode;
  badge?: number;
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  itemsPerPage?: number;
  totalItems?: number;
}

// Form Types
export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'textarea' | 'select' | 'checkbox' | 'file';
  placeholder?: string;
  required?: boolean;
  options?: { value: string; label: string }[];
  validation?: {
    min?: number;
    max?: number;
    pattern?: RegExp;
    message?: string;
  };
}

export interface FormData {
  [key: string]: any;
}

// Theme Types
export interface Theme {
  mode: 'light' | 'dark';
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  border: string;
  error: string;
  warning: string;
  success: string;
  info: string;
}

// Store Types
export interface AppState {
  user: User | null;
  token: string | null;
  rooms: Room[];
  currentRoom: Room | null;
  messages: Message[];
  users: User[];
  notifications: Notification[];
  theme: Theme;
  isLoading: boolean;
  error: string | null;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface ChatState {
  rooms: Room[];
  currentRoom: Room | null;
  messages: Message[];
  users: User[];
  typingUsers: number[];
  isLoading: boolean;
  error: string | null;
}

export interface NotificationState {
  notifications: Notification[];
  settings: NotificationSettings | null;
  unreadCount: number;
}

// API Response Types
export interface ApiResponse<T = any> {
  data: T;
  message?: string;
  success: boolean;
}

export interface ApiError {
  error: string;
  code?: number;
  details?: any;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Utility Types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
// Avoid conflict with built-in Required<T> utility type
export type MakeRequired<T, K extends keyof T> = T & {
  [P in K]-?: T[P];
};
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// Event Types
export type EventHandler<T = any> = (data: T) => void;
export type EventMap = {
  'user:login': User;
  'user:logout': void;
  'room:join': Room;
  'room:leave': Room;
  'message:new': Message;
  'message:edit': Message;
  'message:delete': { messageId: number; roomId: number };
  'reaction:add': ReactionEvent;
  'reaction:remove': ReactionEvent;
  'typing:start': TypingEvent;
  'typing:stop': TypingEvent;
  'presence:update': PresenceEvent;
  'poll:created': Poll;
  'poll:updated': PollEvent;
  'mention:new': Mention;
  'achievement:unlocked': UserAchievement;
  'notification:new': Notification;
};
