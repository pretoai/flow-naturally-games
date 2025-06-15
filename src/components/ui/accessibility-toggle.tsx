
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
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={onToggle}
      className="min-h-[44px] min-w-[44px]"
      aria-label={`${isHighContrast ? 'Disable' : 'Enable'} high contrast mode`}
    >
      <Contrast className={`h-5 w-5 ${isHighContrast ? 'text-white' : ''}`} />
    </Button>
  );
};
