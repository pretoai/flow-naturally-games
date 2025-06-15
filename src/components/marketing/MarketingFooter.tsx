
import React from 'react';
import { Phone, Mail, Shield, Heart } from 'lucide-react';

interface MarketingFooterProps {
  isHighContrast: boolean;
}

export const MarketingFooter: React.FC<MarketingFooterProps> = ({ isHighContrast }) => {
  return (
    <footer className={`w-full mt-auto ${
      isHighContrast 
        ? 'bg-black text-white border-white' 
        : 'bg-gray-50 text-gray-900 border-gray-200'
    } border-t-2`}>
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Support */}
          <div>
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Phone className="h-5 w-5" />
              We're Here to Help
            </h3>
            <div className="space-y-3 text-lg">
              <div>
                <div className="font-semibold text-primary">Call us anytime:</div>
                <div>1-800-REVEFLOW</div>
              </div>
              <div>
                <div className="font-semibold text-primary">Email us:</div>
                <div>support@reveflow.com</div>
              </div>
              <div className="text-base text-muted-foreground">
                Monday-Friday 8AM-8PM EST<br />
                Saturday-Sunday 9AM-5PM EST
              </div>
            </div>
          </div>

          {/* Trust & Security */}
          <div>
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Your Security Matters
            </h3>
            <div className="space-y-2 text-lg">
              <div>• 100% Ad-Free Experience</div>
              <div>• Bank-Level Security</div>
              <div>• Privacy Guaranteed</div>
              <div>• Family-Safe Gaming</div>
            </div>
          </div>

          {/* About Reveflow */}
          <div>
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Heart className="h-5 w-5" />
              Made for You
            </h3>
            <div className="text-lg leading-relaxed">
              Reveflow is designed specifically for adults 55+ who want 
              brain-healthy games that are easy to use, enjoyable, and 
              bring families together.
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-300 text-center text-base text-muted-foreground">
          <div>© 2024 Reveflow. All rights reserved. | Privacy Policy | Terms of Service</div>
          <div className="mt-2">Proudly serving the 55+ gaming community</div>
        </div>
      </div>
    </footer>
  );
};
