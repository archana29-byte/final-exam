import { useEffect } from 'react';
import { useProctoringStore } from '@stores/proctoringStore';

export const useSecurity = () => {
  const addSuspiciousActivity = useProctoringStore((state) => state.addSuspiciousActivity);

  useEffect(() => {
    // Prevent copying
    const handleCopy = (e: ClipboardEvent) => {
      e.preventDefault();
      addSuspiciousActivity({
        type: 'unusual-behavior',
        timestamp: new Date(),
        severity: 'medium',
        description: 'Attempted to copy content during exam',
      });
    };

    // Prevent cutting
    const handleCut = (e: ClipboardEvent) => {
      e.preventDefault();
      addSuspiciousActivity({
        type: 'unusual-behavior',
        timestamp: new Date(),
        severity: 'medium',
        description: 'Attempted to cut content during exam',
      });
    };

    // Prevent right-click
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      addSuspiciousActivity({
        type: 'unusual-behavior',
        timestamp: new Date(),
        severity: 'low',
        description: 'Attempted to open context menu',
      });
    };

    // Prevent key combinations
    const handleKeyDown = (e: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
      const controlKey = isMac ? e.metaKey : e.ctrlKey;

      if ((controlKey && e.key === 'c') || (controlKey && e.key === 'x') || (controlKey && e.key === 'v')) {
        e.preventDefault();
      }

      // Prevent F12 (Developer Tools)
      if (e.key === 'F12') {
        e.preventDefault();
        addSuspiciousActivity({
          type: 'unusual-behavior',
          timestamp: new Date(),
          severity: 'high',
          description: 'Attempted to open Developer Tools',
        });
      }
    };

    document.addEventListener('copy', handleCopy);
    document.addEventListener('cut', handleCut);
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);

    // Detect if DevTools is open
    let devToolsOpen = false;
    let lastCheck = 0;

    const checkDevTools = () => {
      const threshold = 160;
      if (window.outerHeight - window.innerHeight > threshold || window.outerWidth - window.innerWidth > threshold) {
        if (!devToolsOpen) {
          devToolsOpen = true;
          addSuspiciousActivity({
            type: 'unusual-behavior',
            timestamp: new Date(),
            severity: 'high',
            description: 'Developer Tools detected as open',
          });
        }
      } else {
        devToolsOpen = false;
      }
    };

    const devToolsCheckInterval = setInterval(checkDevTools, 500);

    return () => {
      document.removeEventListener('copy', handleCopy);
      document.removeEventListener('cut', handleCut);
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
      clearInterval(devToolsCheckInterval);
    };
  }, [addSuspiciousActivity]);

  return {};
};
