
import React from 'react';
import { GameSelectionGrid } from '@/components/dashboard/GameSelectionGrid';
import { ProgressSidebar } from '@/components/dashboard/ProgressSidebar';
import { QuickActionsBar } from '@/components/dashboard/QuickActionsBar';
import { useAccessibility } from '@/hooks/useAccessibility';

export const Dashboard: React.FC = () => {
  const { isHighContrast } = useAccessibility();
  
  // Mock user data - in real app would come from context/API
  const userData = {
    name: 'Agnes',
    dayStreak: 5,
    todayFlowSessions: 2,
    familySharingEnabled: true,
    familyActivity: { name: 'Sarah', relationship: 'daughter', sessions: 3 },
    hasNewBadge: true
  };

  return (
    <div className="flex flex-col h-full space-y-6">
      {/* Game Selection Grid - Main content */}
      <div className="flex-shrink-0">
        <GameSelectionGrid isHighContrast={isHighContrast} />
      </div>
      
      {/* Progress Sidebar - Now below games */}
      <div className="flex-shrink-0">
        <ProgressSidebar userData={userData} isHighContrast={isHighContrast} />
      </div>
      
      {/* Quick Actions Bar - Fixed at bottom */}
      <div className="mt-auto">
        <QuickActionsBar isHighContrast={isHighContrast} />
      </div>
    </div>
  );
};
