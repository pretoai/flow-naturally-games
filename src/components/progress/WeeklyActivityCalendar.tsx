
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface WeeklyActivityData {
  day: string;
  date: string;
  sessions: number;
  timeInFlow: number;
  achievements: number;
}

interface WeeklyActivityCalendarProps {
  weeklyData: WeeklyActivityData[];
  isHighContrast: boolean;
}

export const WeeklyActivityCalendar: React.FC<WeeklyActivityCalendarProps> = ({ weeklyData, isHighContrast }) => {
  const today = new Date().getDay(); // 0 = Sunday, 1 = Monday, etc.
  const todayIndex = today === 0 ? 6 : today - 1; // Convert to our array index (Mon=0, Sun=6)

  return (
    <Card className={`${isHighContrast ? 'bg-white text-black border-2 border-black' : ''}`}>
      <CardHeader>
        <CardTitle className="text-2xl">Weekly Activity Calendar</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 gap-4">
          {weeklyData.map((dayData, index) => (
            <div
              key={dayData.day}
              className={`p-4 rounded-lg border-2 text-center ${
                index === todayIndex
                  ? 'border-primary bg-primary/10'
                  : dayData.sessions > 0
                  ? isHighContrast ? 'border-blue-600 bg-blue-100' : 'border-blue-300 bg-blue-50'
                  : 'border-gray-300 bg-gray-100'
              }`}
            >
              <div className="font-bold text-lg mb-2">{dayData.day}</div>
              <div className="text-sm text-gray-600 mb-3">{dayData.date}</div>
              
              <div className="space-y-2">
                <div className="text-lg font-semibold">
                  {dayData.sessions} flows
                </div>
                <div className="text-base">
                  {dayData.timeInFlow} mins
                </div>
                {dayData.achievements > 0 && (
                  <div className="text-base text-yellow-600">
                    🏆 {dayData.achievements}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
