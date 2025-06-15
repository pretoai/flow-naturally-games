
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy } from 'lucide-react';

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

interface FamilyMembersListProps {
  familyMembers: FamilyMember[];
}

export const FamilyMembersList: React.FC<FamilyMembersListProps> = ({ familyMembers }) => {
  return (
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
  );
};
