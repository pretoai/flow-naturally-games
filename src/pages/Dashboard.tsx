
import React from 'react';
import { GameSelectionGrid } from '@/components/dashboard/GameSelectionGrid';
import { ProgressSidebar } from '@/components/dashboard/ProgressSidebar';
import { QuickActionsBar } from '@/components/dashboard/QuickActionsBar';

interface DashboardProps {
  isHighContrast: boolean;
}

export const Dashboard: React.FC<DashboardProps> = ({ isHighContrast }) => {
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
    <div className="flex flex-col h-full">
      {/* Main content area */}
      <div className="flex flex-1 gap-6 overflow-hidden">
        {/* Game Selection Grid - Main content */}
        <div className="flex-1 min-w-0">
          <GameSelectionGrid isHighContrast={isHighContrast} />
        </div>
        
        {/* Progress Sidebar */}
        <div className="w-80 flex-shrink-0">
          <ProgressSidebar userData={userData} isHighContrast={isHighContrast} />
        </div>
      </div>
      
      {/* Quick Actions Bar - Fixed at bottom */}
      <div className="mt-6">
        <QuickActionsBar isHighContrast={isHighContrast} />
      </div>
    </div>
  );
};
