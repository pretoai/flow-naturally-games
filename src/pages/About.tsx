
import React from 'react';
import { Button } from '@/components/ui/button';
import { Brain, Users, Heart, Shield, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AboutProps {
  isHighContrast?: boolean;
}

export const About: React.FC<AboutProps> = ({ isHighContrast = false }) => {
  return (
    <div className={`min-h-screen ${isHighContrast ? 'bg-black text-white' : 'bg-white text-gray-900'}`}>
      {/* Header Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-8 text-[#4A90E2]">About Reveflow</h1>
          <p className="text-2xl text-gray-700 mb-12 leading-relaxed">
            Brain-healthy gaming designed specifically for seniors and families who want to stay mentally sharp while having fun together.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className={`py-16 px-6 ${isHighContrast ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-[#4A90E2]">Our Mission</h2>
              <p className="text-xl text-gray-700 mb-6 leading-relaxed">
                We believe that staying mentally active should be enjoyable, accessible, and bring families together. Traditional games are often too small to see, too complicated to navigate, or filled with distractions that take away from the fun.
              </p>
              <p className="text-xl text-gray-700 leading-relaxed">
                Reveflow was created by a team of cognitive health specialists, user experience designers, and families who understand the unique needs of seniors in today's digital world.
              </p>
            </div>
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <Brain className="h-12 w-12 text-[#4A90E2] mx-auto mb-3" />
                  <div className="font-semibold">Brain Health Focus</div>
                </div>
                <div className="text-center">
                  <Users className="h-12 w-12 text-[#7FB069] mx-auto mb-3" />
                  <div className="font-semibold">Family Connection</div>
                </div>
                <div className="text-center">
                  <Heart className="h-12 w-12 text-[#F5A623] mx-auto mb-3" />
                  <div className="font-semibold">Joy & Fun</div>
                </div>
                <div className="text-center">
                  <Shield className="h-12 w-12 text-[#4A90E2] mx-auto mb-3" />
                  <div className="font-semibold">Safe Environment</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <h3 className="text-2xl font-semibold mb-4 text-[#4A90E2]">Accessibility First</h3>
              <p className="text-lg text-gray-600">
                Every feature is designed with seniors in mind. Large fonts, high contrast, simple navigation, and no confusing interfaces.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-semibold mb-4 text-[#7FB069]">Family Focused</h3>
              <p className="text-lg text-gray-600">
                Gaming should bring generations together, not drive them apart. Share achievements and celebrate wins with your loved ones.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-semibold mb-4 text-[#F5A623]">Human Support</h3>
              <p className="text-lg text-gray-600">
                Real people, real help. Our support team is patient, kind, and always ready to help you succeed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 bg-[#4A90E2]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-white">Ready to Start Your Journey?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Join our beta program and experience brain-healthy gaming designed just for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button className="h-[50px] w-[200px] text-lg bg-white text-[#4A90E2] hover:bg-gray-100">
                Join Beta Program
              </Button>
            </Link>
            <Button 
              variant="outline" 
              className="h-[50px] w-[200px] text-lg border-white text-white hover:bg-white hover:text-[#4A90E2]"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call (555) 123-4567
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
