
import React from 'react';
import { Shield, Lock, Eye, Users } from 'lucide-react';

interface PrivacyProps {
  isHighContrast?: boolean;
}

export const Privacy: React.FC<PrivacyProps> = ({ isHighContrast = false }) => {
  return (
    <div className={`min-h-screen ${isHighContrast ? 'bg-black text-white' : 'bg-white text-gray-900'}`}>
      {/* Header */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-6 text-[#4A90E2]">Privacy Policy</h1>
          <p className="text-xl text-gray-600 mb-4">Last updated: January 2025</p>
          <p className="text-lg text-gray-700">
            Your privacy and security are our highest priorities. This policy explains how we protect your information.
          </p>
        </div>
      </section>

      {/* Privacy Principles */}
      <section className={`py-16 px-6 ${isHighContrast ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center text-gray-900">Our Privacy Principles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-lg text-center">
              <Shield className="h-12 w-12 text-[#4A90E2] mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Data Protection</h3>
              <p className="text-gray-600">Bank-level encryption protects your information</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-lg text-center">
              <Lock className="h-12 w-12 text-[#7FB069] mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Secure Storage</h3>
              <p className="text-gray-600">Your data is stored securely and never sold</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-lg text-center">
              <Eye className="h-12 w-12 text-[#F5A623] mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Full Transparency</h3>
              <p className="text-gray-600">You always know what data we collect and why</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-lg text-center">
              <Users className="h-12 w-12 text-[#4A90E2] mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Your Control</h3>
              <p className="text-gray-600">Delete your data anytime with one phone call</p>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Policy */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-[#4A90E2]">Information We Collect</h3>
              <ul className="text-lg text-gray-700 space-y-2 list-disc pl-6">
                <li>Account information (name, email, phone number)</li>
                <li>Game progress and achievements</li>
                <li>Family member connections (if you choose to add them)</li>
                <li>Support interactions for better service</li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-4 text-[#4A90E2]">How We Use Your Information</h3>
              <ul className="text-lg text-gray-700 space-y-2 list-disc pl-6">
                <li>Provide and improve our gaming platform</li>
                <li>Enable family sharing features</li>
                <li>Offer customer support</li>
                <li>Send important account updates</li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-4 text-[#4A90E2]">What We Don't Do</h3>
              <ul className="text-lg text-gray-700 space-y-2 list-disc pl-6">
                <li>We never sell your personal information</li>
                <li>We don't show ads or share data with advertisers</li>
                <li>We don't track you across other websites</li>
                <li>We don't share your game data without permission</li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-4 text-[#4A90E2]">Your Rights</h3>
              <ul className="text-lg text-gray-700 space-y-2 list-disc pl-6">
                <li>Access your data anytime</li>
                <li>Correct any inaccurate information</li>
                <li>Delete your account and all data</li>
                <li>Opt out of non-essential communications</li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-4 text-[#4A90E2]">Contact Us</h3>
              <p className="text-lg text-gray-700 mb-4">
                If you have any questions about this privacy policy or your data:
              </p>
              <div className="bg-gray-50 rounded-lg p-6">
                <p className="text-lg"><strong>Phone:</strong> (555) 123-4567</p>
                <p className="text-lg"><strong>Email:</strong> privacy@reveflow.com</p>
                <p className="text-gray-600 mt-2">Available Monday-Friday, 9 AM - 6 PM EST</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
