
import React from 'react';
import { AppHeader } from '@/components/app/AppHeader';
import { AppSidebar } from '@/components/app/AppSidebar';
import { LoggedInFooter } from '@/components/layout/LoggedInFooter';
import { useAccessibility } from '@/hooks/useAccessibility';

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const { isHighContrast, toggleHighContrast } = useAccessibility();

  return (
    <div className={`min-h-screen flex flex-col w-full ${
      isHighContrast ? 'bg-black text-white' : 'bg-gray-50'
    }`}>
      <AppSidebar isHighContrast={isHighContrast} />
      <div className="flex-1 ml-64 flex flex-col">
        <AppHeader 
          isHighContrast={isHighContrast} 
          onToggleContrast={toggleHighContrast}
        />
        <main className="flex-1 pt-16 p-6">
          {children}
        </main>
        <LoggedInFooter isHighContrast={isHighContrast} />
      </div>
    </div>
  );
};
