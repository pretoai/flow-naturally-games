
import React from 'react';
import { Button } from '@/components/ui/button';
import { Play, Users, Brain, Shield, Lock, Star, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

interface LandingProps {
  isHighContrast: boolean;
}

export const Landing: React.FC<LandingProps> = ({ isHighContrast }) => {
  return (
    <div className={`${isHighContrast ? 'bg-black text-white' : 'bg-white'}`}>
      {/* Hero Section - 600px height, centered content */}
      <section className={`flex flex-col justify-center items-center px-6 py-20 ${
        isHighContrast ? 'bg-black' : 'bg-gradient-to-b from-blue-50 to-white'
      }`}>
        <div className="max-w-4xl text-center">
          {/* Main Headline */}
          <h1 className="text-5xl font-bold mb-8 text-[#003366] leading-tight">
            Brain-Healthy Games Designed for You
          </h1>
          
          {/* Subheadline */}
          <p className="text-2xl mb-10 text-gray-600 leading-relaxed max-w-3xl mx-auto">
            At Reveflow, gaming flows naturally - no frustration, just fun
          </p>

          {/* Primary CTA Button */}
          <div className="mb-6">
            <Link to="/register">
              <Button className="h-[60px] w-[300px] text-2xl font-semibold">
                START YOUR FLOW
              </Button>
            </Link>
          </div>

          {/* Trust Disclaimer */}
          <div className="text-xl text-gray-500 mb-12">
            No Credit Card Required
          </div>

          {/* Trust Badges Row */}
          <div className="flex flex-wrap justify-center gap-8">
            <div className="flex items-center gap-3 text-xl font-semibold text-gray-700">
              <Shield className="h-8 w-8 text-green-600" />
              No Hidden Fees
            </div>
            <div className="flex items-center gap-3 text-xl font-semibold text-gray-700">
              <Lock className="h-8 w-8 text-blue-600" />
              Family Safe
            </div>
            <div className="flex items-center gap-3 text-xl font-semibold text-gray-700">
              <Phone className="h-8 w-8 text-purple-600" />
              Human Support
            </div>
          </div>
        </div>
      </section>

      {/* Game Preview Section */}
      <section className={`py-16 px-6 ${
        isHighContrast ? 'bg-gray-900' : 'bg-gray-50'
      }`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
            Find Your Perfect Gaming Flow
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Solitaire Tile */}
            <div className="flex flex-col items-center text-center">
              <div className="w-[200px] h-[200px] bg-green-600 rounded-lg mb-6 flex items-center justify-center shadow-lg">
                <div className="text-white text-8xl">♠</div>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900">Smooth Solitaire</h3>
              <p className="text-lg text-gray-600 mt-2">Classic card game with large, clear cards</p>
            </div>

            {/* Crossword Tile */}
            <div className="flex flex-col items-center text-center">
              <div className="w-[200px] h-[200px] bg-blue-500 rounded-lg mb-6 flex items-center justify-center shadow-lg">
                <Brain className="text-white text-8xl" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900">Flow Crosswords</h3>
              <p className="text-lg text-gray-600 mt-2">Daily word puzzles for mental fitness</p>
            </div>

            {/* Jigsaw Tile */}
            <div className="flex flex-col items-center text-center">
              <div className="w-[200px] h-[200px] bg-purple-500 rounded-lg mb-6 flex items-center justify-center shadow-lg">
                <Users className="text-white text-8xl" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900">Peaceful Puzzles</h3>
              <p className="text-lg text-gray-600 mt-2">Beautiful jigsaw puzzles</p>
            </div>

            {/* Demo Tile */}
            <div className="flex flex-col items-center text-center">
              <div className="w-[200px] h-[200px] bg-orange-500 rounded-lg mb-6 flex items-center justify-center shadow-lg">
                <Play className="text-white text-8xl" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900">Experience the Flow</h3>
              <p className="text-lg text-gray-600 mt-2">Try our demo</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <blockquote className="text-3xl italic mb-8 text-blue-900 leading-relaxed">
            "Reveflow makes gaming simple and enjoyable - finally!"
          </blockquote>
          
          <div className="text-xl text-gray-600 mb-6">
            - Margaret, 67, Florida
          </div>
          
          <div className="flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="h-10 w-10 text-yellow-400 fill-current" />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className={`py-16 px-6 ${
        isHighContrast ? 'bg-gray-900' : 'bg-blue-50'
      }`}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12 text-blue-900">
            Simple, Flow-Friendly Pricing
          </h2>
          
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto">
            <div className="text-5xl font-bold text-blue-900 mb-4">$9.99</div>
            <div className="text-2xl text-gray-700 mb-6">per month</div>
            <p className="text-xl text-gray-700 mb-8">
              Includes family flow sharing for up to 6 people
            </p>
            <Link to="/register">
              <Button className="h-[60px] text-2xl px-8 w-full font-semibold">
                Begin Your Flow Journey
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-semibold mb-6 flex items-center justify-center gap-3">
            <Phone className="h-8 w-8" />
            Questions? We're Here to Help
          </h3>
          <p className="text-2xl text-gray-700 mb-6">
            Our friendly support team is ready to assist you
          </p>
          <div className="text-4xl font-bold text-primary mb-4">
            1-800-REVEFLOW
          </div>
          <div className="text-xl text-gray-600">
            Monday-Friday 8AM-8PM EST • Saturday-Sunday 9AM-5PM EST
          </div>
        </div>
      </section>
    </div>
  );
};
