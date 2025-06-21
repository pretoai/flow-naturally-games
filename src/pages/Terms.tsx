
import React from 'react';
import { FileText, Shield, Users } from 'lucide-react';

interface TermsProps {
  isHighContrast?: boolean;
}

export const Terms: React.FC<TermsProps> = ({ isHighContrast = false }) => {
  return (
    <div className={`min-h-screen ${isHighContrast ? 'bg-black text-white' : 'bg-white text-gray-900'}`}>
      {/* Header */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-6 text-[#4A90E2]">Terms of Service</h1>
          <p className="text-xl text-gray-600 mb-4">Last updated: January 2025</p>
          <p className="text-lg text-gray-700">
            Simple, fair terms that protect both you and Reveflow while ensuring everyone has a great experience.
          </p>
        </div>
      </section>

      {/* Key Points */}
      <section className={`py-16 px-6 ${isHighContrast ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center text-gray-900">Key Points</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-lg text-center">
              <FileText className="h-12 w-12 text-[#4A90E2] mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Fair Usage</h3>
              <p className="text-gray-600">Use Reveflow for personal enjoyment and brain health - exactly what it's designed for.</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-lg text-center">
              <Shield className="h-12 w-12 text-[#7FB069] mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Your Protection</h3>
              <p className="text-gray-600">Cancel anytime, get refunds easily, and always have access to your data.</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-lg text-center">
              <Users className="h-12 w-12 text-[#F5A623] mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Family Friendly</h3>
              <p className="text-gray-600">Appropriate content for all ages, with family sharing features built in.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Terms */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-[#4A90E2]">Beta Program Terms</h3>
              <ul className="text-lg text-gray-700 space-y-2 list-disc pl-6">
                <li>Beta access is completely free during the testing period</li>
                <li>You may be asked to provide feedback to help improve the platform</li>
                <li>Beta features may change or be removed as we develop the service</li>
                <li>No credit card required for beta participation</li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-4 text-[#4A90E2]">Account Responsibilities</h3>
              <ul className="text-lg text-gray-700 space-y-2 list-disc pl-6">
                <li>Keep your account information accurate and up to date</li>
                <li>Don't share your account with people outside your family</li>
                <li>Let us know if you notice any suspicious activity</li>
                <li>Use the platform respectfully and considerately</li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-4 text-[#4A90E2]">Family Sharing</h3>
              <ul className="text-lg text-gray-700 space-y-2 list-disc pl-6">
                <li>Up to 6 family members can share one account</li>
                <li>The primary account holder is responsible for the account</li>
                <li>Family members can see shared achievements and progress</li>
                <li>Privacy settings allow you to control what's shared</li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-4 text-[#4A90E2]">Cancellation & Refunds</h3>
              <ul className="text-lg text-gray-700 space-y-2 list-disc pl-6">
                <li>Cancel anytime with one phone call or email</li>
                <li>Full refund within 14 days of subscription</li>
                <li>No long-term contracts or commitments</li>
                <li>Keep access until the end of your billing period</li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-4 text-[#4A90E2]">Questions?</h3>
              <p className="text-lg text-gray-700 mb-4">
                These terms are meant to be clear and fair. If you have any questions:
              </p>
              <div className="bg-gray-50 rounded-lg p-6">
                <p className="text-lg"><strong>Phone:</strong> (555) 123-4567</p>
                <p className="text-lg"><strong>Email:</strong> legal@reveflow.com</p>
                <p className="text-gray-600 mt-2">We're here to help explain anything that's unclear</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
