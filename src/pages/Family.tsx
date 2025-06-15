import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Calendar, Trophy } from 'lucide-react';
import { AddFamilyMemberDialog } from '@/components/family/AddFamilyMemberDialog';
import { FamilySettingsDialog } from '@/components/family/FamilySettingsDialog';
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Users className="h-6 w-6" />
                Active Members
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{familyMembers.length}</div>
              <p className="text-muted-foreground">Family members</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Trophy className="h-6 w-6" />
                Combined Streak
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-600">
                {familyMembers.reduce((sum, member) => sum + member.streak, 0)} Days
              </div>
              <p className="text-muted-foreground">Total family streak</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Calendar className="h-6 w-6" />
                Today's Sessions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">
                {familyMembers.reduce((sum, member) => sum + member.todaySessions, 0)}
              </div>
              <p className="text-muted-foreground">Completed today</p>
            </CardContent>
          </Card>
        </div>

        {/* Family Members and Recent Activity sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Family Members */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Family Members</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {familyMembers.map((member) => (
                <div
                  key={member.id}
                  className={`flex items-center justify-between p-4 rounded-lg border ${
                    member.isCurrentUser ? 'bg-primary/10 border-primary' : 'bg-background'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="text-3xl">{member.avatar}</div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-semibold">{member.name}</h3>
                        {member.role === 'Parent' && <Trophy className="h-4 w-4 text-yellow-500" />}
                        {member.isCurrentUser && (
                          <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded">
                            You
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{member.role} • {member.level}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold">{member.streak} day streak</div>
                    <div className="text-sm text-muted-foreground">
                      {member.todaySessions} sessions today
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {familyActivities.map((activity, index) => (
                <div key={index} className="flex justify-between items-start p-3 rounded-lg bg-muted/50">
                  <div>
                    <p className="font-medium">{activity.activity}</p>
                    <p className="text-sm text-muted-foreground">{activity.time}</p>
                  </div>
                  <span className="text-xs bg-background px-2 py-1 rounded">
                    {activity.date}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Family Challenges section */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Family Challenges</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border rounded-lg">
                <h3 className="text-lg font-semibold mb-2">Weekly Memory Challenge</h3>
                <p className="text-muted-foreground mb-4">
                  Complete 10 memory training sessions as a family this week
                </p>
                <div className="flex justify-between items-center">
                  <div className="text-sm">Progress: 7/10 sessions</div>
                  <div className="text-sm text-green-600 font-medium">3 days left</div>
                </div>
                <div className="w-full bg-muted rounded-full h-2 mt-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '70%' }}></div>
                </div>
              </div>

              <div className="p-4 border rounded-lg">
                <h3 className="text-lg font-semibold mb-2">Focus Masters</h3>
                <p className="text-muted-foreground mb-4">
                  Each family member completes a focus training session today
                </p>
                <div className="flex justify-between items-center">
                  <div className="text-sm">Progress: 2/3 members</div>
                  <div className="text-sm text-orange-600 font-medium">In progress</div>
                </div>
                <div className="w-full bg-muted rounded-full h-2 mt-2">
                  <div className="bg-orange-600 h-2 rounded-full" style={{ width: '67%' }}></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
