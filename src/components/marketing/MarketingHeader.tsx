
import React from 'react';
import { Button } from '@/components/ui/button';
import { AccessibilityToggle } from '@/components/ui/accessibility-toggle';
import { Phone } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAccessibility } from '@/hooks/useAccessibility';

interface MarketingHeaderProps {
  isHighContrast: boolean;
}

export const MarketingHeader: React.FC<MarketingHeaderProps> = ({ isHighContrast }) => {
  const { toggleHighContrast } = useAccessibility();
  const location = useLocation();

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 h-20 border-b-2 ${
      isHighContrast 
        ? 'bg-black text-white border-white' 
        : 'bg-white text-gray-900 border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo Section */}
        <Link to="/" className="flex items-center">
          <div className="text-3xl font-bold text-primary">
            Reveflow
          </div>
        </Link>

        {/* Phone Number - Center */}
        <div className="flex items-center gap-2 text-xl font-bold text-primary">
          <Phone className="h-6 w-6" />
          1-800-REVEFLOW
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-4">
          <AccessibilityToggle
            isHighContrast={isHighContrast}
            onToggle={toggleHighContrast}
          />
          
          {location.pathname !== '/signin' && (
            <Link to="/signin">
              <Button 
                variant="outline" 
                className="min-h-[44px] min-w-[120px] text-lg px-6"
              >
                Sign In
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
