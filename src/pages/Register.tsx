
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Users, Shield, Phone, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

interface RegisterProps {
  isHighContrast: boolean;
}

export const Register: React.FC<RegisterProps> = ({ isHighContrast }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    familySharing: false,
    agreeTerms: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (!formData.agreeTerms) {
      newErrors.agreeTerms = 'Please agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      console.log('Registration form submitted:', formData);
      // Handle registration logic here
    }
  };

  return (
    <div className={`min-h-screen py-12 px-6 ${isHighContrast ? 'bg-black' : 'bg-gray-50'}`}>
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">
            Start Your Flow Today
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Join thousands of seniors enjoying brain-healthy games designed just for you
          </p>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="flex items-center justify-center gap-2 p-4 bg-green-50 rounded-lg">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <span className="text-green-800 font-semibold">14-Day Free Trial</span>
          </div>
          <div className="flex items-center justify-center gap-2 p-4 bg-blue-50 rounded-lg">
            <Shield className="h-5 w-5 text-blue-600" />
            <span className="text-blue-800 font-semibold">No Credit Card</span>
          </div>
          <div className="flex items-center justify-center gap-2 p-4 bg-purple-50 rounded-lg">
            <Phone className="h-5 w-5 text-purple-600" />
            <span className="text-purple-800 font-semibold">Phone Support</span>
          </div>
        </div>

        <Card className={`${isHighContrast ? 'bg-white text-black border-2 border-black' : ''}`}>
          <CardHeader>
            <CardTitle className="text-2xl">Create Your Account</CardTitle>
            <CardDescription className="text-lg">
              Get started with your personalized gaming experience
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName" className="text-lg font-semibold">
                    First Name *
                  </Label>
                  <Input
                    id="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    className="min-h-[48px] text-lg mt-2"
                    placeholder="Your first name"
                    aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                  />
                  {errors.firstName && (
                    <div id="firstName-error" className="text-red-600 text-base mt-1">
                      {errors.firstName}
                    </div>
                  )}
                </div>

                <div>
                  <Label htmlFor="lastName" className="text-lg font-semibold">
                    Last Name *
                  </Label>
                  <Input
                    id="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    className="min-h-[48px] text-lg mt-2"
                    placeholder="Your last name"
                    aria-describedby={errors.lastName ? 'lastName-error' : undefined}
                  />
                  {errors.lastName && (
                    <div id="lastName-error" className="text-red-600 text-base mt-1">
                      {errors.lastName}
                    </div>
                  )}
                </div>
              </div>

              {/* Email */}
              <div>
                <Label htmlFor="email" className="text-lg font-semibold">
                  Email Address *
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="min-h-[48px] text-lg mt-2"
                  placeholder="your.email@example.com"
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <div id="email-error" className="text-red-600 text-base mt-1">
                    {errors.email}
                  </div>
                )}
              </div>

              {/* Phone (Optional) */}
              <div>
                <Label htmlFor="phone" className="text-lg font-semibold">
                  Phone Number (Optional)
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="min-h-[48px] text-lg mt-2"
                  placeholder="(555) 123-4567"
                />
                <div className="text-base text-muted-foreground mt-1">
                  For account recovery and personalized support
                </div>
              </div>

              {/* Password Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="password" className="text-lg font-semibold">
                    Password *
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className="min-h-[48px] text-lg mt-2"
                    placeholder="Create a secure password"
                    aria-describedby={errors.password ? 'password-error' : undefined}
                  />
                  {errors.password && (
                    <div id="password-error" className="text-red-600 text-base mt-1">
                      {errors.password}
                    </div>
                  )}
                </div>

                <div>
                  <Label htmlFor="confirmPassword" className="text-lg font-semibold">
                    Confirm Password *
                  </Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    className="min-h-[48px] text-lg mt-2"
                    placeholder="Confirm your password"
                    aria-describedby={errors.confirmPassword ? 'confirmPassword-error' : undefined}
                  />
                  {errors.confirmPassword && (
                    <div id="confirmPassword-error" className="text-red-600 text-base mt-1">
                      {errors.confirmPassword}
                    </div>
                  )}
                </div>
              </div>

              {/* Family Sharing Option */}
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="familySharing"
                    checked={formData.familySharing}
                    onCheckedChange={(checked) => handleInputChange('familySharing', checked === true)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <Label htmlFor="familySharing" className="text-lg font-semibold cursor-pointer flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-600" />
                      Enable Family Sharing
                    </Label>
                    <p className="text-base text-blue-800 mt-1">
                      Share your subscription with up to 5 family members at no extra cost. 
                      Each person gets their own progress tracking and game preferences.
                    </p>
                  </div>
                </div>
              </div>

              {/* Terms Agreement */}
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="agreeTerms"
                  checked={formData.agreeTerms}
                  onCheckedChange={(checked) => handleInputChange('agreeTerms', checked === true)}
                  className="mt-1"
                />
                <div className="flex-1">
                  <Label htmlFor="agreeTerms" className="text-lg cursor-pointer">
                    I agree to the{' '}
                    <Link to="/terms" className="text-primary underline">
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link to="/privacy" className="text-primary underline">
                      Privacy Policy
                    </Link>
                  </Label>
                  {errors.agreeTerms && (
                    <div className="text-red-600 text-base mt-1">
                      {errors.agreeTerms}
                    </div>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full min-h-[56px] text-xl font-semibold"
              >
                Start Your 14-Day Free Trial
              </Button>

              {/* Sign In Link */}
              <div className="text-center text-lg">
                Already have an account?{' '}
                <Link to="/signin" className="text-primary underline font-semibold">
                  Sign in to your flow
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Support Info */}
        <div className="text-center mt-8 p-6 bg-gray-100 rounded-lg">
          <h3 className="text-xl font-semibold mb-2 flex items-center justify-center gap-2">
            <Phone className="h-5 w-5" />
            Need Help Getting Started?
          </h3>
          <p className="text-lg text-muted-foreground mb-2">
            Our friendly support team is here to help
          </p>
          <div className="text-2xl font-bold text-primary">
            1-800-BRAIN-55
          </div>
          <div className="text-base text-muted-foreground">
            Monday-Friday 8AM-8PM EST
          </div>
        </div>
      </div>
    </div>
  );
};
