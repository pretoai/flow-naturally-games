
import React from 'react';
import { GameSelectionGrid } from '@/components/dashboard/GameSelectionGrid';
import { ProgressSidebar } from '@/components/dashboard/ProgressSidebar';
import { QuickActionsBar } from '@/components/dashboard/QuickActionsBar';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';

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
    <div className={`min-h-screen ${isHighContrast ? 'bg-black text-white' : 'bg-gray-50'}`}>
      {/* Top Navigation Bar */}
      <DashboardHeader userData={userData} isHighContrast={isHighContrast} />
      
      {/* Main Content Area */}
      <div className="flex flex-col lg:flex-row gap-6 p-6 pt-8 max-w-7xl mx-auto">
        {/* Game Selection Grid - Main content */}
        <div className="flex-1">
          <GameSelectionGrid isHighContrast={isHighContrast} />
        </div>
        
        {/* Progress Sidebar */}
        <div className="lg:w-[300px]">
          <ProgressSidebar userData={userData} isHighContrast={isHighContrast} />
        </div>
      </div>
      
      {/* Quick Actions Bar */}
      <QuickActionsBar isHighContrast={isHighContrast} />
    </div>
  );
};
