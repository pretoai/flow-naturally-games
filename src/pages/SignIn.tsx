
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Mail, Lock, Phone, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SignInProps {
  isHighContrast: boolean;
}

export const SignIn: React.FC<SignInProps> = ({ isHighContrast }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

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

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsLoading(true);
      try {
        console.log('Sign-in form submitted:', formData);
        // Handle sign-in logic here
        // Simulate loading
        await new Promise(resolve => setTimeout(resolve, 1000));
      } catch (error) {
        setErrors({ general: 'Sign-in failed. Please check your credentials and try again.' });
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className={`min-h-screen py-12 px-6 ${isHighContrast ? 'bg-black' : 'bg-gray-50'}`}>
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">
            Welcome Back
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Sign in to continue your gaming flow
          </p>
        </div>

        <Card className={`${isHighContrast ? 'bg-white text-black border-2 border-black' : ''}`}>
          <CardHeader>
            <CardTitle className="text-2xl">Sign In to Your Account</CardTitle>
            <CardDescription className="text-lg">
              Access your games and continue where you left off
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* General Error */}
              {errors.general && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
                  <div className="text-red-800 text-base">
                    {errors.general}
                  </div>
                </div>
              )}

              {/* Email */}
              <div>
                <Label htmlFor="email" className="text-lg font-semibold flex items-center gap-2">
                  <Mail className="h-5 w-5" />
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="min-h-[48px] text-lg mt-2"
                  placeholder="your.email@example.com"
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  autoComplete="email"
                />
                {errors.email && (
                  <div id="email-error" className="text-red-600 text-base mt-1">
                    {errors.email}
                  </div>
                )}
              </div>

              {/* Password */}
              <div>
                <Label htmlFor="password" className="text-lg font-semibold flex items-center gap-2">
                  <Lock className="h-5 w-5" />
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  className="min-h-[48px] text-lg mt-2"
                  placeholder="Enter your password"
                  aria-describedby={errors.password ? 'password-error' : undefined}
                  autoComplete="current-password"
                />
                {errors.password && (
                  <div id="password-error" className="text-red-600 text-base mt-1">
                    {errors.password}
                  </div>
                )}
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="rememberMe"
                    checked={formData.rememberMe}
                    onCheckedChange={(checked) => handleInputChange('rememberMe', checked === true)}
                  />
                  <Label htmlFor="rememberMe" className="text-base cursor-pointer">
                    Remember me
                  </Label>
                </div>
                
                <Link 
                  to="/forgot-password" 
                  className="text-base text-primary underline hover:text-primary/80"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full min-h-[56px] text-xl font-semibold"
                disabled={isLoading}
              >
                {isLoading ? 'Signing In...' : 'Sign In to Your Flow'}
              </Button>

              {/* Register Link */}
              <div className="text-center text-lg">
                New to Reveflow?{' '}
                <Link to="/register" className="text-primary underline font-semibold">
                  Start your free trial
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Support Info */}
        <div className="text-center mt-8 p-6 bg-gray-100 rounded-lg">
          <h3 className="text-xl font-semibold mb-2 flex items-center justify-center gap-2">
            <Phone className="h-5 w-5" />
            Having Trouble Signing In?
          </h3>
          <p className="text-lg text-muted-foreground mb-2">
            We're here to help get you back to your games
          </p>
          <div className="text-2xl font-bold text-primary">
            1-800-BRAIN-55
          </div>
          <div className="text-base text-muted-foreground">
            Monday-Friday 8AM-8PM EST • Saturday-Sunday 9AM-5PM EST
          </div>
        </div>
      </div>
    </div>
  );
};
