
import React from 'react';
import { Heart } from 'lucide-react';

interface LoggedInFooterProps {
  isHighContrast: boolean;
}

export const LoggedInFooter: React.FC<LoggedInFooterProps> = ({ isHighContrast }) => {
  return (
    <footer 
      className={`w-full py-4 px-6 border-t ${
        isHighContrast 
          ? 'bg-black text-white border-white' 
          : 'bg-white text-gray-600 border-gray-200'
      }`}
    >
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-4">
          <span>© 2024 Reveflow v2.1.0</span>
          <span>•</span>
          <span>Basic Plan</span>
        </div>
        
        <div className="flex items-center gap-1">
          Made with <Heart className="h-4 w-4 text-red-500 fill-current" /> for our 55+ community
        </div>
      </div>
    </footer>
  );
};
