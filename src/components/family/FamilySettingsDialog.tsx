
import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Settings } from 'lucide-react';

interface FamilySettingsDialogProps {
  onSaveSettings: (settings: any) => void;
}

export const FamilySettingsDialog: React.FC<FamilySettingsDialogProps> = ({ onSaveSettings }) => {
  const [open, setOpen] = useState(false);
  const [familyName, setFamilyName] = useState('Miller Family');
  const [allowChildInvites, setAllowChildInvites] = useState(false);
  const [shareProgress, setShareProgress] = useState(true);
  const [familyChallenges, setFamilyChallenges] = useState(true);
  const [notifications, setNotifications] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const settings = {
      familyName,
      allowChildInvites,
      shareProgress,
      familyChallenges,
      notifications
    };
    onSaveSettings(settings);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="h-12 px-6 text-lg">
          <Settings className="h-5 w-5 mr-2" />
          Family Settings
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Family Settings</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="familyName">Family Name</Label>
            <Input
              id="familyName"
              value={familyName}
              onChange={(e) => setFamilyName(e.target.value)}
              placeholder="Enter family name"
            />
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base font-medium">Allow Child Invites</Label>
                <p className="text-sm text-muted-foreground">Let children invite friends to join</p>
              </div>
              <Switch checked={allowChildInvites} onCheckedChange={setAllowChildInvites} />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base font-medium">Share Progress</Label>
                <p className="text-sm text-muted-foreground">Share family progress with members</p>
              </div>
              <Switch checked={shareProgress} onCheckedChange={setShareProgress} />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base font-medium">Family Challenges</Label>
                <p className="text-sm text-muted-foreground">Enable family-wide challenges</p>
              </div>
              <Switch checked={familyChallenges} onCheckedChange={setFamilyChallenges} />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base font-medium">Notifications</Label>
                <p className="text-sm text-muted-foreground">Send family activity notifications</p>
              </div>
              <Switch checked={notifications} onCheckedChange={setNotifications} />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <Button type="submit" className="flex-1">
              Save Settings
            </Button>
            <Button type="button" variant="outline" onClick={() => setOpen(false)} className="flex-1">
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
