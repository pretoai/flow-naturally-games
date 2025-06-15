
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Phone, Mail, MessageCircle, Search, Book, Gamepad2, CreditCard, AlertCircle, Users, Clock } from 'lucide-react';

interface SupportProps {
  isHighContrast: boolean;
}

export const Support: React.FC<SupportProps> = ({ isHighContrast }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const helpCategories = [
    {
      icon: Book,
      title: 'Getting Your Flow Started',
      description: 'Tutorial links and setup guides',
      color: 'bg-blue-100 text-blue-700',
    },
    {
      icon: Gamepad2,
      title: 'Flowing with Games',
      description: 'Game-specific help and flow tips',
      color: 'bg-green-100 text-green-700',
    },
    {
      icon: CreditCard,
      title: 'Account & Flow Billing',
      description: 'Subscription and payment help',
      color: 'bg-purple-100 text-purple-700',
    },
    {
      icon: AlertCircle,
      title: 'Technical Flow Issues',
      description: 'Troubleshooting common flow problems',
      color: 'bg-orange-100 text-orange-700',
    },
    {
      icon: Users,
      title: 'Family Flow Sharing',
      description: 'Setup and management help',
      color: 'bg-pink-100 text-pink-700',
    },
  ];

  const popularQuestions = [
    {
      question: 'How do I start my first flow game?',
      answer: 'Simply click on any game card from your dashboard and select "Start Your Flow." We\'ll guide you through a gentle introduction to help you get comfortable with the game.'
    },
    {
      question: 'Can I play flow games offline?',
      answer: 'Some of your favorite flow games can be played offline once they\'re downloaded. Look for the "Offline Flow" badge on game cards. You\'ll need an internet connection to start, but can continue playing if your connection drops.'
    },
    {
      question: 'How do I invite family members to my flow?',
      answer: 'Go to your Family Flow Circle from the main menu, then click "Invite to Family Flow." You can send invitations by email or share a special family flow code with up to 6 family members.'
    },
    {
      question: 'What happens if I forget my flow password?',
      answer: 'No worries! Click "Forgot Your Flow Password?" on the sign-in page. We\'ll send you a simple email with steps to create a new password and get back to your flow.'
    },
    {
      question: 'How do I adjust game difficulty for my comfort?',
      answer: 'Every flow game has comfort settings. Look for the "Flow Settings" button (usually a gear icon) in any game to adjust speed, difficulty, text size, and other preferences to match your comfort level.'
    },
    {
      question: 'Is my flow progress saved automatically?',
      answer: 'Yes! Your flow progress, achievements, and game statistics are automatically saved every few seconds. You never have to worry about losing your progress, even if your internet connection is interrupted.'
    },
  ];

  return (
    <div className={`min-h-screen ${isHighContrast ? 'bg-black text-white' : 'bg-gray-50'}`}>
      <div className="max-w-6xl mx-auto p-6">
        {/* Support Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-6">How Can We Help Your Flow?</h1>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-6 w-6 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search for flow help topics"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-14 pl-14 text-lg"
              />
            </div>
          </div>

          {/* Contact Options */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Button size="lg" className="h-14 px-8 text-lg">
              <Phone className="h-6 w-6 mr-2" />
              Call Flow Support
            </Button>
            <Button variant="outline" size="lg" className="h-14 px-8 text-lg">
              <Mail className="h-6 w-6 mr-2" />
              Email Support
            </Button>
            <Button variant="outline" size="lg" className="h-14 px-8 text-lg">
              <MessageCircle className="h-6 w-6 mr-2" />
              Live Flow Chat
            </Button>
          </div>
        </div>

        {/* Quick Help Categories */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">Quick Help Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {helpCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Card key={index} className="cursor-pointer hover:shadow-lg transition-shadow h-48">
                  <CardContent className="p-6 h-full flex flex-col items-center justify-center text-center">
                    <div className={`p-4 rounded-full mb-4 ${category.color}`}>
                      <Icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{category.title}</h3>
                    <p className="text-lg text-muted-foreground">{category.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Support Section */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Contact Support</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <Button className="w-full h-16 text-xl" size="lg">
                    <Phone className="h-6 w-6 mr-3" />
                    📞 Call 1-800-REVEFLOW
                  </Button>
                  <div className="flex items-center gap-2 text-lg text-muted-foreground">
                    <Clock className="h-5 w-5" />
                    Flow support available 8 AM - 8 PM EST, 7 days a week
                  </div>
                </div>

                <div className="space-y-4">
                  <Button variant="outline" className="w-full h-14 text-lg" size="lg">
                    <Mail className="h-5 w-5 mr-2" />
                    Send us a flow message
                  </Button>
                  <p className="text-lg text-muted-foreground">
                    We restore your flow within 2 hours
                  </p>
                </div>

                <div className="p-4 bg-accent rounded-lg">
                  <h4 className="text-lg font-semibold mb-2">Preferred Support Hours</h4>
                  <p className="text-base">
                    Our flow specialists are most available Monday-Friday 10 AM - 6 PM EST 
                    for the fastest response to your flow questions.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Popular Questions */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Popular Flow Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="space-y-2">
                  {popularQuestions.map((item, index) => (
                    <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-4">
                      <AccordionTrigger className="text-lg font-medium text-left hover:no-underline">
                        {item.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-base leading-relaxed pt-2">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>

                <div className="mt-6 p-4 bg-accent rounded-lg">
                  <p className="text-lg text-center">
                    Can't find what you're looking for?{' '}
                    <Button variant="link" className="text-lg p-0 h-auto">
                      Browse all flow help articles →
                    </Button>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Additional Help Resources */}
        <div className="mt-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-center">More Ways We Can Help Your Flow</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <h4 className="text-xl font-semibold mb-2">Video Flow Tutorials</h4>
                  <p className="text-lg text-muted-foreground mb-4">
                    Watch gentle, step-by-step videos that show you exactly how to enjoy your flow games.
                  </p>
                  <Button variant="outline" className="h-12 px-6 text-lg">
                    Watch Tutorials
                  </Button>
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-2">Flow Community</h4>
                  <p className="text-lg text-muted-foreground mb-4">
                    Connect with other flow players who share tips, achievements, and encouragement.
                  </p>
                  <Button variant="outline" className="h-12 px-6 text-lg">
                    Join Community
                  </Button>
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-2">Personal Flow Guide</h4>
                  <p className="text-lg text-muted-foreground mb-4">
                    Schedule a one-on-one call with a flow specialist for personalized help.
                  </p>
                  <Button variant="outline" className="h-12 px-6 text-lg">
                    Schedule Call
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
