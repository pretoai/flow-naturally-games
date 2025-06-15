
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { User, Lock, Sliders, CreditCard, Shield, Users, Bell } from 'lucide-react';

interface SettingsProps {
  isHighContrast: boolean;
}

type SettingsSection = 'personal' | 'security' | 'preferences' | 'billing' | 'privacy' | 'family' | 'notifications';

export const Settings: React.FC<SettingsProps> = ({ isHighContrast }) => {
  const [activeSection, setActiveSection] = useState<SettingsSection>('personal');
  const [fontSize, setFontSize] = useState([16]);
  const [highContrast, setHighContrast] = useState(isHighContrast);
  const [largeTargets, setLargeTargets] = useState(true);
  const [smoothAnimations, setSmoothAnimations] = useState(true);
  const [audioVolume, setAudioVolume] = useState([70]);
  const [soundEffects, setSoundEffects] = useState(true);

  const settingSections = [
    { id: 'personal' as SettingsSection, label: 'Personal Information', icon: User },
    { id: 'security' as SettingsSection, label: 'Password & Security', icon: Lock },
    { id: 'preferences' as SettingsSection, label: 'Flow Preferences', icon: Sliders },
    { id: 'billing' as SettingsSection, label: 'Billing & Subscription', icon: CreditCard },
    { id: 'privacy' as SettingsSection, label: 'Privacy Settings', icon: Shield },
    { id: 'family' as SettingsSection, label: 'Family Flow', icon: Users },
    { id: 'notifications' as SettingsSection, label: 'Notifications', icon: Bell },
  ];

  const getSectionTitle = () => {
    const section = settingSections.find(s => s.id === activeSection);
    return section?.label || 'Settings';
  };

  const renderPersonalInformation = () => (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Personal Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="firstName" className="text-lg">First Name</Label>
          <Input 
            id="firstName" 
            defaultValue="Agnes" 
            className="h-12 text-lg"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName" className="text-lg">Last Name</Label>
          <Input 
            id="lastName" 
            defaultValue="Miller" 
            className="h-12 text-lg"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email" className="text-lg">Email Address</Label>
          <Input 
            id="email" 
            type="email" 
            defaultValue="agnes@example.com" 
            className="h-12 text-lg"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone" className="text-lg">Phone Number (Optional)</Label>
          <Input 
            id="phone" 
            type="tel" 
            placeholder="For account recovery" 
            className="h-12 text-lg"
          />
        </div>
        <div className="flex gap-4">
          <Button className="h-12 px-8 text-lg">Save Changes</Button>
          <Button variant="outline" className="h-12 px-8 text-lg">Cancel</Button>
        </div>
      </CardContent>
    </Card>
  );

  const renderPasswordSecurity = () => (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Password & Security</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="currentPassword" className="text-lg">Current Password</Label>
          <Input 
            id="currentPassword" 
            type="password" 
            className="h-12 text-lg"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="newPassword" className="text-lg">New Password</Label>
          <Input 
            id="newPassword" 
            type="password" 
            className="h-12 text-lg"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="confirmPassword" className="text-lg">Confirm New Password</Label>
          <Input 
            id="confirmPassword" 
            type="password" 
            className="h-12 text-lg"
          />
        </div>
        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <div className="text-lg font-medium">Two-Factor Authentication</div>
            <div className="text-sm text-muted-foreground">Add extra security to your account</div>
          </div>
          <Switch />
        </div>
        <div className="flex gap-4">
          <Button className="h-12 px-8 text-lg">Update Password</Button>
          <Button variant="outline" className="h-12 px-8 text-lg">Cancel</Button>
        </div>
      </CardContent>
    </Card>
  );

  const renderFlowPreferences = () => (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Flow Preferences</CardTitle>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-4">
          <Label className="text-lg">Font Size</Label>
          <div className="px-4">
            <Slider
              value={fontSize}
              onValueChange={setFontSize}
              max={24}
              min={12}
              step={2}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-muted-foreground mt-2">
              <span>Small</span>
              <span>Large</span>
            </div>
          </div>
          <div className="p-4 border rounded-lg">
            <p style={{ fontSize: `${fontSize[0]}px` }} className="text-center">
              Preview text at your selected size
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <div className="text-lg font-medium">High Contrast Mode</div>
            <div className="text-sm text-muted-foreground">Improve text visibility</div>
          </div>
          <Switch checked={highContrast} onCheckedChange={setHighContrast} />
        </div>

        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <div className="text-lg font-medium">Large Click Targets</div>
            <div className="text-sm text-muted-foreground">Make buttons easier to tap</div>
          </div>
          <Switch checked={largeTargets} onCheckedChange={setLargeTargets} />
        </div>

        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <div className="text-lg font-medium">Smooth Animations</div>
            <div className="text-sm text-muted-foreground">Gentle transitions between screens</div>
          </div>
          <Switch checked={smoothAnimations} onCheckedChange={setSmoothAnimations} />
        </div>

        <div className="space-y-4">
          <Label className="text-lg">Audio Volume</Label>
          <div className="px-4">
            <Slider
              value={audioVolume}
              onValueChange={setAudioVolume}
              max={100}
              min={0}
              step={10}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-muted-foreground mt-2">
              <span>Silent</span>
              <span>Loud</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <div className="text-lg font-medium">Sound Effects</div>
            <div className="text-sm text-muted-foreground">Play sounds for game actions</div>
          </div>
          <Switch checked={soundEffects} onCheckedChange={setSoundEffects} />
        </div>

        <div className="flex gap-4">
          <Button className="h-12 px-8 text-lg">Save Preferences</Button>
          <Button variant="outline" className="h-12 px-8 text-lg">Reset to Default</Button>
        </div>
      </CardContent>
    </Card>
  );

  const renderPlaceholderSection = (title: string) => (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-lg text-muted-foreground">
          This section is coming soon in your next flow update.
        </p>
      </CardContent>
    </Card>
  );

  const renderMainContent = () => {
    switch (activeSection) {
      case 'personal':
        return renderPersonalInformation();
      case 'security':
        return renderPasswordSecurity();
      case 'preferences':
        return renderFlowPreferences();
      case 'billing':
        return renderPlaceholderSection('Billing & Subscription');
      case 'privacy':
        return renderPlaceholderSection('Privacy Settings');
      case 'family':
        return renderPlaceholderSection('Family Flow');
      case 'notifications':
        return renderPlaceholderSection('Notifications');
      default:
        return renderPersonalInformation();
    }
  };

  return (
    <div className={`min-h-screen ${isHighContrast ? 'bg-black text-white' : 'bg-gray-50'}`}>
      <div className="max-w-4xl mx-auto p-6">
        <div className="space-y-6">
          {/* Page Title */}
          <div>
            <h1 className="text-3xl font-bold">Settings</h1>
          </div>

          {/* Navigation Menu */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Settings Categories</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1 p-4">
                {settingSections.map((section) => {
                  const Icon = section.icon;
                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`flex items-center gap-3 px-4 py-3 text-left text-lg hover:bg-accent hover:text-accent-foreground transition-colors rounded-md ${
                        activeSection === section.id 
                          ? 'bg-accent text-accent-foreground font-medium' 
                          : ''
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      {section.label}
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Main Content Area */}
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-semibold">{getSectionTitle()}</h2>
            </div>
            {renderMainContent()}
          </div>
        </div>
      </div>
    </div>
  );
};
