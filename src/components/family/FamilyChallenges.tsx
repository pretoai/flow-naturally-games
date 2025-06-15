
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChallengeCreationDialog } from './ChallengeCreationDialog';
import { CheckCircle, Clock, Users } from 'lucide-react';

interface Challenge {
  id: string;
  title: string;
  description: string;
  progress: number;
  total: number;
  status: string;
  timeLeft: string;
  progressPercentage: number;
  color: string;
  isCompleted: boolean;
  participants: string[];
  createdAt: Date;
  expiresAt: Date;
}

interface FamilyChallengesProps {
  challenges: Challenge[];
  onCreateChallenge: (challenge: {
    title: string;
    description: string;
    total: number;
    duration: number;
  }) => void;
  onParticipate: (challengeId: string) => void;
  onCompleteTask: (challengeId: string) => void;
  currentUserId: string;
}

export const FamilyChallenges: React.FC<FamilyChallengesProps> = ({ 
  challenges, 
  onCreateChallenge,
  onParticipate,
  onCompleteTask,
  currentUserId
}) => {
  const getStatusIcon = (challenge: Challenge) => {
    if (challenge.isCompleted) {
      return <CheckCircle className="h-4 w-4 text-green-600" />;
    }
    return <Clock className="h-4 w-4 text-orange-600" />;
  };

  const canParticipate = (challenge: Challenge) => {
    return !challenge.isCompleted && !challenge.participants.includes(currentUserId);
  };

  const canCompleteTask = (challenge: Challenge) => {
    return !challenge.isCompleted && challenge.participants.includes(currentUserId);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="text-2xl">Family Challenges</CardTitle>
          <ChallengeCreationDialog onCreateChallenge={onCreateChallenge} />
        </div>
      </CardHeader>
      <CardContent>
        {challenges.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No challenges yet. Create your first family challenge!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {challenges.map((challenge) => (
              <div 
                key={challenge.id} 
                className={`p-4 border rounded-lg ${
                  challenge.isCompleted ? 'bg-green-50 border-green-200' : 'bg-background'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-semibold">{challenge.title}</h3>
                  {getStatusIcon(challenge)}
                </div>
                <p className="text-muted-foreground mb-4">{challenge.description}</p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between items-center">
                    <div className="text-sm">
                      Progress: {challenge.progress}/{challenge.total}
                    </div>
                    <div className={`text-sm font-medium ${
                      challenge.color === 'green' ? 'text-green-600' : 'text-orange-600'
                    }`}>
                      {challenge.timeLeft}
                    </div>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all ${
                        challenge.isCompleted 
                          ? 'bg-green-600' 
                          : challenge.color === 'green' 
                            ? 'bg-green-600' 
                            : 'bg-orange-600'
                      }`} 
                      style={{ width: `${challenge.progressPercentage}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div className="text-sm text-muted-foreground">
                    {challenge.participants.length} participant(s)
                  </div>
                  <div className="flex gap-2">
                    {canParticipate(challenge) && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => onParticipate(challenge.id)}
                      >
                        Join Challenge
                      </Button>
                    )}
                    {canCompleteTask(challenge) && (
                      <Button 
                        size="sm"
                        onClick={() => onCompleteTask(challenge.id)}
                      >
                        Complete Task
                      </Button>
                    )}
                    {challenge.isCompleted && (
                      <span className="text-sm text-green-600 font-medium">
                        Completed! 🎉
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
