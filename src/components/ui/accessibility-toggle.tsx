
import React from 'react';
import { Button } from '@/components/ui/button';
import { Contrast } from 'lucide-react';

interface AccessibilityToggleProps {
  isHighContrast: boolean;
  onToggle: () => void;
}

export const AccessibilityToggle: React.FC<AccessibilityToggleProps> = ({
  isHighContrast,
  onToggle,
}) => {
  const handleClick = () => {
    console.log('Accessibility toggle clicked, current state:', isHighContrast);
    onToggle();
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleClick}
      className="min-h-[44px] min-w-[44px] cursor-pointer"
      aria-label={`${isHighContrast ? 'Disable' : 'Enable'} high contrast mode`}
    >
      <Contrast className={`h-5 w-5 ${isHighContrast ? 'text-white' : ''}`} />
    </Button>
  );
};
