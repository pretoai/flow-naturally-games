
import React from 'react';
import { Button } from '@/components/ui/button';
import { AccessibilityToggle } from '@/components/ui/accessibility-toggle';
import { Phone, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface HeaderProps {
  isHighContrast: boolean;
  onToggleContrast: () => void;
  isAuthenticated?: boolean;
  onSignOut?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isHighContrast,
  onToggleContrast,
  isAuthenticated = false,
  onSignOut,
}) => {
  const location = useLocation();

  return (
    <header 
      className={`w-full border-b-2 ${
        isHighContrast 
          ? 'bg-black text-white border-white' 
          : 'bg-white text-gray-900 border-gray-200'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Brand */}
          <Link to="/" className="flex items-center">
            <div className="text-3xl font-bold text-primary">
              Reveflow
            </div>
            <div className="ml-3 text-lg text-muted-foreground hidden sm:block">
              Where Gaming Flows Naturally
            </div>
          </Link>

          {/* Right Side Navigation */}
          <div className="flex items-center gap-4">
            {/* Support Phone Number */}
            <div className="flex items-center gap-2 text-lg font-semibold text-primary">
              <Phone className="h-5 w-5" />
              <span className="hidden md:inline">1-800-BRAIN-55</span>
              <span className="md:hidden">Support</span>
            </div>

            {/* Accessibility Toggle */}
            <AccessibilityToggle
              isHighContrast={isHighContrast}
              onToggle={onToggleContrast}
            />

            {/* Authentication Actions */}
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <Link to="/dashboard">
                  <Button className="min-h-[44px] text-lg px-6">
                    My Flow
                  </Button>
                </Link>
                <Link to="/settings">
                  <Button variant="outline" size="icon" className="min-h-[44px] min-w-[44px]">
                    <User className="h-5 w-5" />
                    <span className="sr-only">Account Settings</span>
                  </Button>
                </Link>
                <Button 
                  variant="ghost" 
                  onClick={onSignOut}
                  className="min-h-[44px] text-lg"
                >
                  Sign Out
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                {location.pathname !== '/signin' && (
                  <Link to="/signin">
                    <Button variant="outline" className="min-h-[44px] text-lg px-6">
                      Sign In
                    </Button>
                  </Link>
                )}
                {location.pathname !== '/register' && (
                  <Link to="/register">
                    <Button className="min-h-[44px] text-lg px-6">
                      Start Your Flow
                    </Button>
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
