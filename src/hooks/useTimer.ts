import { useEffect, useRef, useState } from 'react';

interface UseTimerOptions {
  duration: number; // in seconds
  onTimeUp?: () => void;
  onWarning?: () => void;
  warningTime?: number; // in seconds
}

export const useTimer = (options: UseTimerOptions) => {
  const { duration, onTimeUp, onWarning, warningTime = 300 } = options;
  const [timeRemaining, setTimeRemaining] = useState(duration);
  const [isRunning, setIsRunning] = useState(false);
  const warningShown = useRef(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const start = () => setIsRunning(true);
  const pause = () => setIsRunning(false);
  const resume = () => setIsRunning(true);
  const reset = () => {
    setTimeRemaining(duration);
    setIsRunning(false);
    warningShown.current = false;
  };

  useEffect(() => {
    if (!isRunning) return;

    intervalRef.current = setInterval(() => {
      setTimeRemaining((prev) => {
        const newTime = prev - 1;

        if (newTime <= 0) {
          setIsRunning(false);
          onTimeUp?.();
          return 0;
        }

        if (newTime === warningTime && !warningShown.current) {
          warningShown.current = true;
          onWarning?.();
        }

        return newTime;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, duration, warningTime, onTimeUp, onWarning]);

  return {
    timeRemaining,
    isRunning,
    start,
    pause,
    resume,
    reset,
    formatTime: () => formatTime(timeRemaining),
  };
};
