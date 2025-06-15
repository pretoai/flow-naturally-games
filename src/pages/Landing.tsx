
import React from 'react';
import { Button } from '@/components/ui/button';
import { TrustBadges } from '@/components/common/TrustBadges';
import { Play, Users, Brain, CheckCircle, ArrowRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

interface LandingProps {
  isHighContrast: boolean;
}

export const Landing: React.FC<LandingProps> = ({ isHighContrast }) => {
  return (
    <div className={`min-h-screen ${isHighContrast ? 'bg-black text-white' : 'bg-white'}`}>
      {/* Hero Section */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Brain-Healthy Games
            <br />
            <span className="text-primary">Designed for You</span>
          </h1>
          
          <p className="text-2xl mb-8 leading-relaxed text-muted-foreground max-w-3xl mx-auto">
            At Reveflow, gaming flows naturally - no frustration, just fun. 
            Enjoy classic games with family, designed specifically for adults 55+.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/register">
              <Button className="min-h-[56px] text-xl px-8 py-4">
                <Play className="mr-2 h-6 w-6" />
                Start Your 14-Day Free Trial
              </Button>
            </Link>
            
            <Link to="/signin">
              <Button variant="outline" className="min-h-[56px] text-xl px-8 py-4">
                Sign In to Your Flow
              </Button>
            </Link>
          </div>

          <div className="text-lg text-muted-foreground mb-8">
            No credit card required • Cancel anytime • Phone support included
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Why 50,000+ Seniors Choose Reveflow
          </h2>
          <TrustBadges isHighContrast={isHighContrast} variant="grid" />
        </div>
      </section>

      {/* Games Preview */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            Games That Flow With You
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Solitaire */}
            <div className={`p-8 rounded-xl border-2 ${
              isHighContrast 
                ? 'bg-white text-black border-black' 
                : 'bg-white border-gray-200 shadow-lg'
            }`}>
              <div className="h-48 bg-green-600 rounded-lg mb-6 flex items-center justify-center">
                <div className="text-white text-6xl">♠</div>
              </div>
              <h3 className="text-2xl font-bold mb-3">Classic Solitaire</h3>
              <p className="text-lg mb-4 leading-relaxed">
                Large, easy-to-see cards with smooth gameplay. 
                Your favorite card game, perfected for comfort.
              </p>
              <div className="flex items-center text-primary font-semibold text-lg">
                <CheckCircle className="mr-2 h-5 w-5" />
                Available Now
              </div>
            </div>

            {/* Crossword */}
            <div className={`p-8 rounded-xl border-2 ${
              isHighContrast 
                ? 'bg-gray-200 text-black border-black' 
                : 'bg-gray-50 border-gray-200'
            }`}>
              <div className="h-48 bg-gray-400 rounded-lg mb-6 flex items-center justify-center">
                <Brain className="text-white text-6xl" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Daily Crosswords</h3>
              <p className="text-lg mb-4 leading-relaxed">
                Fresh puzzles daily with adjustable difficulty. 
                Keep your mind sharp and engaged.
              </p>
              <div className="flex items-center text-gray-600 font-semibold text-lg">
                <Play className="mr-2 h-5 w-5" />
                Coming Soon
              </div>
            </div>

            {/* Jigsaw */}
            <div className={`p-8 rounded-xl border-2 ${
              isHighContrast 
                ? 'bg-gray-200 text-black border-black' 
                : 'bg-gray-50 border-gray-200'
            }`}>
              <div className="h-48 bg-gray-400 rounded-lg mb-6 flex items-center justify-center">
                <Users className="text-white text-6xl" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Family Puzzles</h3>
              <p className="text-lg mb-4 leading-relaxed">
                Beautiful jigsaw puzzles you can solve together 
                with family members online.
              </p>
              <div className="flex items-center text-gray-600 font-semibold text-lg">
                <Play className="mr-2 h-5 w-5" />
                Coming Soon
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Family Sharing */}
      <section className="py-16 px-6 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">
            Bring Your Family Into Your Flow
          </h2>
          <p className="text-xl mb-8 leading-relaxed">
            Share your Reveflow subscription with up to 6 family members. 
            Play together, compete in friendly challenges, and celebrate each other's progress.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div>
              <h3 className="text-2xl font-semibold mb-4 flex items-center">
                <Users className="mr-3 h-6 w-6" />
                Family Sharing
              </h3>
              <ul className="space-y-3 text-lg">
                <li>• One subscription, up to 6 people</li>
                <li>• Individual progress tracking</li>
                <li>• Private or shared gameplay</li>
                <li>• Family-friendly challenges</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold mb-4 flex items-center">
                <Brain className="mr-3 h-6 w-6" />
                Stay Connected
              </h3>
              <ul className="space-y-3 text-lg">
                <li>• Share achievements with family</li>
                <li>• See what games family plays</li>
                <li>• Celebrate milestones together</li>
                <li>• Optional progress sharing</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">
            Simple, Transparent Pricing
          </h2>
          
          <div className={`max-w-lg mx-auto p-8 rounded-xl border-4 border-primary ${
            isHighContrast ? 'bg-white text-black' : 'bg-white shadow-xl'
          }`}>
            <div className="text-6xl font-bold text-primary mb-4">$9.99</div>
            <div className="text-2xl mb-6">per month</div>
            
            <ul className="text-left space-y-4 mb-8 text-lg">
              <li className="flex items-center">
                <CheckCircle className="mr-3 h-6 w-6 text-green-600" />
                14-day free trial (no credit card)
              </li>
              <li className="flex items-center">
                <CheckCircle className="mr-3 h-6 w-6 text-green-600" />
                Share with up to 6 family members
              </li>
              <li className="flex items-center">
                <CheckCircle className="mr-3 h-6 w-6 text-green-600" />
                100% ad-free gaming experience
              </li>
              <li className="flex items-center">
                <CheckCircle className="mr-3 h-6 w-6 text-green-600" />
                Phone support: 1-800-BRAIN-55
              </li>
              <li className="flex items-center">
                <CheckCircle className="mr-3 h-6 w-6 text-green-600" />
                Cancel anytime, no questions asked
              </li>
            </ul>
            
            <Link to="/register">
              <Button className="w-full min-h-[56px] text-xl">
                Start Your Flow Today
                <ArrowRight className="ml-2 h-6 w-6" />
              </Button>
            </Link>
          </div>
          
          <p className="mt-8 text-lg text-muted-foreground">
            Over 50,000 seniors trust Reveflow for their daily brain exercise
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-gray-900">
            Ready to Find Your Gaming Flow?
          </h2>
          <p className="text-xl mb-8 text-gray-700 leading-relaxed">
            Join thousands of seniors who've discovered the joy of 
            frustration-free gaming. Start your free trial today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button className="min-h-[56px] text-xl px-8">
                Start Free Trial - No Credit Card
              </Button>
            </Link>
            
            <div className="flex items-center justify-center gap-3 text-lg text-gray-700">
              <Phone className="h-5 w-5" />
              <span>Questions? Call 1-800-BRAIN-55</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
