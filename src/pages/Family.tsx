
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

  const [familyActivities, setFamilyActivities] = useState([
    { date: 'Today', activity: 'Sarah completed Memory Flow', time: '2 hours ago' },
    { date: 'Today', activity: 'Agnes achieved 5-day streak!', time: '4 hours ago' },
    { date: 'Yesterday', activity: 'Mike started Focus Training', time: '1 day ago' },
    { date: 'Yesterday', activity: 'Family challenge completed', time: '1 day ago' }
  ]);

  const [familyChallenges, setFamilyChallenges] = useState([
    {
      id: '1',
      title: 'Weekly Memory Challenge',
      description: 'Complete 10 memory training sessions as a family this week',
      progress: 7,
      total: 10,
      status: '3 days left',
      timeLeft: '3 days left',
      progressPercentage: 70,
      color: 'green',
      isCompleted: false,
      participants: ['1', '2'],
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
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
      color: 'orange',
      isCompleted: false,
      participants: ['1', '2', '3'],
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000)
    }
  ]);

  const currentUserId = '1'; // Agnes is the current user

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

  const handleCreateChallenge = (challengeData: {
    title: string;
    description: string;
    total: number;
    duration: number;
  }) => {
    const newChallenge = {
      id: Date.now().toString(),
      title: challengeData.title,
      description: challengeData.description,
      progress: 0,
      total: challengeData.total,
      status: 'Just started',
      timeLeft: `${challengeData.duration} days left`,
      progressPercentage: 0,
      color: 'orange',
      isCompleted: false,
      participants: [],
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + challengeData.duration * 24 * 60 * 60 * 1000)
    };

    setFamilyChallenges([...familyChallenges, newChallenge]);
    setFamilyActivities([
      { date: 'Now', activity: `New challenge created: ${challengeData.title}`, time: 'Just now' },
      ...familyActivities
    ]);

    toast({
      title: "Challenge created!",
      description: `${challengeData.title} has been added to your family challenges.`,
    });
  };

  const handleParticipate = (challengeId: string) => {
    setFamilyChallenges(challenges =>
      challenges.map(challenge => {
        if (challenge.id === challengeId) {
          const updatedParticipants = [...challenge.participants, currentUserId];
          return {
            ...challenge,
            participants: updatedParticipants
          };
        }
        return challenge;
      })
    );

    const challenge = familyChallenges.find(c => c.id === challengeId);
    if (challenge) {
      setFamilyActivities([
        { date: 'Now', activity: `You joined challenge: ${challenge.title}`, time: 'Just now' },
        ...familyActivities
      ]);

      toast({
        title: "Joined challenge!",
        description: `You're now participating in ${challenge.title}.`,
      });
    }
  };

  const handleCompleteTask = (challengeId: string) => {
    setFamilyChallenges(challenges =>
      challenges.map(challenge => {
        if (challenge.id === challengeId) {
          const newProgress = Math.min(challenge.progress + 1, challenge.total);
          const newProgressPercentage = (newProgress / challenge.total) * 100;
          const isCompleted = newProgress >= challenge.total;
          
          return {
            ...challenge,
            progress: newProgress,
            progressPercentage: newProgressPercentage,
            isCompleted,
            status: isCompleted ? 'Completed' : challenge.status,
            color: isCompleted ? 'green' : challenge.color
          };
        }
        return challenge;
      })
    );

    const challenge = familyChallenges.find(c => c.id === challengeId);
    if (challenge) {
      const updatedChallenge = familyChallenges.find(c => c.id === challengeId);
      const isNowCompleted = challenge.progress + 1 >= challenge.total;
      
      setFamilyActivities([
        { 
          date: 'Now', 
          activity: isNowCompleted 
            ? `Challenge completed: ${challenge.title}! 🎉` 
            : `Progress made on: ${challenge.title}`, 
          time: 'Just now' 
        },
        ...familyActivities
      ]);

      toast({
        title: isNowCompleted ? "Challenge completed!" : "Task completed!",
        description: isNowCompleted 
          ? `Congratulations! Your family completed ${challenge.title}!` 
          : `Great job! You made progress on ${challenge.title}.`,
      });
    }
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
        <FamilyChallenges 
          challenges={familyChallenges}
          onCreateChallenge={handleCreateChallenge}
          onParticipate={handleParticipate}
          onCompleteTask={handleCompleteTask}
          currentUserId={currentUserId}
        />
      </div>
    </div>
  );
};
