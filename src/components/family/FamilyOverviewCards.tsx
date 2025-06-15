
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Calendar, Trophy } from 'lucide-react';

interface FamilyMember {
  id: number;
  name: string;
  role: string;
  avatar: string;
  streak: number;
  level: string;
  todaySessions: number;
  isCurrentUser: boolean;
}

interface FamilyOverviewCardsProps {
  familyMembers: FamilyMember[];
}

export const FamilyOverviewCards: React.FC<FamilyOverviewCardsProps> = ({ familyMembers }) => {
  const totalStreak = familyMembers.reduce((sum, member) => sum + member.streak, 0);
  const totalTodaySessions = familyMembers.reduce((sum, member) => sum + member.todaySessions, 0);

  return (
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
            {totalStreak} Days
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
            {totalTodaySessions}
          </div>
          <p className="text-muted-foreground">Completed today</p>
        </CardContent>
      </Card>
    </div>
  );
};
