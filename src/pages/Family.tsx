
import React, { useState } from 'react';
import { AddFamilyMemberDialog } from '@/components/family/AddFamilyMemberDialog';
import { FamilySettingsDialog } from '@/components/family/FamilySettingsDialog';
import { FamilyOverviewCards } from '@/components/family/FamilyOverviewCards';
import { FamilyMembersList } from '@/components/family/FamilyMembersList';
import { RecentActivity } from '@/components/family/RecentActivity';
import { FamilyChallenges } from '@/components/family/FamilyChallenges';
import { useToast } from '@/hooks/use-toast';

interface FamilyProps {
  isHighContrast: boolean;
}

export const Family: React.FC<FamilyProps> = ({ isHighContrast }) => {
  const { toast } = useToast();
  
  // Mock family data - in real app would come from context/API
  const [familyMembers, setFamilyMembers] = useState([
    {
      id: 1,
      name: 'Agnes',
      role: 'Parent',
      avatar: '👩‍💼',
      streak: 5,
      level: 'Advanced',
      todaySessions: 2,
      isCurrentUser: true
    },
    {
      id: 2,
      name: 'Sarah',
      role: 'Daughter',
      avatar: '👧',
      streak: 3,
      level: 'Intermediate',
      todaySessions: 1,
      isCurrentUser: false
    },
    {
      id: 3,
      name: 'Mike',
      role: 'Son',
      avatar: '👦',
      streak: 1,
      level: 'Beginner',
      todaySessions: 0,
      isCurrentUser: false
    }
  ]);

  const familyActivities = [
    { date: 'Today', activity: 'Sarah completed Memory Flow', time: '2 hours ago' },
    { date: 'Today', activity: 'Agnes achieved 5-day streak!', time: '4 hours ago' },
    { date: 'Yesterday', activity: 'Mike started Focus Training', time: '1 day ago' },
    { date: 'Yesterday', activity: 'Family challenge completed', time: '1 day ago' }
  ];

  const familyChallenges = [
    {
      id: '1',
      title: 'Weekly Memory Challenge',
      description: 'Complete 10 memory training sessions as a family this week',
      progress: 7,
      total: 10,
      status: '3 days left',
      timeLeft: '3 days left',
      progressPercentage: 70,
      color: 'green'
    },
    {
      id: '2',
      title: 'Focus Masters',
      description: 'Each family member completes a focus training session today',
      progress: 2,
      total: 3,
      status: 'In progress',
      timeLeft: 'In progress',
      progressPercentage: 67,
      color: 'orange'
    }
  ];

  const handleAddMember = (newMember: any) => {
    setFamilyMembers([...familyMembers, newMember]);
    toast({
      title: "Family member added!",
      description: `${newMember.name} has been added to your family.`,
    });
  };

  const handleSaveSettings = (settings: any) => {
    console.log('Family settings saved:', settings);
    toast({
      title: "Settings saved!",
      description: "Your family settings have been updated.",
    });
  };

  return (
    <div className={`min-h-screen ${isHighContrast ? 'bg-black text-white' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Family Flow</h1>
            <p className="text-lg text-muted-foreground mt-2">
              Track your family's cognitive training progress together
            </p>
          </div>
          <div className="flex gap-4">
            <AddFamilyMemberDialog onAddMember={handleAddMember} />
            <FamilySettingsDialog onSaveSettings={handleSaveSettings} />
          </div>
        </div>

        {/* Family Overview Cards */}
        <FamilyOverviewCards familyMembers={familyMembers} />

        {/* Family Members and Recent Activity sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <FamilyMembersList familyMembers={familyMembers} />
          <RecentActivity activities={familyActivities} />
        </div>

        {/* Family Challenges section */}
        <FamilyChallenges challenges={familyChallenges} />
      </div>
    </div>
  );
};
