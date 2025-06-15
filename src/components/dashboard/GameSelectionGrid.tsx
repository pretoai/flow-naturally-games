
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Play, Brain, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

interface GameSelectionGridProps {
  isHighContrast: boolean;
}

export const GameSelectionGrid: React.FC<GameSelectionGridProps> = ({ isHighContrast }) => {
  return (
    <div>
      {/* Section Title */}
      <h2 className="text-3xl font-bold mb-8 text-left">Your Gaming Flow</h2>
      
      {/* Game Tiles Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Solitaire Tile - Available */}
        <Card className={`${isHighContrast ? 'bg-white text-black border-2 border-black' : ''}`}>
          <CardContent className="p-6 text-center">
            <div className="w-[200px] h-[200px] bg-green-600 rounded-lg mb-6 flex items-center justify-center mx-auto">
              <div className="text-white text-8xl">♠</div>
            </div>
            <h3 className="text-2xl font-bold mb-4">Smooth Solitaire</h3>
            <div className="text-lg text-gray-600 mb-4">Last flow: Today</div>
            <Link to="/solitaire">
              <Button className="w-full min-h-[50px] text-xl font-semibold">
                FLOW INTO SOLITAIRE
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Crossword Tile - Coming Soon */}
        <Card className={`${isHighContrast ? 'bg-white text-black border-2 border-black' : ''} relative`}>
          <CardContent className="p-6 text-center">
            <div className="w-[200px] h-[200px] bg-blue-500 rounded-lg mb-6 flex items-center justify-center mx-auto opacity-50">
              <Brain className="text-white text-8xl" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Flow Crosswords</h3>
            <div className="bg-orange-500 text-white px-4 py-2 rounded-full text-lg font-bold mb-4 inline-block">
              FLOWING SOON
            </div>
            <div className="text-lg text-gray-600">Coming March 2024</div>
            <Button 
              disabled 
              className="w-full min-h-[50px] text-xl font-semibold mt-4 opacity-50"
            >
              COMING SOON
            </Button>
          </CardContent>
        </Card>

        {/* Jigsaw Tile - Coming Soon */}
        <Card className={`${isHighContrast ? 'bg-white text-black border-2 border-black' : ''} relative`}>
          <CardContent className="p-6 text-center">
            <div className="w-[200px] h-[200px] bg-purple-500 rounded-lg mb-6 flex items-center justify-center mx-auto opacity-50">
              <Users className="text-white text-8xl" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Peaceful Puzzles</h3>
            <div className="bg-orange-500 text-white px-4 py-2 rounded-full text-lg font-bold mb-4 inline-block">
              FLOWING SOON
            </div>
            <div className="text-lg text-gray-600">Coming April 2024</div>
            <Button 
              disabled 
              className="w-full min-h-[50px] text-xl font-semibold mt-4 opacity-50"
            >
              COMING SOON
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
