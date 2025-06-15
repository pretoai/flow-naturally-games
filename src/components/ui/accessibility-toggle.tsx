
import React from 'react';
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
    <button
      className={`min-h-[44px] min-w-[44px] cursor-pointer rounded-md p-2 transition-colors hover:bg-accent hover:text-accent-foreground flex items-center justify-center ${
        isHighContrast ? 'text-white hover:bg-gray-800' : 'text-gray-900 hover:bg-gray-100'
      }`}
      onClick={handleClick}
      aria-label={`${isHighContrast ? 'Disable' : 'Enable'} high contrast mode`}
      type="button"
    >
      <Contrast className={`h-5 w-5 ${isHighContrast ? 'text-white' : ''}`} />
    </button>
  );
};
