
import { useState, useEffect } from 'react';

export const useAccessibility = () => {
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [fontSize, setFontSize] = useState('normal');

  useEffect(() => {
    // Apply high contrast mode to document
    if (isHighContrast) {
      document.documentElement.setAttribute('data-high-contrast', 'true');
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.removeAttribute('data-high-contrast');
      document.documentElement.classList.remove('dark');
    }
  }, [isHighContrast]);

  useEffect(() => {
    // Apply font size changes
    document.documentElement.setAttribute('data-font-size', fontSize);
  }, [fontSize]);

  const toggleHighContrast = () => {
    setIsHighContrast(!isHighContrast);
  };

  const changeFontSize = (size: 'normal' | 'large' | 'extra-large') => {
    setFontSize(size);
  };

  return {
    isHighContrast,
    fontSize,
    toggleHighContrast,
    changeFontSize,
  };
};
