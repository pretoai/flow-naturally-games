
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ProgressSidebarProps {
  userData: {
    todayFlowSessions: number;
    familySharingEnabled: boolean;
    familyActivity?: {
      name: string;
      relationship: string;
      sessions: number;
    };
    hasNewBadge: boolean;
  };
  isHighContrast: boolean;
}

export const ProgressSidebar: React.FC<ProgressSidebarProps> = ({ userData, isHighContrast }) => {
  // Mock weekly data for the progress bar
  const weeklyData = [
    { day: 'Mon', sessions: 3 },
    { day: 'Tue', sessions: 2 },
    { day: 'Wed', sessions: 4 },
    { day: 'Thu', sessions: 1 },
    { day: 'Fri', sessions: 2 },
    { day: 'Sat', sessions: 3 },
    { day: 'Sun', sessions: 0 },
  ];

  const maxSessions = Math.max(...weeklyData.map(d => d.sessions));

  return (
    <div className="space-y-6">
      {/* Today's Activity */}
      <Card className={`${isHighContrast ? 'bg-white text-black border-2 border-black' : ''}`}>
        <CardHeader>
          <CardTitle className="text-xl">Today's Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-primary">
            Flow sessions today: {userData.todayFlowSessions}
          </div>
        </CardContent>
      </Card>

      {/* Weekly Progress */}
      <Card className={`${isHighContrast ? 'bg-white text-black border-2 border-black' : ''}`}>
        <CardHeader>
          <CardTitle className="text-xl">Weekly Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {weeklyData.map((day) => (
              <div key={day.day} className="flex items-center gap-3">
                <div className="w-8 text-base font-medium">{day.day}</div>
                <div className="flex-1 bg-gray-200 rounded-full h-6">
                  <div 
                    className="bg-primary h-6 rounded-full flex items-center justify-end pr-2"
                    style={{ width: `${(day.sessions / maxSessions) * 100}%` }}
                  >
                    {day.sessions > 0 && (
                      <span className="text-white text-sm font-bold">{day.sessions}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Achievement Notification */}
      {userData.hasNewBadge && (
        <Card className={`${isHighContrast ? 'bg-white text-black border-2 border-black' : ''} border-2 border-yellow-400 bg-yellow-50`}>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-4xl mb-2">🏆</div>
              <div className="text-lg font-bold text-yellow-800">
                New flow badge earned!
              </div>
              <div className="text-base text-yellow-700 mt-1">
                5-Day Flow Streak Master
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Family Activity */}
      {userData.familySharingEnabled && userData.familyActivity && (
        <Card className={`${isHighContrast ? 'bg-white text-black border-2 border-black' : ''}`}>
          <CardHeader>
            <CardTitle className="text-xl">Family Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg">
              Your {userData.familyActivity.relationship} {userData.familyActivity.name} had{' '}
              <span className="font-bold text-primary">
                {userData.familyActivity.sessions} flow sessions
              </span>{' '}
              today
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
