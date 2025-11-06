import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Trophy, Flame } from 'lucide-react';
import { Link } from 'wouter';
import { Badge } from '@/components/ui/badge';
import { useQuery } from '@tanstack/react-query';
import { getLeaderboard, getUserStats } from '@/lib/api';

export default function Leaderboard() {
  const { data: leaderboard = [] } = useQuery({
    queryKey: ['/api/leaderboard'],
    queryFn: getLeaderboard,
  });
  
  const { data: studyData } = useQuery({
    queryKey: ['/api/user-stats'],
    queryFn: getUserStats,
  });
  
  if (!studyData) {
    return (
      <div className="min-h-screen pb-20 bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }
  
  const sortedEntries = [...leaderboard].sort((a, b) => b.studyHours - a.studyHours);
  const userRank = sortedEntries.findIndex(e => e.isUser === 1) + 1;
  
  const getMedalIcon = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return null;
  };
  
  return (
    <div className="min-h-screen pb-20 bg-background">
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="flex items-center mb-8">
          <Link href="/">
            <Button variant="ghost" size="icon" data-testid="button-back">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold ml-2">Leaderboard</h1>
        </div>
        
        <Card className="p-6 mb-6 bg-gradient-to-br from-primary/10 to-chart-2/10 border-primary/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Your Rank</p>
                <p className="text-2xl font-bold" data-testid="text-user-rank">
                  #{userRank}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Study Hours</p>
              <p className="text-2xl font-bold" data-testid="text-user-hours">
                {studyData.totalStudyHours.toFixed(1)}h
              </p>
            </div>
          </div>
        </Card>
        
        <div className="space-y-3 mb-6">
          {sortedEntries.map((entry, index) => {
            const rank = index + 1;
            const isUser = entry.isUser === 1;
            const medal = getMedalIcon(rank);
            
            return (
              <Card 
                key={entry.id}
                className={`p-4 ${isUser ? 'border-primary/40 bg-primary/5' : ''}`}
                data-testid={`card-leaderboard-${entry.id}`}
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-muted text-lg font-bold">
                    {medal || rank}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold" data-testid={`text-name-${entry.id}`}>
                        {entry.name}
                      </p>
                      {isUser && <Badge variant="default" className="text-xs">You</Badge>}
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Flame className="w-3 h-3" />
                        {entry.streak} days
                      </span>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-lg font-bold" data-testid={`text-hours-${entry.id}`}>
                      {entry.studyHours.toFixed(1)}h
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
        
        <Button 
          className="w-full"
          variant="outline"
          data-testid="button-challenge-friend"
          onClick={() => console.log('Challenge friend triggered')}
        >
          Challenge a Friend
        </Button>
      </div>
    </div>
  );
}
