
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface StatisticsData {
  flowsCompleted: number;
  improvementPercentage: number;
  averageSession: number;
  improvementMessage: string;
}

interface StatisticsCardsProps {
  statistics: StatisticsData;
  isHighContrast: boolean;
}

export const StatisticsCards: React.FC<StatisticsCardsProps> = ({ statistics, isHighContrast }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Flows Completed */}
      <Card className={`${isHighContrast ? 'bg-white text-black border-2 border-black' : ''}`}>
        <CardHeader>
          <CardTitle className="text-xl">Flows Completed</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold text-primary mb-2">
            {statistics.flowsCompleted}
          </div>
          <div className="text-lg text-green-600">
            ↗️ {statistics.improvementPercentage}% improvement
          </div>
        </CardContent>
      </Card>

      {/* Average Flow Session */}
      <Card className={`${isHighContrast ? 'bg-white text-black border-2 border-black' : ''}`}>
        <CardHeader>
          <CardTitle className="text-xl">Average Flow Session</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold text-primary mb-2">
            {statistics.averageSession} min
          </div>
          <div className="text-lg text-blue-600">
            Perfect flow duration!
          </div>
        </CardContent>
      </Card>

      {/* Flow Improvement */}
      <Card className={`${isHighContrast ? 'bg-white text-black border-2 border-black' : ''}`}>
        <CardHeader>
          <CardTitle className="text-xl">Flow Improvement</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold text-primary mb-2">
            🚀
          </div>
          <div className="text-lg text-purple-600">
            {statistics.improvementMessage}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
