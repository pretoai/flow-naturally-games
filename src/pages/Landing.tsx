
import React from 'react';
import { Button } from '@/components/ui/button';
import { TrustBadges } from '@/components/common/TrustBadges';
import { Play, Users, Brain, CheckCircle, ArrowRight, Phone, Shield, Lock, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

interface LandingProps {
  isHighContrast: boolean;
}

export const Landing: React.FC<LandingProps> = ({ isHighContrast }) => {
  return (
    <div className={`min-h-screen ${isHighContrast ? 'bg-black text-white' : 'bg-white'}`}>
      {/* Header Bar - Fixed 80px height */}
      <header className={`fixed top-0 left-0 right-0 z-50 h-20 border-b-2 ${
        isHighContrast 
          ? 'bg-black text-white border-white' 
          : 'bg-white text-gray-900 border-gray-200'
      }`}>
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo Section */}
          <Link to="/" className="text-2xl font-bold text-primary">
            Reveflow
          </Link>

          {/* Phone Number Section - Center */}
          <div className="flex items-center gap-2 text-xl font-bold text-primary">
            <Phone className="h-6 w-6" />
            1-800-REVEFLOW
          </div>

          {/* Sign In Button - Right */}
          <Link to="/signin">
            <Button 
              variant="outline" 
              className="min-h-[44px] min-w-[120px] text-lg"
            >
              Sign In
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section - 600px height, centered content */}
      <section className="pt-20 h-[600px] flex flex-col justify-center items-center px-6">
        <div className="max-w-4xl text-center">
          {/* Main Headline - 36px font, dark blue */}
          <h1 className="text-4xl font-bold mb-10 text-[#003366] leading-tight">
            Brain-Healthy Games Designed for You
          </h1>
          
          {/* Subheadline - 22px font, medium gray, 40px margin */}
          <p className="text-2xl mb-10 text-gray-600 leading-relaxed max-w-3xl mx-auto">
            At Reveflow, gaming flows naturally - no frustration, just fun
          </p>

          {/* Primary CTA Button - 60px height, 300px width, 22px font */}
          <div className="mb-4">
            <Link to="/register">
              <Button className="h-[60px] w-[300px] text-xl font-semibold">
                START YOUR FLOW
              </Button>
            </Link>
          </div>

          {/* Trust Disclaimer */}
          <div className="text-lg text-gray-500 mb-15">
            No Credit Card Required
          </div>

          {/* Trust Badges Row - 60px margin below button */}
          <div className="flex flex-wrap justify-center gap-8 mt-15">
            <div className="flex items-center gap-2 text-lg font-semibold text-gray-700">
              <Shield className="h-6 w-6 text-green-600" />
              No Hidden Fees
            </div>
            <div className="flex items-center gap-2 text-lg font-semibold text-gray-700">
              <Lock className="h-6 w-6 text-blue-600" />
              Family Safe
            </div>
            <div className="flex items-center gap-2 text-lg font-semibold text-gray-700">
              <Phone className="h-6 w-6 text-purple-600" />
              Human Support
            </div>
          </div>
        </div>
      </section>

      {/* Game Preview Section - 400px height */}
      <section className="h-[400px] px-6 bg-gray-50 flex flex-col justify-center">
        <div className="max-w-6xl mx-auto">
          {/* Section Title - 28px font */}
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Find Your Perfect Gaming Flow
          </h2>
          
          {/* Game Tiles Container - Four equal columns */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Solitaire Tile */}
            <div className="flex flex-col items-center text-center">
              <div className="w-[150px] h-[150px] bg-green-600 rounded-lg mb-4 flex items-center justify-center">
                <div className="text-white text-6xl">♠</div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Smooth Solitaire</h3>
            </div>

            {/* Crossword Tile */}
            <div className="flex flex-col items-center text-center">
              <div className="w-[150px] h-[150px] bg-blue-500 rounded-lg mb-4 flex items-center justify-center">
                <Brain className="text-white text-6xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Flow Crosswords</h3>
            </div>

            {/* Jigsaw Tile */}
            <div className="flex flex-col items-center text-center">
              <div className="w-[150px] h-[150px] bg-purple-500 rounded-lg mb-4 flex items-center justify-center">
                <Users className="text-white text-6xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Peaceful Puzzles</h3>
            </div>

            {/* Demo Tile */}
            <div className="flex flex-col items-center text-center">
              <div className="w-[150px] h-[150px] bg-orange-500 rounded-lg mb-4 flex items-center justify-center">
                <Play className="text-white text-6xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Experience the Flow</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section - 300px height */}
      <section className="h-[300px] px-6 flex flex-col justify-center items-center">
        <div className="max-w-4xl text-center">
          {/* Quote - 24px font, italic */}
          <blockquote className="text-2xl italic mb-6 text-gray-800 leading-relaxed">
            "Reveflow makes gaming simple and enjoyable - finally!"
          </blockquote>
          
          {/* Attribution - 18px font */}
          <div className="text-lg text-gray-600 mb-6">
            - Margaret, 67, Florida
          </div>
          
          {/* Star Rating */}
          <div className="flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="h-8 w-8 text-yellow-400 fill-current" />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section - 250px height */}
      <section className="h-[250px] px-6 bg-gray-50 flex flex-col justify-center items-center">
        <div className="max-w-4xl text-center">
          {/* Pricing Headline - 28px font */}
          <h2 className="text-3xl font-bold mb-6 text-gray-900">
            Simple, Flow-Friendly Pricing
          </h2>
          
          {/* Price Display - 32px font, bold */}
          <div className="text-4xl font-bold text-primary mb-4">
            $9.99/month
          </div>
          
          {/* Price Description - 18px font */}
          <p className="text-lg text-gray-700 mb-8">
            Includes family flow sharing for up to 6 people
          </p>
          
          {/* Secondary CTA - 50px height */}
          <Link to="/register">
            <Button className="h-[50px] text-xl px-8">
              Begin Your Flow Journey
            </Button>
          </Link>
        </div>
      </section>

      {/* Support Section */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-semibold mb-4 flex items-center justify-center gap-2">
            <Phone className="h-6 w-6" />
            Questions? We're Here to Help
          </h3>
          <p className="text-xl text-gray-700 mb-4">
            Our friendly support team is ready to assist you
          </p>
          <div className="text-3xl font-bold text-primary">
            1-800-REVEFLOW
          </div>
          <div className="text-lg text-gray-600 mt-2">
            Monday-Friday 8AM-8PM EST • Saturday-Sunday 9AM-5PM EST
          </div>
        </div>
      </section>
    </div>
  );
};
