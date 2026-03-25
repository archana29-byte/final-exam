import create from 'zustand';
import { ChatMessage } from '@types/index';

interface ChatState {
  roomId: string | null;
  messages: ChatMessage[];
  isConnected: boolean;
  unreadCount: number;

  initializeChat: (roomId: string) => void;
  addMessage: (message: ChatMessage) => void;
  loadMessages: (roomId: string) => Promise<void>;
  sendMessage: (message: string, attachments?: string[]) => Promise<void>;
  markAsRead: () => void;
  clearChat: () => void;
  setConnected: (connected: boolean) => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
  roomId: null,
  messages: [],
  isConnected: false,
  unreadCount: 0,

  initializeChat: (roomId: string) => {
    set({ roomId });
    get().loadMessages(roomId);
  },

  addMessage: (message: ChatMessage) => {
    const messages = [...get().messages, message];
    const unreadCount = message.senderRole === 'ai' ? get().unreadCount + 1 : get().unreadCount;
    set({ messages, unreadCount });
  },

  loadMessages: async (roomId: string) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${import.meta.env.VITE_API_URL}/chat/rooms/${roomId}/messages`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        const messages = await response.json();
        set({ messages });
      }
    } catch (error) {
      console.error('Failed to load messages:', error);
    }
  },

  sendMessage: async (message: string, attachments?: string[]) => {
    try {
      const { roomId } = get();
      if (!roomId) return;

      const token = localStorage.getItem('token');
      const response = await fetch(`${import.meta.env.VITE_API_URL}/chat/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ roomId, message, attachments }),
      });

      if (response.ok) {
        const newMessage = await response.json();
        get().addMessage(newMessage);
      }
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  },

  markAsRead: () => {
    set({ unreadCount: 0 });
  },

  clearChat: () => {
    set({ roomId: null, messages: [], unreadCount: 0 });
  },

  setConnected: (connected: boolean) => {
    set({ isConnected: connected });
  },
}));
