
import React from 'react';
import { Button } from './button';
import { Eye } from 'lucide-react';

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
      variant="outline"
      size="sm"
      onClick={onToggle}
      className="flex items-center gap-2 min-h-[44px] text-base"
      aria-label={`${isHighContrast ? 'Disable' : 'Enable'} high contrast mode`}
    >
      <Eye className="h-5 w-5" />
      {isHighContrast ? 'Normal View' : 'High Contrast'}
    </Button>
  );
};
