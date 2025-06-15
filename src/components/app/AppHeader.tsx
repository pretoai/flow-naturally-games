
import React from 'react';
import { Button } from '@/components/ui/button';
import { AccessibilityToggle } from '@/components/ui/accessibility-toggle';
import { User, Bell } from 'lucide-react';
import { useAccessibility } from '@/hooks/useAccessibility';

interface AppHeaderProps {
  isHighContrast: boolean;
}

export const AppHeader: React.FC<AppHeaderProps> = ({ isHighContrast }) => {
  const { toggleHighContrast } = useAccessibility();

  return (
    <header className={`fixed top-0 right-0 left-64 z-40 h-16 ${
      isHighContrast 
        ? 'bg-black text-white border-white' 
        : 'bg-white text-gray-900 border-gray-200'
    } border-b shadow-sm`}>
      <div className="flex items-center justify-between h-full px-6">
        <div>
          <h2 className="text-xl font-medium">
            Good morning, Agnes! Ready to flow?
          </h2>
        </div>
        
        <div className="flex items-center gap-4">
          <span className="text-lg font-semibold text-orange-600">
            🔥 5 Day Flow Streak!
          </span>
          
          <AccessibilityToggle
            isHighContrast={isHighContrast}
            onToggle={toggleHighContrast}
          />
          
          <Button variant="ghost" size="icon" className="min-h-[44px] min-w-[44px]">
            <Bell className="h-5 w-5" />
          </Button>
          
          <Button variant="ghost" size="icon" className="min-h-[44px] min-w-[44px]">
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};
