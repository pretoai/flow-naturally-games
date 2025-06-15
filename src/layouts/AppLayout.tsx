
import React from 'react';
import { AppHeader } from '@/components/app/AppHeader';
import { AppSidebar } from '@/components/app/AppSidebar';
import { useAccessibility } from '@/hooks/useAccessibility';

interface AppLayoutProps {
  children: React.ReactNode;
  isHighContrast?: boolean;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ 
  children, 
  isHighContrast = false 
}) => {
  const { toggleHighContrast } = useAccessibility();

  return (
    <div className={`min-h-screen flex w-full ${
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
      </div>
    </div>
  );
};
