
import React from 'react';
import { Button } from '@/components/ui/button';
import { AccessibilityToggle } from '@/components/ui/accessibility-toggle';
import { User, Bell } from 'lucide-react';

interface AppHeaderProps {
  isHighContrast: boolean;
  onToggleContrast: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({ 
  isHighContrast, 
  onToggleContrast 
}) => {
  const handleNotificationsClick = () => {
    console.log('Notifications clicked');
    alert('Notifications feature coming soon!');
  };

  const handleUserMenuClick = () => {
    console.log('User menu clicked');
    alert('User menu feature coming soon!');
  };

  const handleContrastToggle = () => {
    console.log('High contrast toggled');
    onToggleContrast();
  };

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
            onToggle={handleContrastToggle}
          />
          
          <button 
            className={`min-h-[44px] min-w-[44px] cursor-pointer rounded-md p-2 transition-colors hover:bg-accent hover:text-accent-foreground flex items-center justify-center ${
              isHighContrast ? 'text-white hover:bg-gray-800' : 'text-gray-900 hover:bg-gray-100'
            }`}
            aria-label="View notifications"
            onClick={handleNotificationsClick}
            type="button"
          >
            <Bell className="h-5 w-5" />
          </button>
          
          <button 
            className={`min-h-[44px] min-w-[44px] cursor-pointer rounded-md p-2 transition-colors hover:bg-accent hover:text-accent-foreground flex items-center justify-center ${
              isHighContrast ? 'text-white hover:bg-gray-800' : 'text-gray-900 hover:bg-gray-100'
            }`}
            aria-label="User account menu"
            onClick={handleUserMenuClick}
            type="button"
          >
            <User className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
