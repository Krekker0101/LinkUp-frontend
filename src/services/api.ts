import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios';
import { 
  AuthResponse, 
  LoginRequest, 
  RegisterRequest, 
  User, 
  Room, 
  Message, 
  Poll, 
  Mention, 
  Achievement, 
  UserLevel, 
  Analytics, 
  AdminDashboard,
  FileStorage,
  NotificationSettings,
  ApiResponse,
  ApiError
} from '../types';

class ApiClient {
  private client: AxiosInstance;
  private token: string | null = null;

  constructor(baseURL: string = 'http://localhost:8080') {
    this.client = axios.create({
      baseURL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      (config) => {
        if (this.token) {
          config.headers.Authorization = `Bearer ${this.token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response: AxiosResponse) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          this.clearToken();
          window.dispatchEvent(new CustomEvent('auth:logout'));
        }
        return Promise.reject(this.handleError(error));
      }
    );
  }

  private handleError(error: AxiosError): ApiError {
    const response = error.response;
    if (response?.data) {
      return response.data as ApiError;
    }
    return {
      error: error.message || 'An unexpected error occurred',
      code: response?.status,
    };
  }

  setToken(token: string | null) {
    this.token = token;
    if (token) {
      localStorage.setItem('auth_token', token);
    } else {
      localStorage.removeItem('auth_token');
    }
  }

  getToken(): string | null {
    return this.token || localStorage.getItem('auth_token');
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('auth_token');
  }

  // Auth API
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>('/login', credentials);
    this.setToken(response.data.token);
    return response.data;
  }

  async register(userData: RegisterRequest): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>('/register', userData);
    this.setToken(response.data.token);
    return response.data;
  }

  async getCurrentUser(): Promise<User> {
    const response = await this.client.get<User>('/user/me');
    return response.data;
  }

  async updateProfile(data: Partial<User>): Promise<User> {
    const response = await this.client.put<User>('/user/me', data);
    return response.data;
  }

  // 2FA API
  async setup2FA(): Promise<{ secret: string; backupCodes: string[]; qrCode: string }> {
    const response = await this.client.post('/auth/2fa/setup');
    return response.data;
  }

  async verify2FA(code: string): Promise<{ ok: boolean }> {
    const response = await this.client.post('/auth/2fa/verify', { code });
    return response.data;
  }

  // Rooms API
  async getRooms(): Promise<Room[]> {
    const response = await this.client.get<Room[]>('/rooms');
    return response.data;
  }

  async createRoom(data: { slug: string; name: string; isPrivate: boolean }): Promise<Room> {
    const response = await this.client.post<Room>('/rooms', data);
    return response.data;
  }

  async joinRoom(roomId: number): Promise<{ ok: boolean }> {
    const response = await this.client.post(`/rooms/${roomId}/join`);
    return response.data;
  }

  async leaveRoom(roomId: number): Promise<{ ok: boolean }> {
    const response = await this.client.post(`/rooms/${roomId}/leave`);
    return response.data;
  }

  async getRoomMembers(roomId: number): Promise<User[]> {
    const response = await this.client.get<User[]>(`/rooms/${roomId}/users`);
    return response.data;
  }

  async getRoomHistory(roomId: number, limit: number = 50, offset: number = 0): Promise<Message[]> {
    const response = await this.client.get<Message[]>(`/rooms/${roomId}/history`, {
      params: { limit, offset },
    });
    return response.data;
  }

  // Messages API
  async sendMessage(roomId: number, data: { type?: string; text: string; imageUrl?: string }): Promise<Message> {
    const response = await this.client.post<Message>(`/rooms/${roomId}/messages`, data);
    return response.data;
  }

  async addReaction(messageId: number, reaction: string): Promise<{ ok: boolean }> {
    const response = await this.client.post(`/messages/${messageId}/reactions`, { reaction });
    return response.data;
  }

  async removeReaction(messageId: number, reaction: string): Promise<{ ok: boolean }> {
    const response = await this.client.delete(`/messages/${messageId}/reactions/${reaction}`);
    return response.data;
  }

  // Polls API
  async createPoll(roomId: number, data: {
    question: string;
    options: string[];
    multipleChoice?: boolean;
    anonymous?: boolean;
    expiresAt?: string;
  }): Promise<Poll> {
    const response = await this.client.post<Poll>(`/rooms/${roomId}/polls`, data);
    return response.data;
  }

  async votePoll(pollId: number, option: string): Promise<{ ok: boolean }> {
    const response = await this.client.post(`/polls/${pollId}/vote`, { option });
    return response.data;
  }

  // Mentions API
  async getMentions(limit: number = 20, offset: number = 0): Promise<Mention[]> {
    const response = await this.client.get<Mention[]>('/mentions', {
      params: { limit, offset },
    });
    return response.data;
  }

  async markMentionRead(mentionId: number): Promise<{ ok: boolean }> {
    const response = await this.client.post(`/mentions/${mentionId}/read`);
    return response.data;
  }

  // Achievements API
  async getAchievements(): Promise<Achievement[]> {
    const response = await this.client.get<Achievement[]>('/achievements');
    return response.data;
  }

  async getUserLevel(): Promise<UserLevel> {
    const response = await this.client.get<UserLevel>('/level');
    return response.data;
  }

  // Analytics API
  async getUserAnalytics(): Promise<Analytics> {
    const response = await this.client.get<Analytics>('/analytics/me');
    return response.data;
  }

  // Admin API
  async getAdminDashboard(): Promise<AdminDashboard> {
    const response = await this.client.get<AdminDashboard>('/admin/dashboard');
    return response.data;
  }

  async getRoles(): Promise<any[]> {
    const response = await this.client.get('/admin/roles');
    return response.data;
  }

  async createRole(data: { name: string; description: string; permissions: string[]; isDefault?: boolean }): Promise<any> {
    const response = await this.client.post('/admin/roles', data);
    return response.data;
  }

  async assignRole(data: { userId: number; roleId: number; roomId?: number; expiresAt?: string }): Promise<{ ok: boolean }> {
    const response = await this.client.post('/admin/assign-role', data);
    return response.data;
  }

  // File Upload API
  async uploadFile(file: File): Promise<FileStorage> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await this.client.post<FileStorage>('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }

  // Search API
  async searchMessages(query: string, roomId?: number, limit: number = 20, offset: number = 0): Promise<Message[]> {
    const response = await this.client.get<Message[]>('/search', {
      params: { q: query, room_id: roomId, limit, offset },
    });
    return response.data;
  }

  // Notification Settings API
  async getNotificationSettings(): Promise<NotificationSettings> {
    const response = await this.client.get<NotificationSettings>('/notifications/settings');
    return response.data;
  }

  async updateNotificationSettings(data: Partial<NotificationSettings>): Promise<NotificationSettings> {
    const response = await this.client.put<NotificationSettings>('/notifications/settings', data);
    return response.data;
  }

  // Health Check
  async healthCheck(): Promise<{ ok: boolean; time: string }> {
    const response = await this.client.get('/health');
    return response.data;
  }
}

// Create singleton instance
const apiClient = new ApiClient();

// Initialize token from localStorage
const savedToken = localStorage.getItem('auth_token');
if (savedToken) {
  apiClient.setToken(savedToken);
}

export default apiClient;
