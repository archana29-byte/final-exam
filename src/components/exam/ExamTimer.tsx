import React, { useEffect } from 'react';
import { useTimer } from '@hooks/useTimer';
import { Badge } from '@components/ui/Badge';
import { Clock, AlertTriangle } from 'lucide-react';
import clsx from 'clsx';

interface ExamTimerProps {
  duration: number; // in seconds
  onTimeUp: () => void;
  onWarning?: () => void;
  warningTime?: number; // in seconds before time's up
}

export default function ExamTimer({
  duration,
  onTimeUp,
  onWarning,
  warningTime = 300,
}: ExamTimerProps) {
  const { timeRemaining, start, formatTime } = useTimer({
    duration,
    onTimeUp,
    onWarning,
    warningTime,
  });

  useEffect(() => {
    start();
  }, [start]);

  const isWarning = timeRemaining <= warningTime;
  const isCritical = timeRemaining <= 60;

  return (
    <div
      className={clsx(
        'flex items-center gap-2 p-3 rounded-lg font-semibold',
        isCritical
          ? 'bg-red-100 text-red-900'
          : isWarning
          ? 'bg-yellow-100 text-yellow-900'
          : 'bg-gray-100 text-gray-900'
      )}
    >
      <Clock size={20} />
      <span className="text-lg">{formatTime()}</span>
      {isCritical && <AlertTriangle size={20} />}
    </div>
  );
}
