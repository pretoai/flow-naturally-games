
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { User, HelpCircle, LogOut, Settings } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Link, useNavigate } from 'react-router-dom';

interface DashboardHeaderProps {
  userData: {
    name: string;
    dayStreak: number;
  };
  isHighContrast: boolean;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({ userData, isHighContrast }) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const handleSignOut = () => {
    console.log('User signed out from dashboard');
    navigate('/');
  };

  return (
    <header className={`h-[100px] border-b-2 ${
      isHighContrast 
        ? 'bg-black text-white border-white' 
        : 'bg-white text-gray-900 border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        {/* Welcome Message */}
        <div className="flex-1">
          <h1 className="text-2xl font-semibold">
            {getGreeting()}, {userData.name}! Ready to flow?
          </h1>
        </div>

        {/* Daily Streak Counter */}
        <div className="flex-1 text-center">
          <div className="text-xl font-bold text-primary">
            🔥 {userData.dayStreak} Day Flow Streak!
          </div>
        </div>

        {/* User Menu */}
        <div className="flex-1 flex justify-end">
          <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="outline" 
                className="min-h-[44px] text-lg px-4 flex items-center gap-2"
              >
                <User className="h-5 w-5" />
                Account Menu
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem asChild>
                <Link to="/settings" className="flex items-center gap-2 text-lg py-3">
                  <Settings className="h-5 w-5" />
                  Account Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/help" className="flex items-center gap-2 text-lg py-3">
                  <HelpCircle className="h-5 w-5" />
                  Help
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={handleSignOut}
                className="flex items-center gap-2 text-lg py-3"
              >
                <LogOut className="h-5 w-5" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};
