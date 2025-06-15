import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User, Lock, Sliders, CreditCard, Shield, Users, Bell } from 'lucide-react';
import { AddFamilyMemberDialog } from '@/components/family/AddFamilyMemberDialog';

interface SettingsProps {
  isHighContrast: boolean;
}

export const Settings: React.FC<SettingsProps> = ({ isHighContrast }) => {
  const [fontSize, setFontSize] = useState([16]);
  const [highContrast, setHighContrast] = useState(isHighContrast);
  const [largeTargets, setLargeTargets] = useState(true);
  const [smoothAnimations, setSmoothAnimations] = useState(true);
  const [audioVolume, setAudioVolume] = useState([70]);
  const [soundEffects, setSoundEffects] = useState(true);

  // Billing settings
  const [autoRenew, setAutoRenew] = useState(true);
  const [emailReceipts, setEmailReceipts] = useState(true);

  // Privacy settings
  const [dataSharing, setDataSharing] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);

  // Family settings
  const [familySharing, setFamilySharing] = useState(true);
  const [childProtection, setChildProtection] = useState(true);
  const [familyProgress, setFamilyProgress] = useState(true);
  const [familyMembers, setFamilyMembers] = useState([
    { id: 1, name: 'Agnes Miller', role: 'Administrator', status: 'Active' },
    { id: 2, name: 'Sarah Miller', role: 'Member', status: 'Active' },
    { id: 3, name: 'Tom Miller', role: 'Member', status: 'Offline' }
  ]);

  // Notification settings
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [progressReminders, setProgressReminders] = useState(true);
  const [weeklyReports, setWeeklyReports] = useState(true);
  const [familyActivity, setFamilyActivity] = useState(true);

  const handleAddFamilyMember = (newMember: any) => {
    const memberWithId = {
      ...newMember,
      id: Date.now(),
      status: 'Active'
    };
    setFamilyMembers(prev => [...prev, memberWithId]);
    console.log('Added new family member:', memberWithId);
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

  const renderBillingSettings = () => (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Billing & Subscription</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="p-4 border rounded-lg bg-blue-50">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold">Basic Plan</h3>
              <p className="text-sm text-muted-foreground">Monthly subscription</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">$9.99</div>
              <div className="text-sm text-muted-foreground">per month</div>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="cardNumber" className="text-lg">Card Number</Label>
          <Input 
            id="cardNumber" 
            placeholder="**** **** **** 1234" 
            className="h-12 text-lg"
            disabled
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="expiry" className="text-lg">Expiry Date</Label>
            <Input 
              id="expiry" 
              placeholder="12/25" 
              className="h-12 text-lg"
              disabled
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cvc" className="text-lg">CVC</Label>
            <Input 
              id="cvc" 
              placeholder="***" 
              className="h-12 text-lg"
              disabled
            />
          </div>
        </div>

        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <div className="text-lg font-medium">Auto-Renew</div>
            <div className="text-sm text-muted-foreground">Automatically renew subscription</div>
          </div>
          <Switch checked={autoRenew} onCheckedChange={setAutoRenew} />
        </div>

        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <div className="text-lg font-medium">Email Receipts</div>
            <div className="text-sm text-muted-foreground">Send billing receipts via email</div>
          </div>
          <Switch checked={emailReceipts} onCheckedChange={setEmailReceipts} />
        </div>

        <div className="flex gap-4">
          <Button className="h-12 px-8 text-lg">Update Payment Method</Button>
          <Button variant="outline" className="h-12 px-8 text-lg">Download Invoice</Button>
        </div>
      </CardContent>
    </Card>
  );

  const renderPrivacySettings = () => (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Privacy Settings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <div className="text-lg font-medium">Data Sharing</div>
            <div className="text-sm text-muted-foreground">Share anonymized data for research</div>
          </div>
          <Switch checked={dataSharing} onCheckedChange={setDataSharing} />
        </div>

        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <div className="text-lg font-medium">Analytics</div>
            <div className="text-sm text-muted-foreground">Help improve our services</div>
          </div>
          <Switch checked={analytics} onCheckedChange={setAnalytics} />
        </div>

        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <div className="text-lg font-medium">Marketing Communications</div>
            <div className="text-sm text-muted-foreground">Receive promotional emails</div>
          </div>
          <Switch checked={marketing} onCheckedChange={setMarketing} />
        </div>

        <div className="p-4 border rounded-lg bg-gray-50">
          <h3 className="text-lg font-semibold mb-2">Data Export</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Download a copy of all your personal data and game progress.
          </p>
          <Button variant="outline" className="h-12 px-8 text-lg">Request Data Export</Button>
        </div>

        <div className="p-4 border rounded-lg bg-red-50 border-red-200">
          <h3 className="text-lg font-semibold mb-2 text-red-800">Delete Account</h3>
          <p className="text-sm text-red-600 mb-4">
            Permanently delete your account and all associated data. This action cannot be undone.
          </p>
          <Button variant="destructive" className="h-12 px-8 text-lg">Delete Account</Button>
        </div>

        <div className="flex gap-4">
          <Button className="h-12 px-8 text-lg">Save Privacy Settings</Button>
          <Button variant="outline" className="h-12 px-8 text-lg">Reset to Default</Button>
        </div>
      </CardContent>
    </Card>
  );

  const renderFamilySettings = () => (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Family Flow Settings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="p-4 border rounded-lg bg-blue-50">
          <h3 className="text-lg font-semibold mb-2">Miller Family</h3>
          <p className="text-sm text-muted-foreground">{familyMembers.length} active members</p>
        </div>

        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <div className="text-lg font-medium">Family Sharing</div>
            <div className="text-sm text-muted-foreground">Allow family members to see each other's progress</div>
          </div>
          <Switch checked={familySharing} onCheckedChange={setFamilySharing} />
        </div>

        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <div className="text-lg font-medium">Child Protection</div>
            <div className="text-sm text-muted-foreground">Enable safe gaming environment for children</div>
          </div>
          <Switch checked={childProtection} onCheckedChange={setChildProtection} />
        </div>

        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <div className="text-lg font-medium">Family Progress Sharing</div>
            <div className="text-sm text-muted-foreground">Share achievements and milestones</div>
          </div>
          <Switch checked={familyProgress} onCheckedChange={setFamilyProgress} />
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Family Members</h3>
          <div className="space-y-2">
            {familyMembers.map((member) => (
              <div key={member.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="font-medium">{member.name}</div>
                  <div className="text-sm text-muted-foreground">{member.role}</div>
                </div>
                <span className={`text-sm ${member.status === 'Active' ? 'text-green-600' : 'text-gray-500'}`}>
                  {member.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-4">
          <AddFamilyMemberDialog onAddMember={handleAddFamilyMember} />
          <Button variant="outline" className="h-12 px-8 text-lg">Manage Permissions</Button>
        </div>
      </CardContent>
    </Card>
  );

  const renderNotificationSettings = () => (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Notification Preferences</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <div className="text-lg font-medium">Email Notifications</div>
            <div className="text-sm text-muted-foreground">Receive notifications via email</div>
          </div>
          <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} />
        </div>

        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <div className="text-lg font-medium">Progress Reminders</div>
            <div className="text-sm text-muted-foreground">Daily reminders to complete your flow</div>
          </div>
          <Switch checked={progressReminders} onCheckedChange={setProgressReminders} />
        </div>

        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <div className="text-lg font-medium">Weekly Reports</div>
            <div className="text-sm text-muted-foreground">Summary of your weekly progress</div>
          </div>
          <Switch checked={weeklyReports} onCheckedChange={setWeeklyReports} />
        </div>

        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <div className="text-lg font-medium">Family Activity</div>
            <div className="text-sm text-muted-foreground">Notifications about family member activities</div>
          </div>
          <Switch checked={familyActivity} onCheckedChange={setFamilyActivity} />
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Notification Schedule</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startTime" className="text-lg">Start Time</Label>
              <Input 
                id="startTime" 
                type="time"
                defaultValue="09:00"
                className="h-12 text-lg"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endTime" className="text-lg">End Time</Label>
              <Input 
                id="endTime" 
                type="time"
                defaultValue="21:00"
                className="h-12 text-lg"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <Button className="h-12 px-8 text-lg">Save Notification Settings</Button>
          <Button variant="outline" className="h-12 px-8 text-lg">Test Notifications</Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className={`min-h-screen ${isHighContrast ? 'bg-black text-white' : 'bg-gray-50'}`}>
      <div className="max-w-4xl mx-auto p-6">
        <div className="space-y-6">
          {/* Page Title */}
          <div>
            <h1 className="text-3xl font-bold">Settings</h1>
          </div>

          {/* Tabs Navigation */}
          <Tabs defaultValue="personal" className="w-full">
            <TabsList className="grid w-full grid-cols-3 lg:grid-cols-7 h-auto p-1">
              <TabsTrigger value="personal" className="flex items-center gap-2 px-2 py-3 text-sm">
                <User className="h-4 w-4" />
                <span className="hidden sm:inline">Personal</span>
              </TabsTrigger>
              <TabsTrigger value="security" className="flex items-center gap-2 px-2 py-3 text-sm">
                <Lock className="h-4 w-4" />
                <span className="hidden sm:inline">Security</span>
              </TabsTrigger>
              <TabsTrigger value="preferences" className="flex items-center gap-2 px-2 py-3 text-sm">
                <Sliders className="h-4 w-4" />
                <span className="hidden sm:inline">Preferences</span>
              </TabsTrigger>
              <TabsTrigger value="billing" className="flex items-center gap-2 px-2 py-3 text-sm">
                <CreditCard className="h-4 w-4" />
                <span className="hidden sm:inline">Billing</span>
              </TabsTrigger>
              <TabsTrigger value="privacy" className="flex items-center gap-2 px-2 py-3 text-sm">
                <Shield className="h-4 w-4" />
                <span className="hidden sm:inline">Privacy</span>
              </TabsTrigger>
              <TabsTrigger value="family" className="flex items-center gap-2 px-2 py-3 text-sm">
                <Users className="h-4 w-4" />
                <span className="hidden sm:inline">Family</span>
              </TabsTrigger>
              <TabsTrigger value="notifications" className="flex items-center gap-2 px-2 py-3 text-sm">
                <Bell className="h-4 w-4" />
                <span className="hidden sm:inline">Notifications</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="personal" className="mt-6">
              {renderPersonalInformation()}
            </TabsContent>

            <TabsContent value="security" className="mt-6">
              {renderPasswordSecurity()}
            </TabsContent>

            <TabsContent value="preferences" className="mt-6">
              {renderFlowPreferences()}
            </TabsContent>

            <TabsContent value="billing" className="mt-6">
              {renderBillingSettings()}
            </TabsContent>

            <TabsContent value="privacy" className="mt-6">
              {renderPrivacySettings()}
            </TabsContent>

            <TabsContent value="family" className="mt-6">
              {renderFamilySettings()}
            </TabsContent>

            <TabsContent value="notifications" className="mt-6">
              {renderNotificationSettings()}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};
