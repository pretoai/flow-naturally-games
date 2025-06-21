
import React from 'react';
import { Button } from '@/components/ui/button';
import { AccessibilityToggle } from '@/components/ui/accessibility-toggle';
import { Phone } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAccessibility } from '@/hooks/useAccessibility';

interface MarketingHeaderProps {
  isHighContrast: boolean;
}

export const MarketingHeader: React.FC<MarketingHeaderProps> = ({ isHighContrast }) => {
  const { toggleHighContrast } = useAccessibility();
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (sectionId: string) => {
    if (location.pathname !== '/') {
      // If not on home page, navigate to home page with hash
      navigate(`/#${sectionId}`);
    } else {
      // If on home page, scroll to section
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 h-20 border-b-2 ${
      isHighContrast 
        ? 'bg-black text-white border-white' 
        : 'bg-white text-gray-900 border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo Section */}
        <Link to="/" className="flex items-center">
          <div className="text-3xl font-bold text-[#4A90E2]">
            Reveflow
          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-lg">
          <button 
            onClick={() => handleNavClick('about')} 
            className="hover:text-[#4A90E2] transition-colors cursor-pointer"
          >
            About
          </button>
          <button 
            onClick={() => handleNavClick('games')} 
            className="hover:text-[#4A90E2] transition-colors cursor-pointer"
          >
            Games
          </button>
          <button 
            onClick={() => handleNavClick('support')} 
            className="hover:text-[#4A90E2] transition-colors cursor-pointer"
          >
            Support
          </button>
        </nav>

        {/* Phone Number - Center */}
        <div className="flex items-center gap-2 text-xl font-bold text-[#F5A623]">
          <Phone className="h-6 w-6" />
          <a href="tel:5551234567" className="hover:underline">
            (555) 123-4567
          </a>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-4">
          <AccessibilityToggle
            isHighContrast={isHighContrast}
            onToggle={toggleHighContrast}
          />
          
          <Link to="/register">
            <Button className="h-[50px] min-w-[140px] text-lg px-6 bg-[#4A90E2] hover:bg-[#357ABD]">
              Join Beta
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
};
