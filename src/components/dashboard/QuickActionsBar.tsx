
import React from 'react';
import { Button } from '@/components/ui/button';
import { Settings, Users, HelpCircle, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';

interface QuickActionsBarProps {
  isHighContrast: boolean;
}

export const QuickActionsBar: React.FC<QuickActionsBarProps> = ({ isHighContrast }) => {
  return (
    <div className={`h-[80px] border-t-2 mt-auto ${
      isHighContrast 
        ? 'bg-black text-white border-white' 
        : 'bg-white text-gray-900 border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-center">
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/settings">
            <Button 
              variant="outline" 
              className="min-h-[44px] text-lg px-6 flex items-center gap-2"
            >
              <Settings className="h-5 w-5" />
              Flow Settings
            </Button>
          </Link>
          
          <Link to="/family">
            <Button 
              variant="outline" 
              className="min-h-[44px] text-lg px-6 flex items-center gap-2"
            >
              <Users className="h-5 w-5" />
              Family Flow
            </Button>
          </Link>
          
          <Link to="/help">
            <Button 
              variant="outline" 
              className="min-h-[44px] text-lg px-6 flex items-center gap-2"
            >
              <HelpCircle className="h-5 w-5" />
              Get Flow Help
            </Button>
          </Link>
          
          <Link to="/challenges">
            <Button 
              variant="outline" 
              className="min-h-[44px] text-lg px-6 flex items-center gap-2"
            >
              <Trophy className="h-5 w-5" />
              Daily Flow Challenge
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
