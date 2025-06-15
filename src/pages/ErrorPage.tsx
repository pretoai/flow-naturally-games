
import React from 'react';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Phone, Mail, ArrowLeft, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ErrorPageProps {
  isHighContrast?: boolean;
  errorType?: 'connection' | 'game' | 'general';
}

export const ErrorPage: React.FC<ErrorPageProps> = ({ 
  isHighContrast = false, 
  errorType = 'general' 
}) => {
  const getErrorMessage = () => {
    switch (errorType) {
      case 'connection':
        return "The flow connection seems slow";
      case 'game':
        return "Your gaming flow was interrupted";
      default:
        return "That flow path isn't working right now";
    }
  };

  const handleRestartFlow = () => {
    window.location.reload();
  };

  return (
    <div className={`min-h-screen flex items-center justify-center ${
      isHighContrast ? 'bg-black text-white' : 'bg-gray-50'
    }`}>
      <div className="max-w-2xl mx-auto px-6 py-8 text-center">
        {/* Error Message Container */}
        <div className="mb-8">
          <div className="mb-6">
            <AlertTriangle className={`h-16 w-16 mx-auto mb-4 ${
              isHighContrast ? 'text-yellow-400' : 'text-orange-500'
            }`} />
          </div>
          
          <h1 className="text-4xl font-bold mb-4">
            Let's get your flow back
          </h1>
          
          <p className="text-xl mb-8">
            {getErrorMessage()}
          </p>
        </div>

        {/* Solution Options */}
        <div className="space-y-4 mb-8">
          <Button 
            onClick={handleRestartFlow}
            className="w-full min-h-[60px] text-xl font-semibold"
          >
            <RotateCcw className="h-6 w-6 mr-3" />
            Restart Your Flow
          </Button>
          
          <Link to="/dashboard" className="block">
            <Button 
              variant="outline"
              className="w-full min-h-[50px] text-lg"
            >
              Try a Different Flow Game
            </Button>
          </Link>
          
          <Button 
            variant="outline"
            className="w-full min-h-[50px] text-lg"
            onClick={() => window.open('tel:1-800-BRAIN-55')}
          >
            <Phone className="h-5 w-5 mr-3" />
            Call Flow Support: 1-800-BRAIN-55
          </Button>
        </div>

        {/* Additional Support */}
        <div className="space-y-3 mb-8">
          <div className="flex justify-center gap-6 text-lg">
            <Button variant="link" className="p-0 text-lg">
              <Mail className="h-5 w-5 mr-2" />
              Send us a flow message
            </Button>
          </div>
          
          <div className="flex justify-center gap-6 text-lg">
            <Link to="/help">
              <Button variant="link" className="p-0 text-lg">
                Flow help questions
              </Button>
            </Link>
          </div>
          
          <div>
            <Link to="/dashboard">
              <Button variant="link" className="p-0 text-lg">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to My Flow
              </Button>
            </Link>
          </div>
        </div>

        {/* Reassurance Section */}
        <div className={`p-6 rounded-lg ${
          isHighContrast ? 'bg-gray-800' : 'bg-blue-50'
        }`}>
          <div className="space-y-3 text-lg">
            <p className="font-semibold">
              Don't worry - your flow progress is always saved
            </p>
            <p>
              Flow usually restores itself in a few minutes
            </p>
            <p className="text-base">
              Our flow support team is available 8 AM - 8 PM EST
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
