
import React from 'react';
import { Phone, Mail, Shield, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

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
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Company Information */}
        <div className="text-center mb-8">
          <div className="text-3xl font-bold text-[#4A90E2] mb-2">
            Reveflow - Where Gaming Flows Naturally
          </div>
          <div className="text-xl text-gray-600">
            Brain-healthy gaming designed for seniors and families
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Contact Information */}
          <div>
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Phone className="h-5 w-5" />
              Contact Information
            </h3>
            <div className="space-y-3 text-lg">
              <div>
                <div className="font-semibold text-[#4A90E2]">Phone:</div>
                <div>(555) 123-4567</div>
                <div className="text-sm text-gray-600">(Monday-Friday, 9 AM - 6 PM EST)</div>
              </div>
              <div>
                <div className="font-semibold text-[#4A90E2]">Email:</div>
                <div>support@reveflow.com</div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2 text-lg">
              <div><Link to="/about" className="hover:text-[#4A90E2] transition-colors">About Reveflow</Link></div>
              <div><Link to="/privacy" className="hover:text-[#4A90E2] transition-colors">Privacy Policy</Link></div>
              <div><Link to="/terms" className="hover:text-[#4A90E2] transition-colors">Terms of Service</Link></div>
              <div><Link to="/accessibility" className="hover:text-[#4A90E2] transition-colors">Accessibility Statement</Link></div>
              <div><Link to="/support" className="hover:text-[#4A90E2] transition-colors">Contact Support</Link></div>
            </div>
          </div>

          {/* Trust & Security */}
          <div>
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Trust & Security
            </h3>
            <div className="space-y-2 text-lg">
              <div>• 100% Ad-Free Experience</div>
              <div>• Bank-Level Security</div>
              <div>• Privacy Guaranteed</div>
              <div>• Family-Safe Gaming</div>
              <div>• WCAG 2.1 AA Accessible</div>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="text-center mb-8">
          <h3 className="text-xl font-semibold mb-4">Connect With Us</h3>
          <div className="flex justify-center gap-6 text-lg">
            <a href="#facebook" className="hover:text-[#4A90E2] transition-colors">Facebook</a>
            <a href="#instagram" className="hover:text-[#4A90E2] transition-colors">Instagram</a>
            <a href="#linkedin" className="hover:text-[#4A90E2] transition-colors">LinkedIn</a>
          </div>
        </div>

        {/* Legal Footer */}
        <div className="border-t border-gray-300 pt-6 text-center">
          <div className="text-base text-gray-600 mb-2">
            © 2025 Reveflow. All rights reserved.
          </div>
          <div className="text-sm text-gray-500">
            Games are not medical devices and are not intended to diagnose, treat, cure, or prevent any disease.
          </div>
        </div>
      </div>
    </footer>
  );
};
