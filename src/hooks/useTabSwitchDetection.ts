import { useEffect, useRef } from 'react';
import { useProctoringStore } from '@stores/proctoringStore';

export const useTabSwitchDetection = () => {
  const incrementTabSwitches = useProctoringStore((state) => state.incrementTabSwitches);
  const setWindowBlurred = useProctoringStore((state) => state.setWindowBlurred);
  const isActive = useRef(true);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        isActive.current = false;
        setWindowBlurred(true);
        incrementTabSwitches();
      } else {
        isActive.current = true;
        setWindowBlurred(false);
      }
    };

    const handleBlur = () => {
      setWindowBlurred(true);
      incrementTabSwitches();
    };

    const handleFocus = () => {
      setWindowBlurred(false);
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleBlur);
    window.addEventListener('focus', handleFocus);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('focus', handleFocus);
    };
  }, [incrementTabSwitches, setWindowBlurred]);

  return { isActive: isActive.current };
};
