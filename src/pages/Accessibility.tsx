
import React from 'react';
import { Eye, Users, Volume2, Keyboard, Smartphone, Heart } from 'lucide-react';

interface AccessibilityProps {
  isHighContrast?: boolean;
}

export const Accessibility: React.FC<AccessibilityProps> = ({ isHighContrast = false }) => {
  return (
    <div className={`min-h-screen ${isHighContrast ? 'bg-black text-white' : 'bg-white text-gray-900'}`}>
      {/* Header */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-6 text-[#4A90E2]">Accessibility Statement</h1>
          <p className="text-xl text-gray-700 mb-8 leading-relaxed">
            Reveflow is designed from the ground up to be accessible to everyone, especially seniors who may have vision, hearing, or mobility challenges.
          </p>
          <div className="bg-blue-50 rounded-lg p-6">
            <p className="text-lg text-[#4A90E2] font-semibold">
              WCAG 2.1 AA Compliant - Designed for Everyone
            </p>
          </div>
        </div>
      </section>

      {/* Accessibility Features */}
      <section className={`py-16 px-6 ${isHighContrast ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center text-gray-900">Our Accessibility Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <div className="bg-white rounded-lg p-6 shadow-lg">
              <Eye className="h-12 w-12 text-[#4A90E2] mb-4" />
              <h3 className="text-xl font-semibold mb-3">Vision Support</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Large, scalable fonts (18px minimum)</li>
                <li>• High contrast color options</li>
                <li>• No color-only information</li>
                <li>• Screen reader compatible</li>
                <li>• Zoom up to 400% without loss</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-lg">
              <Keyboard className="h-12 w-12 text-[#7FB069] mb-4" />
              <h3 className="text-xl font-semibold mb-3">Keyboard Navigation</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Full keyboard control</li>
                <li>• Clear focus indicators</li>
                <li>• Logical tab order</li>
                <li>• Skip navigation links</li>
                <li>• No keyboard traps</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-lg">
              <Volume2 className="h-12 w-12 text-[#F5A623] mb-4" />
              <h3 className="text-xl font-semibold mb-3">Audio & Sound</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Visual alternatives to sounds</li>
                <li>• Adjustable sound levels</li>
                <li>• No auto-playing audio</li>
                <li>• Optional sound cues</li>
                <li>• Text descriptions of audio</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-lg">
              <Users className="h-12 w-12 text-[#4A90E2] mb-4" />
              <h3 className="text-xl font-semibold mb-3">Cognitive Support</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Simple, consistent layout</li>
                <li>• Clear instructions</li>
                <li>• No time limits</li>
                <li>• Easy error recovery</li>
                <li>• Helpful hints available</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-lg">
              <Smartphone className="h-12 w-12 text-[#7FB069] mb-4" />
              <h3 className="text-xl font-semibold mb-3">Motor Support</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Large click targets (44px+)</li>
                <li>• No precise timing required</li>
                <li>• Drag and drop alternatives</li>
                <li>• Customizable controls</li>
                <li>• Touch-friendly design</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-lg">
              <Heart className="h-12 w-12 text-[#F5A623] mb-4" />
              <h3 className="text-xl font-semibold mb-3">Family Support</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Family can help with setup</li>
                <li>• Remote assistance features</li>
                <li>• Simple sharing controls</li>
                <li>• Patient phone support</li>
                <li>• Step-by-step tutorials</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Standards & Testing */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">Our Commitment</h2>
          
          <div className="space-y-8">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-2xl font-semibold mb-4 text-[#4A90E2]">Standards We Follow</h3>
              <ul className="text-lg text-gray-700 space-y-2 list-disc pl-6">
                <li>Web Content Accessibility Guidelines (WCAG) 2.1 Level AA</li>
                <li>Section 508 compliance for government accessibility</li>
                <li>Americans with Disabilities Act (ADA) requirements</li>
                <li>Senior-specific design best practices</li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-2xl font-semibold mb-4 text-[#4A90E2]">Regular Testing</h3>
              <ul className="text-lg text-gray-700 space-y-2 list-disc pl-6">
                <li>Automated accessibility testing on every update</li>
                <li>Manual testing with assistive technologies</li>
                <li>User testing with seniors and people with disabilities</li>
                <li>Regular audits by accessibility experts</li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-2xl font-semibold mb-4 text-[#4A90E2]">Assistive Technology Support</h3>
              <ul className="text-lg text-gray-700 space-y-2 list-disc pl-6">
                <li>Screen readers (JAWS, NVDA, VoiceOver)</li>
                <li>Voice recognition software</li>
                <li>Switch navigation devices</li>
                <li>Magnification software</li>
                <li>Alternative keyboards and mice</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-6 bg-[#4A90E2]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-white">Need Accessibility Help?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Our support team is trained to help with accessibility needs and assistive technology setup.
          </p>
          <div className="bg-white rounded-lg p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-xl font-semibold mb-2 text-[#4A90E2]">Phone Support</h4>
                <p className="text-lg text-gray-700">(555) 123-4567</p>
                <p className="text-gray-600">Monday-Friday, 9 AM - 6 PM EST</p>
              </div>
              <div>
                <h4 className="text-xl font-semibold mb-2 text-[#4A90E2]">Email Support</h4>
                <p className="text-lg text-gray-700">accessibility@reveflow.com</p>
                <p className="text-gray-600">Response within 24 hours</p>
              </div>
            </div>
            <p className="text-gray-600 mt-4 italic">
              We're committed to making Reveflow accessible to everyone. If you encounter any barriers, please let us know so we can improve.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
