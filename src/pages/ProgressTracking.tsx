
import React from 'react';
import { WeeklyActivityCalendar } from '@/components/progress/WeeklyActivityCalendar';
import { StatisticsCards } from '@/components/progress/StatisticsCards';
import { CognitiveMetrics } from '@/components/progress/CognitiveMetrics';
import { AchievementGallery } from '@/components/progress/AchievementGallery';

interface ProgressTrackingProps {
  isHighContrast: boolean;
}

export const ProgressTracking: React.FC<ProgressTrackingProps> = ({ isHighContrast }) => {
  // Mock data - in real app would come from context/API
  const progressData = {
    streak: 12,
    weeklyActivity: [
      { day: 'Mon', date: '12/9', sessions: 3, timeInFlow: 45, achievements: 1 },
      { day: 'Tue', date: '12/10', sessions: 2, timeInFlow: 30, achievements: 0 },
      { day: 'Wed', date: '12/11', sessions: 4, timeInFlow: 60, achievements: 2 },
      { day: 'Thu', date: '12/12', sessions: 1, timeInFlow: 15, achievements: 0 },
      { day: 'Fri', date: '12/13', sessions: 3, timeInFlow: 45, achievements: 1 },
      { day: 'Sat', date: '12/14', sessions: 5, timeInFlow: 75, achievements: 3 },
      { day: 'Sun', date: '12/15', sessions: 0, timeInFlow: 0, achievements: 0 },
    ],
    statistics: {
      flowsCompleted: 142,
      improvementPercentage: 23,
      averageSession: 42,
      improvementMessage: "Flowing faster!"
    },
    cognitiveMetrics: {
      memoryScore: 85,
      problemSolving: 78,
      attentionSpan: 82,
      brainAge: 45
    },
    achievements: [
      { id: 1, name: "5-Day Flow Streak", icon: "🔥", earned: true },
      { id: 2, name: "Memory Master", icon: "🧠", earned: true },
      { id: 3, name: "Problem Solver", icon: "🧩", earned: true },
      { id: 4, name: "Focus Champion", icon: "🎯", earned: false, progress: 3, total: 5 }
    ]
  };

  return (
    <div className={`min-h-screen ${isHighContrast ? 'bg-black text-white' : 'bg-gray-50'}`}>
      {/* Progress Overview Header */}
      <div className={`${isHighContrast ? 'bg-black text-white border-white' : 'bg-white text-gray-900 border-gray-200'} border-b-2 py-8`}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold mb-4">Your Flow Journey</h1>
          <p className="text-xl mb-4">Excellent flow! You're getting stronger every day</p>
          <div className="text-2xl font-bold text-primary">
            🔥 {progressData.streak} days of perfect flow!
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Weekly Activity Calendar */}
        <WeeklyActivityCalendar 
          weeklyData={progressData.weeklyActivity} 
          isHighContrast={isHighContrast} 
        />

        {/* Statistics Cards */}
        <StatisticsCards 
          statistics={progressData.statistics} 
          isHighContrast={isHighContrast} 
        />

        {/* Cognitive Health Metrics */}
        <CognitiveMetrics 
          metrics={progressData.cognitiveMetrics} 
          isHighContrast={isHighContrast} 
        />

        {/* Achievement Gallery */}
        <AchievementGallery 
          achievements={progressData.achievements} 
          isHighContrast={isHighContrast} 
        />
      </div>
    </div>
  );
};
