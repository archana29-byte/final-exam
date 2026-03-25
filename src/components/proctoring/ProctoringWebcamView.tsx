import React, { useEffect } from 'react';
import { useWebcam } from '@hooks/useWebcam';
import { useProctoringStore } from '@stores/proctoringStore';
import { Badge } from '@components/ui/Badge';
import { Alert } from '@components/ui/Alert';
import { Video, AlertTriangle, Check } from 'lucide-react';

export default function ProctoringWebcamView() {
  const { videoRef, isActive, error, start, stop } = useWebcam();
  const { setFaceDetected, faceDetected } = useProctoringStore();

  useEffect(() => {
    start();
    return () => stop();
  }, [start, stop]);

  // Simple face detection simulation
  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      // In production, use a real face detection library like face-api.js
      setFaceDetected(Math.random() > 0.1); // 90% chance face is detected
    }, 2000);

    return () => clearInterval(interval);
  }, [isActive, setFaceDetected]);

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Video size={20} />
          Proctoring
        </h3>
        <Badge
          variant={faceDetected ? 'success' : 'danger'}
          size="sm"
        >
          {faceDetected ? 'Face Detected' : 'No Face Detected'}
        </Badge>
      </div>

      {error && (
        <Alert type="error" title="Camera Error" dismissible>
          {error}
        </Alert>
      )}

      {isActive && (
        <div className="relative w-full bg-black rounded-lg overflow-hidden">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="w-full h-auto"
            style={{ maxHeight: '300px' }}
          />
          {faceDetected ? (
            <div className="absolute top-2 right-2 bg-green-500 rounded-full p-2 flex items-center gap-1 text-white text-xs">
              <Check size={14} /> Recording
            </div>
          ) : (
            <div className="absolute top-2 right-2 bg-red-500 rounded-full p-2 flex items-center gap-1 text-white text-xs animate-pulse">
              <AlertTriangle size={14} /> Face Not Detected
            </div>
          )}
        </div>
      )}
    </div>
  );
}
