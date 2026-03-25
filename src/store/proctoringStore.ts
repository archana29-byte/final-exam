import create from 'zustand';
import { SuspiciousActivity, ProctoringSession } from '@types/index';

interface ProctoringState {
  session: ProctoringSession | null;
  isRecording: boolean;
  suspiciousActivities: SuspiciousActivity[];
  faceDetected: boolean;
  windowBlurred: boolean;
  tabSwitches: number;

  startProctoringSession: (examAttemptId: string) => Promise<void>;
  endProctoringSession: () => Promise<void>;
  addSuspiciousActivity: (activity: SuspiciousActivity) => void;
  setFaceDetected: (detected: boolean) => void;
  setWindowBlurred: (blurred: boolean) => void;
  incrementTabSwitches: () => void;
  recordScreenSnapshot: (data: string) => Promise<void>;
  updateSessionStatus: (status: 'active' | 'paused' | 'ended') => void;
  clearProctoringState: () => void;
}

export const useProctoringStore = create<ProctoringState>((set, get) => ({
  session: null,
  isRecording: false,
  suspiciousActivities: [],
  faceDetected: false,
  windowBlurred: false,
  tabSwitches: 0,

  startProctoringSession: async (examAttemptId: string) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${import.meta.env.VITE_API_URL}/proctoring/sessions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ examAttemptId }),
      });

      if (response.ok) {
        const session = await response.json();
        set({ session, isRecording: true });
      }
    } catch (error) {
      console.error('Failed to start proctoring session:', error);
    }
  },

  endProctoringSession: async () => {
    try {
      const { session } = get();
      if (!session) return;

      const token = localStorage.getItem('token');
      await fetch(`${import.meta.env.VITE_API_URL}/proctoring/sessions/${session.id}/end`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });

      set({ isRecording: false, session: { ...session, status: 'ended' } });
    } catch (error) {
      console.error('Failed to end proctoring session:', error);
    }
  },

  addSuspiciousActivity: (activity: SuspiciousActivity) => {
    const activities = [...get().suspiciousActivities, activity];
    set({ suspiciousActivities: activities });

    // Log to server
    const token = localStorage.getItem('token');
    const { session } = get();
    if (session) {
      fetch(`${import.meta.env.VITE_API_URL}/proctoring/activities`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ sessionId: session.id, activity }),
      }).catch(console.error);
    }
  },

  setFaceDetected: (detected: boolean) => {
    set({ faceDetected: detected });

    if (!detected) {
      const activity: SuspiciousActivity = {
        type: 'face-detection-lost',
        timestamp: new Date(),
        severity: 'high',
        description: 'Face detection lost during exam',
      };
      get().addSuspiciousActivity(activity);
    }
  },

  setWindowBlurred: (blurred: boolean) => {
    set({ windowBlurred: blurred });

    if (blurred) {
      const activity: SuspiciousActivity = {
        type: 'window-blur',
        timestamp: new Date(),
        severity: 'medium',
        description: 'Exam window lost focus',
      };
      get().addSuspiciousActivity(activity);
    }
  },

  incrementTabSwitches: () => {
    const switches = get().tabSwitches + 1;
    set({ tabSwitches: switches });

    if (switches > 3) {
      const activity: SuspiciousActivity = {
        type: 'tab-switch',
        timestamp: new Date(),
        severity: switches > 5 ? 'high' : 'medium',
        description: `Multiple tab switches detected (${switches} total)`,
      };
      get().addSuspiciousActivity(activity);
    }
  },

  recordScreenSnapshot: async (data: string) => {
    try {
      const { session } = get();
      if (!session) return;

      const token = localStorage.getItem('token');
      await fetch(`${import.meta.env.VITE_API_URL}/proctoring/snapshots`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ sessionId: session.id, snapshot: data }),
      });
    } catch (error) {
      console.error('Failed to record snapshot:', error);
    }
  },

  updateSessionStatus: (status: 'active' | 'paused' | 'ended') => {
    const { session } = get();
    if (session) {
      set({ session: { ...session, status } });
    }
  },

  clearProctoringState: () => {
    set({
      session: null,
      isRecording: false,
      suspiciousActivities: [],
      faceDetected: false,
      windowBlurred: false,
      tabSwitches: 0,
    });
  },
}));
