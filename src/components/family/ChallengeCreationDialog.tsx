
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus } from 'lucide-react';

interface ChallengeCreationDialogProps {
  onCreateChallenge: (challenge: {
    title: string;
    description: string;
    total: number;
    duration: number;
  }) => void;
}

export const ChallengeCreationDialog: React.FC<ChallengeCreationDialogProps> = ({
  onCreateChallenge,
}) => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [total, setTotal] = useState(10);
  const [duration, setDuration] = useState(7);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    onCreateChallenge({
      title: title.trim(),
      description: description.trim(),
      total,
      duration,
    });

    // Reset form
    setTitle('');
    setDescription('');
    setTotal(10);
    setDuration(7);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="mb-4">
          <Plus className="h-4 w-4 mr-2" />
          Create Challenge
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create Family Challenge</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="title">Challenge Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter challenge title"
              required
            />
          </div>
          <div>
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the challenge"
              required
            />
          </div>
          <div>
            <Label htmlFor="total">Target Goal</Label>
            <Input
              id="total"
              type="number"
              value={total}
              onChange={(e) => setTotal(Number(e.target.value))}
              min="1"
              required
            />
          </div>
          <div>
            <Label htmlFor="duration">Duration (days)</Label>
            <Input
              id="duration"
              type="number"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              min="1"
              required
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Create Challenge</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
