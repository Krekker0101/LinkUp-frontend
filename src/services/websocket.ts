import { WebSocketEvent, Message, ReactionEvent, TypingEvent, PresenceEvent, PollEvent } from '../types';

type EventHandler<T = any> = (data: T) => void;

class WebSocketService {
  private ws: WebSocket | null = null;
  private url: string;
  private token: string | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectInterval = 1000;
  private eventHandlers: Map<string, EventHandler[]> = new Map();
  private isConnecting = false;

  constructor(baseURL: string = 'ws://localhost:8080') {
    this.url = baseURL;
  }

  setToken(token: string | null) {
    this.token = token;
  }

  connect(roomId: number): Promise<void> {
    if (this.isConnecting || (this.ws && this.ws.readyState === WebSocket.OPEN)) {
      return Promise.resolve();
    }

    this.isConnecting = true;

    return new Promise((resolve, reject) => {
      try {
        const wsUrl = `${this.url}/ws/rooms/${roomId}${this.token ? `?token=${this.token}` : ''}`;
        this.ws = new WebSocket(wsUrl);

        this.ws.onopen = () => {
          console.log('WebSocket connected');
          this.isConnecting = false;
          this.reconnectAttempts = 0;
          resolve();
        };

        this.ws.onmessage = (event) => {
          try {
            const data: WebSocketEvent = JSON.parse(event.data);
            this.handleMessage(data);
          } catch (error) {
            console.error('Error parsing WebSocket message:', error);
          }
        };

        this.ws.onclose = (event) => {
          console.log('WebSocket disconnected:', event.code, event.reason);
          this.isConnecting = false;
          this.ws = null;

          if (event.code !== 1000 && this.reconnectAttempts < this.maxReconnectAttempts) {
            this.scheduleReconnect(roomId);
          }
        };

        this.ws.onerror = (error) => {
          console.error('WebSocket error:', error);
          this.isConnecting = false;
          // If we hit an error before open, close and try reconnecting like onclose
          try {
            this.ws?.close();
          } catch (_) {}
          if (this.reconnectAttempts < this.maxReconnectAttempts) {
            this.scheduleReconnect(roomId);
          }
          // Do not reject here to avoid unhandled promise rejections in callers
        };
      } catch (error) {
        this.isConnecting = false;
        reject(error);
      }
    });
  }

  private scheduleReconnect(roomId: number) {
    this.reconnectAttempts++;
    const delay = this.reconnectInterval * Math.pow(2, this.reconnectAttempts - 1);
    
    console.log(`Reconnecting in ${delay}ms (attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
    
    setTimeout(() => {
      this.connect(roomId).catch(console.error);
    }, delay);
  }

  private handleMessage(data: WebSocketEvent) {
    const handlers = this.eventHandlers.get(data.type) || [];
    handlers.forEach(handler => {
      try {
        handler(data.payload);
      } catch (error) {
        console.error(`Error in event handler for ${data.type}:`, error);
      }
    });
  }

  disconnect() {
    if (this.ws) {
      this.ws.close(1000, 'Client disconnect');
      this.ws = null;
    }
  }

  // Event handling
  on<T = any>(eventType: string, handler: EventHandler<T>) {
    if (!this.eventHandlers.has(eventType)) {
      this.eventHandlers.set(eventType, []);
    }
    this.eventHandlers.get(eventType)!.push(handler);

    // Return unsubscribe function
    return () => {
      const handlers = this.eventHandlers.get(eventType);
      if (handlers) {
        const index = handlers.indexOf(handler);
        if (index > -1) {
          handlers.splice(index, 1);
        }
      }
    };
  }

  off(eventType: string, handler: EventHandler) {
    const handlers = this.eventHandlers.get(eventType);
    if (handlers) {
      const index = handlers.indexOf(handler);
      if (index > -1) {
        handlers.splice(index, 1);
      }
    }
  }

  // Send messages
  send(eventType: string, payload: any) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      const message: WebSocketEvent = { type: eventType, payload };
      this.ws.send(JSON.stringify(message));
    } else {
      console.warn('WebSocket is not connected');
    }
  }

  // Convenience methods
  sendMessage(type: string, text: string, imageUrl?: string) {
    this.send('message', { type, text, imageUrl });
  }

  sendTyping() {
    this.send('typing', {});
  }

  stopTyping() {
    this.send('typing_stop', {});
  }

  // Event-specific methods
  onMessage(handler: EventHandler<Message>) {
    return this.on<Message>('message', handler);
  }

  onReaction(handler: EventHandler<ReactionEvent>) {
    return this.on<ReactionEvent>('reaction', handler);
  }

  onReactionRemoved(handler: EventHandler<ReactionEvent>) {
    return this.on<ReactionEvent>('reaction_removed', handler);
  }

  onTyping(handler: EventHandler<TypingEvent>) {
    return this.on<TypingEvent>('typing', handler);
  }

  onPresenceJoin(handler: EventHandler<{ userId: number }>) {
    return this.on<{ userId: number }>('presence_join', handler);
  }

  onPresenceLeave(handler: EventHandler<{ userId: number }>) {
    return this.on<{ userId: number }>('presence_leave', handler);
  }

  onPresenceUpdate(handler: EventHandler<PresenceEvent>) {
    return this.on<PresenceEvent>('presence_update', handler);
  }

  onPollCreated(handler: EventHandler<PollEvent>) {
    return this.on<PollEvent>('poll_created', handler);
  }

  onPollUpdated(handler: EventHandler<PollEvent>) {
    return this.on<PollEvent>('poll_updated', handler);
  }

  onMention(handler: EventHandler<{ messageId: number; userId: number; mentionedBy: number }>) {
    return this.on<{ messageId: number; userId: number; mentionedBy: number }>('mention', handler);
  }

  onAchievement(handler: EventHandler<{ userId: number; achievementId: number; achievement: any }>) {
    return this.on<{ userId: number; achievementId: number; achievement: any }>('achievement_unlocked', handler);
  }

  onNotification(handler: EventHandler<{ type: string; title: string; message: string }>) {
    return this.on<{ type: string; title: string; message: string }>('notification', handler);
  }

  // Connection status
  isConnected(): boolean {
    return this.ws !== null && this.ws.readyState === WebSocket.OPEN;
  }

  getReadyState(): number {
    return this.ws ? this.ws.readyState : WebSocket.CLOSED;
  }

  // Typing indicator management
  private typingTimeout: NodeJS.Timeout | null = null;

  startTyping() {
    this.sendTyping();
    
    if (this.typingTimeout) {
      clearTimeout(this.typingTimeout);
    }
    
    this.typingTimeout = setTimeout(() => {
      this.stopTyping();
    }, 3000);
  }

  stopTypingIndicator() {
    if (this.typingTimeout) {
      clearTimeout(this.typingTimeout);
      this.typingTimeout = null;
    }
    this.stopTyping();
  }
}

// Create singleton instance
const wsService = new WebSocketService();

export default wsService;
