import React from 'react';
import { SuspiciousActivity } from '@types/index';
import { Badge } from '@components/ui/Badge';
import { Card } from '@components/ui/Card';
import { AlertCircle, AlertTriangle } from 'lucide-react';
import { formatDate } from '@utils/helpers';

interface ActivityMonitorProps {
  activities: SuspiciousActivity[];
}

export default function ActivityMonitor({ activities }: ActivityMonitorProps) {
  const severityColor = {
    low: 'bg-yellow-100 text-yellow-900',
    medium: 'bg-orange-100 text-orange-900',
    high: 'bg-red-100 text-red-900',
  };

  const severityIcon = {
    low: AlertCircle,
    medium: AlertTriangle,
    high: AlertTriangle,
  };

  const recentActivities = activities.slice(-10).reverse();

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Activity Monitor</h3>
        <Badge variant="danger" size="sm">
          {activities.length} Activities
        </Badge>
      </div>

      {recentActivities.length === 0 ? (
        <p className="text-gray-500 text-center py-4">No suspicious activities detected</p>
      ) : (
        <div className="space-y-3">
          {recentActivities.map((activity) => {
            const IconComponent = severityIcon[activity.severity];
            return (
              <div
                key={activity.timestamp.toString()}
                className={`p-3 rounded-lg border-l-4 ${severityColor[activity.severity]} border-${activity.severity === 'high' ? 'red' : activity.severity === 'medium' ? 'orange' : 'yellow'}-500`}
              >
                <div className="flex items-start gap-3">
                  <IconComponent size={16} className="mt-1 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="font-medium text-sm">{activity.type.replace(/-/g, ' ').toUpperCase()}</p>
                    <p className="text-xs opacity-75">{activity.description}</p>
                    <p className="text-xs opacity-60 mt-1">{formatDate(activity.timestamp)}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
