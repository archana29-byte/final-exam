import create from 'zustand';

interface UIState {
  sidebarOpen: boolean;
  chatOpen: boolean;
  notesOpen: boolean;
  reviewPanelOpen: boolean;
  fullscreen: boolean;
  showCalculator: boolean;
  notifications: string[];
  theme: 'light' | 'dark';

  toggleSidebar: () => void;
  toggleChat: () => void;
  toggleNotes: () => void;
  toggleReviewPanel: () => void;
  setFullscreen: (fullscreen: boolean) => void;
  toggleCalculator: () => void;
  addNotification: (message: string) => void;
  removeNotification: (index: number) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  resetUI: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  chatOpen: false,
  notesOpen: false,
  reviewPanelOpen: true,
  fullscreen: false,
  showCalculator: false,
  notifications: [],
  theme: 'light',

  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  toggleChat: () => set((state) => ({ chatOpen: !state.chatOpen })),
  toggleNotes: () => set((state) => ({ notesOpen: !state.notesOpen })),
  toggleReviewPanel: () => set((state) => ({ reviewPanelOpen: !state.reviewPanelOpen })),
  setFullscreen: (fullscreen: boolean) => set({ fullscreen }),
  toggleCalculator: () => set((state) => ({ showCalculator: !state.showCalculator })),

  addNotification: (message: string) => {
    set((state) => ({ notifications: [...state.notifications, message] }));
    setTimeout(() => {
      set((state) => ({ notifications: state.notifications.slice(1) }));
    }, 5000);
  },

  removeNotification: (index: number) => {
    set((state) => ({
      notifications: state.notifications.filter((_, i) => i !== index),
    }));
  },

  setTheme: (theme: 'light' | 'dark') => {
    localStorage.setItem('theme', theme);
    set({ theme });
  },

  resetUI: () => {
    set({
      sidebarOpen: true,
      chatOpen: false,
      notesOpen: false,
      reviewPanelOpen: true,
      fullscreen: false,
      showCalculator: false,
      notifications: [],
    });
  },
}));
