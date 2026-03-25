import { io, Socket } from 'socket.io-client';
import { ChatMessage } from '@types/index';

class WebSocketService {
  private socket: Socket | null = null;
  private listeners: Map<string, Function[]> = new Map();

  connect(url: string = import.meta.env.VITE_WS_URL || 'http://localhost:5000') {
    if (this.socket?.connected) return;

    const token = localStorage.getItem('token');
    this.socket = io(url, {
      auth: { token },
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
    });

    this.socket.on('connect', () => {
      console.log('WebSocket connected');
      this.emit('connected');
    });

    this.socket.on('disconnect', () => {
      console.log('WebSocket disconnected');
      this.emit('disconnected');
    });

    this.socket.on('error', (error) => {
      console.error('WebSocket error:', error);
      this.emit('error', error);
    });

    this.socket.on('message', (message: ChatMessage) => {
      this.emit('message', message);
    });

    this.socket.on('suspicious-activity', (activity: any) => {
      this.emit('suspicious-activity', activity);
    });

    this.socket.on('notification', (notification: any) => {
      this.emit('notification', notification);
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  emit(event: string, data?: any) {
    this.listeners.get(event)?.forEach((callback) => callback(data));
  }

  on(event: string, callback: Function) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event)!.push(callback);

    if (this.socket) {
      this.socket.on(event, callback);
    }
  }

  off(event: string, callback?: Function) {
    if (callback) {
      const callbacks = this.listeners.get(event);
      if (callbacks) {
        const index = callbacks.indexOf(callback);
        if (index > -1) {
          callbacks.splice(index, 1);
        }
      }

      if (this.socket) {
        this.socket.off(event, callback as any);
      }
    } else {
      this.listeners.delete(event);
      if (this.socket) {
        this.socket.off(event);
      }
    }
  }

  // Chat operations
  joinExamRoom(examAttemptId: string) {
    this.socket?.emit('join-exam-room', { examAttemptId });
  }

  leaveExamRoom(examAttemptId: string) {
    this.socket?.emit('leave-exam-room', { examAttemptId });
  }

  sendMessage(roomId: string, message: ChatMessage) {
    this.socket?.emit('send-message', { roomId, message });
  }

  // Proctoring operations
  startProctoring(sessionId: string) {
    this.socket?.emit('start-proctoring', { sessionId });
  }

  sendActivity(sessionId: string, activity: any) {
    this.socket?.emit('activity', { sessionId, activity });
  }

  endProctoring(sessionId: string) {
    this.socket?.emit('end-proctoring', { sessionId });
  }

  // Real-time exam updates
  onExamUpdate(callback: Function) {
    this.on('exam-update', callback);
  }

  notifyExamUpdate(examId: string, data: any) {
    this.socket?.emit('exam-update', { examId, data });
  }

  isConnected(): boolean {
    return this.socket?.connected || false;
  }
}

export const wsService = new WebSocketService();
