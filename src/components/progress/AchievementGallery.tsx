
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface Achievement {
  id: number;
  name: string;
  icon: string;
  earned: boolean;
  progress?: number;
  total?: number;
}

interface AchievementGalleryProps {
  achievements: Achievement[];
  isHighContrast: boolean;
}

export const AchievementGallery: React.FC<AchievementGalleryProps> = ({ achievements, isHighContrast }) => {
  const earnedAchievements = achievements.filter(a => a.earned);
  const inProgressAchievement = achievements.find(a => !a.earned);

  return (
    <Card className={`${isHighContrast ? 'bg-white text-black border-2 border-black' : ''}`}>
      <CardHeader>
        <CardTitle className="text-2xl">Achievement Gallery</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Recent Badges Earned */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-4">Recent Flow Badges Earned</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {earnedAchievements.map((achievement) => (
              <div
                key={achievement.id}
                className="text-center p-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg"
              >
                <div className="text-4xl mb-2">{achievement.icon}</div>
                <div className="text-lg font-semibold">{achievement.name}</div>
                <div className="text-sm text-green-600 mt-1">✅ Earned!</div>
              </div>
            ))}
          </div>
        </div>

        {/* Progress to Next Achievement */}
        {inProgressAchievement && (
          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-4">Progress to Next Achievement</h3>
            <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-6">
              <div className="flex items-center gap-4">
                <div className="text-4xl">{inProgressAchievement.icon}</div>
                <div className="flex-1">
                  <div className="text-lg font-semibold">{inProgressAchievement.name}</div>
                  <div className="text-base text-blue-600 mt-1">
                    {inProgressAchievement.total! - inProgressAchievement.progress!} more flows for next badge!
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
                    <div 
                      className="bg-blue-600 h-3 rounded-full transition-all"
                      style={{ width: `${(inProgressAchievement.progress! / inProgressAchievement.total!) * 100}%` }}
                    />
                  </div>
                  <div className="text-sm text-gray-600 mt-1">
                    {inProgressAchievement.progress} / {inProgressAchievement.total} flows completed
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Share Achievements */}
        <div className="text-center">
          <Button 
            size="lg" 
            className="text-lg px-8 py-3"
            onClick={() => console.log('Share achievements with family')}
          >
            Tell your family about your flow progress
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
