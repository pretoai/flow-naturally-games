
import React from 'react';
import { MarketingHeader } from '@/components/marketing/MarketingHeader';
import { MarketingFooter } from '@/components/marketing/MarketingFooter';

interface MarketingLayoutProps {
  children: React.ReactNode;
  isHighContrast?: boolean;
}

export const MarketingLayout: React.FC<MarketingLayoutProps> = ({ 
  children, 
  isHighContrast = false 
}) => {
  return (
    <div className={`min-h-screen flex flex-col ${
      isHighContrast ? 'bg-black text-white' : 'bg-white text-gray-900'
    }`}>
      <MarketingHeader isHighContrast={isHighContrast} />
      <main className="flex-1 pt-20">
        {children}
      </main>
      <MarketingFooter isHighContrast={isHighContrast} />
    </div>
  );
};
