
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface Activity {
  date: string;
  activity: string;
  time: string;
}

interface RecentActivityProps {
  activities: Activity[];
}

export const RecentActivity: React.FC<RecentActivityProps> = ({ activities }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.map((activity, index) => (
          <div key={index} className="flex justify-between items-start p-3 rounded-lg bg-muted/50">
            <div>
              <p className="font-medium">{activity.activity}</p>
              <p className="text-sm text-muted-foreground">{activity.time}</p>
            </div>
            <span className="text-xs bg-background px-2 py-1 rounded">
              {activity.date}
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
