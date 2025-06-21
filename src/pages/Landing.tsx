import React from 'react';
import { Button } from '@/components/ui/button';
import { Play, Users, Brain, Shield, Lock, Star, Phone, Eye, Target, Globe, Heart, CheckCircle, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

interface LandingProps {
  isHighContrast: boolean;
}

export const Landing: React.FC<LandingProps> = ({ isHighContrast }) => {
  return (
    <div className={`${isHighContrast ? 'bg-black text-white' : 'bg-white'}`}>
      {/* Hero Section */}
      <section className={`px-6 py-20 ${
        isHighContrast ? 'bg-black' : 'bg-gradient-to-b from-blue-50 to-white'
      }`}>
        <div className="max-w-6xl mx-auto text-center">
          {/* Main Headline */}
          <h1 className="text-5xl lg:text-6xl font-bold mb-8 text-[#4A90E2] leading-tight">
            Finally, Games Designed for Your Eyes and Your Mind
          </h1>
          
          {/* Sub-headline */}
          <p className="text-2xl lg:text-3xl mb-12 text-gray-700 leading-relaxed max-w-4xl mx-auto">
            Brain-healthy gaming that flows naturally for seniors and families. No downloads, no complications, just fun.
          </p>

          {/* Trust Elements Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12 max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-2 text-lg font-semibold text-green-600">
              <CheckCircle className="h-6 w-6" />
              No Hidden Fees
            </div>
            <div className="flex items-center justify-center gap-2 text-lg font-semibold text-green-600">
              <Shield className="h-6 w-6" />
              Family Safe
            </div>
            <div className="flex items-center justify-center gap-2 text-lg font-semibold text-green-600">
              <Star className="h-6 w-6" />
              14-Day Free Trial
            </div>
            <div className="flex items-center justify-center gap-2 text-lg font-semibold text-green-600">
              <Phone className="h-6 w-6" />
              Phone Support
            </div>
          </div>

          {/* Primary CTA */}
          <div className="mb-8">
            <Link to="/register">
              <Button className="h-[60px] w-[300px] text-xl font-semibold bg-[#4A90E2] hover:bg-[#357ABD]">
                Start Your Free Beta Trial
              </Button>
            </Link>
          </div>

          {/* Secondary Information */}
          <div className="text-xl text-gray-600 mb-8">
            Join 500+ beta families already playing together
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-6 text-lg text-gray-600">
            <span>✓ Designed by cognitive health experts</span>
            <span>✓ WCAG 2.1 AA Accessible</span>
            <span>✓ No credit card required</span>
          </div>
        </div>
      </section>

      {/* About Section - Target Audience Dual Messaging */}
      <section id="about" className={`py-16 px-6 ${
        isHighContrast ? 'bg-gray-900' : 'bg-gray-50'
      }`}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* For Seniors */}
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <h2 className="text-3xl font-bold mb-6 text-[#4A90E2]">Keep Your Mind Sharp While Having Fun</h2>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <Brain className="h-6 w-6 text-[#4A90E2] mt-1" />
                  <div>
                    <div className="font-semibold text-lg">Proven memory improvement</div>
                    <div className="text-gray-600">40% better recall in 3 months</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Eye className="h-6 w-6 text-[#4A90E2] mt-1" />
                  <div>
                    <div className="font-semibold text-lg">Actually readable</div>
                    <div className="text-gray-600">Large fonts, high contrast, simple navigation</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Globe className="h-6 w-6 text-[#4A90E2] mt-1" />
                  <div>
                    <div className="font-semibold text-lg">No downloads needed</div>
                    <div className="text-gray-600">Works in any web browser</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-6 w-6 text-[#4A90E2] mt-1" />
                  <div>
                    <div className="font-semibold text-lg">Real human support</div>
                    <div className="text-gray-600">Call us anytime for help</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Heart className="h-6 w-6 text-[#4A90E2] mt-1" />
                  <div>
                    <div className="font-semibold text-lg">Familiar games</div>
                    <div className="text-gray-600">Solitaire, crosswords, puzzles you already love</div>
                  </div>
                </div>
              </div>
              <blockquote className="text-xl italic text-[#4A90E2] border-l-4 border-[#4A90E2] pl-4">
                "Finally, games I can actually see and enjoy!"
                <footer className="text-gray-600 mt-2">- Margaret, 68, Phoenix</footer>
              </blockquote>
            </div>

            {/* For Families */}
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <h2 className="text-3xl font-bold mb-6 text-[#7FB069]">Connect Across Generations Through Gaming</h2>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <Users className="h-6 w-6 text-[#7FB069] mt-1" />
                  <div>
                    <div className="font-semibold text-lg">Share the fun</div>
                    <div className="text-gray-600">Play together from anywhere</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Target className="h-6 w-6 text-[#7FB069] mt-1" />
                  <div>
                    <div className="font-semibold text-lg">Gentle progress tracking</div>
                    <div className="text-gray-600">Celebrate wins together</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Heart className="h-6 w-6 text-[#7FB069] mt-1" />
                  <div>
                    <div className="font-semibold text-lg">Peace of mind</div>
                    <div className="text-gray-600">Know your loved one is staying mentally active</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Shield className="h-6 w-6 text-[#7FB069] mt-1" />
                  <div>
                    <div className="font-semibold text-lg">100% safe environment</div>
                    <div className="text-gray-600">No ads, scams, or inappropriate content</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-6 w-6 text-[#7FB069] mt-1" />
                  <div>
                    <div className="font-semibold text-lg">Family admin features</div>
                    <div className="text-gray-600">Help manage accounts and settings</div>
                  </div>
                </div>
              </div>
              <blockquote className="text-xl italic text-[#7FB069] border-l-4 border-[#7FB069] pl-4">
                "My grandkids love celebrating my Solitaire wins!"
                <footer className="text-gray-600 mt-2">- Robert, 72, Tampa</footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Research & Credibility */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12 text-gray-900">
            The Science Behind Brain-Healthy Gaming
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="text-6xl font-bold text-[#4A90E2] mb-4">40%</div>
              <div className="text-xl font-semibold mb-2">Memory Improvement</div>
              <div className="text-gray-600">University of Rochester</div>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold text-[#7FB069] mb-4">70%</div>
              <div className="text-xl font-semibold mb-2">Lower Cognitive Decline Risk</div>
              <div className="text-gray-600">Rush Alzheimer's Center</div>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold text-[#F5A623] mb-4">50%</div>
              <div className="text-xl font-semibold mb-2">Reduced Depression</div>
              <div className="text-gray-600">Stanford Research</div>
            </div>
          </div>

          <p className="text-xl text-gray-700 max-w-4xl mx-auto mb-8">
            Independent studies show that cognitive gaming, especially with social elements, provides measurable brain health benefits for adults 55+. Reveflow games are designed specifically around these research findings.
          </p>

          <div className="text-lg text-[#4A90E2] font-semibold">
            Recommended by cognitive health specialists and senior wellness programs
          </div>
        </div>
      </section>

      {/* Games Preview */}
      <section id="games" className={`py-16 px-6 ${
        isHighContrast ? 'bg-gray-900' : 'bg-blue-50'
      }`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
            Games You'll Actually Want to Play
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Solitaire Suite */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="h-48 bg-green-600 flex items-center justify-center">
                <div className="text-white text-6xl">♠</div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-3">Classic Solitaire</h3>
                <p className="text-lg text-gray-600 mb-4">
                  Klondike, Spider, and FreeCell with cards you can actually see
                </p>
                <div className="space-y-2 text-base">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Undo moves
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Hints available
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    No time pressure
                  </div>
                </div>
              </div>
            </div>

            {/* Daily Crosswords */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="h-48 bg-blue-500 flex items-center justify-center">
                <Brain className="text-white text-6xl" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-3">Word Challenges</h3>
                <p className="text-lg text-gray-600 mb-4">
                  Crosswords and word searches sized for comfort
                </p>
                <div className="space-y-2 text-base">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Adjustable difficulty
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Helpful hints
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Daily brain workout
                  </div>
                </div>
              </div>
            </div>

            {/* Scenic Puzzles */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="h-48 bg-purple-500 flex items-center justify-center">
                <Users className="text-white text-6xl" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-3">Relaxing Puzzles</h3>
                <p className="text-lg text-gray-600 mb-4">
                  Beautiful scenery puzzles from 50 to 1000 pieces
                </p>
                <div className="space-y-2 text-base">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Zoom controls
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Edge sorting
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Save progress
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center text-xl text-gray-600">
            More games added monthly based on your feedback
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section id="support" className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12 text-gray-900">
            Support That Actually Helps
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Phone Support */}
            <div className="bg-gray-50 rounded-lg p-8 shadow-lg">
              <Phone className="h-16 w-16 text-[#4A90E2] mx-auto mb-6" />
              <h3 className="text-2xl font-semibold mb-4">Real People, Real Help</h3>
              <p className="text-lg text-gray-600 mb-4">
                Call (555) 123-4567 and speak with a patient, friendly person who understands technology can be frustrating.
              </p>
              <div className="text-sm text-gray-500">
                Monday-Friday, 9 AM - 6 PM EST
              </div>
            </div>

            {/* Email Support */}
            <div className="bg-gray-50 rounded-lg p-8 shadow-lg">
              <Shield className="h-16 w-16 text-[#7FB069] mx-auto mb-6" />
              <h3 className="text-2xl font-semibold mb-4">Family Support</h3>
              <p className="text-lg text-gray-600 mb-4">
                Adult children can help manage accounts and settings. We'll walk your family through everything together.
              </p>
              <div className="text-sm text-gray-500">
                support@reveflow.com
              </div>
            </div>

            {/* Video Tutorials */}
            <div className="bg-gray-50 rounded-lg p-8 shadow-lg">
              <Play className="h-16 w-16 text-[#F5A623] mx-auto mb-6" />
              <h3 className="text-2xl font-semibold mb-4">Step-by-Step Guides</h3>
              <p className="text-lg text-gray-600 mb-4">
                Clear, slow-paced video tutorials that you can pause and replay as many times as you need.
              </p>
              <div className="text-sm text-gray-500">
                Available 24/7 in your account
              </div>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-8">
            <h3 className="text-2xl font-bold mb-4 text-[#4A90E2]">We're Here for You</h3>
            <p className="text-xl text-gray-700">
              No question is too simple. No problem is too small. We're dedicated to making sure you have a wonderful experience with Reveflow.
            </p>
          </div>
        </div>
      </section>

      {/* Beta Program CTA */}
      <section className="py-16 px-6 bg-[#4A90E2]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 text-white">
            Ready to Keep Your Mind Sharp While Having Fun?
          </h2>
          <p className="text-2xl text-blue-100 mb-12">
            Join 500+ beta families enjoying brain-healthy gaming designed specifically for seniors and their families.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link to="/register">
              <Button className="h-[60px] w-[350px] text-xl font-semibold bg-white text-[#4A90E2] hover:bg-gray-100">
                Join Beta Program - FREE
                <div className="text-sm font-normal">No credit card required</div>
              </Button>
            </Link>
            
            <Button 
              variant="outline" 
              className="h-[50px] w-[250px] text-lg border-white text-white hover:bg-white hover:text-[#4A90E2]"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call Us: (555) 123-4567
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-6 text-lg text-blue-100">
            <span>✅ 100% Free during beta</span>
            <span>✅ Family-safe environment</span>
            <span>✅ Cancel anytime</span>
            <span>✅ Patient phone support</span>
          </div>

          <div className="mt-6 text-xl text-yellow-300">
            Beta spots remaining: 247 of 1,000
          </div>
        </div>
      </section>
    </div>
  );
};
