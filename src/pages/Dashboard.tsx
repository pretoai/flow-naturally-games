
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
    <div className="min-h-screen flex flex-col">
      {/* Main content area */}
      <div className="flex-1 flex gap-6 mb-6">
        {/* Game Selection Grid - Main content */}
        <div className="flex-1">
          <GameSelectionGrid isHighContrast={isHighContrast} />
        </div>
        
        {/* Progress Sidebar */}
        <div className="w-[300px] flex-shrink-0">
          <ProgressSidebar userData={userData} isHighContrast={isHighContrast} />
        </div>
      </div>
      
      {/* Quick Actions Bar - Fixed at bottom */}
      <div className="mt-auto">
        <QuickActionsBar isHighContrast={isHighContrast} />
      </div>
    </div>
  );
};
