
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface Challenge {
  id: string;
  title: string;
  description: string;
  progress: number;
  total: number;
  status: string;
  timeLeft: string;
  progressPercentage: number;
  color: string;
}

interface FamilyChallengesProps {
  challenges: Challenge[];
}

export const FamilyChallenges: React.FC<FamilyChallengesProps> = ({ challenges }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Family Challenges</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {challenges.map((challenge) => (
            <div key={challenge.id} className="p-4 border rounded-lg">
              <h3 className="text-lg font-semibold mb-2">{challenge.title}</h3>
              <p className="text-muted-foreground mb-4">{challenge.description}</p>
              <div className="flex justify-between items-center">
                <div className="text-sm">Progress: {challenge.progress}/{challenge.total}</div>
                <div className={`text-sm font-medium ${
                  challenge.color === 'green' ? 'text-green-600' : 'text-orange-600'
                }`}>
                  {challenge.timeLeft}
                </div>
              </div>
              <div className="w-full bg-muted rounded-full h-2 mt-2">
                <div 
                  className={`h-2 rounded-full ${
                    challenge.color === 'green' ? 'bg-green-600' : 'bg-orange-600'
                  }`} 
                  style={{ width: `${challenge.progressPercentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
