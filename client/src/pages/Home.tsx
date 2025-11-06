import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, TrendingUp, Trophy, Clock } from 'lucide-react';
import { Link } from 'wouter';
import { Badge } from '@/components/ui/badge';
import { useQuery } from '@tanstack/react-query';
import { getUserStats, getStudySessions } from '@/lib/api';

export default function Home() {
  const { data: studyData } = useQuery({
    queryKey: ['/api/user-stats'],
    queryFn: getUserStats,
  });
  
  const { data: sessions = [] } = useQuery({
    queryKey: ['/api/study-sessions'],
    queryFn: getStudySessions,
  });
  
  const todaysSessions = sessions.filter(
    session => session.date === new Date().toISOString().split('T')[0]
  );
  const todaysMinutes = todaysSessions.reduce((sum, session) => sum + session.duration, 0);
  const todaysHours = (todaysMinutes / 60).toFixed(1);
  
  if (!studyData) {
    return (
      <div className="min-h-screen pb-20 bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen pb-20 bg-background">
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold mb-2">Smart Study Companion</h1>
          <p className="text-sm text-muted-foreground">
            Balance your study and screen time
          </p>
        </div>
        
        <Card className="p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Today's Study Time</p>
              <p className="text-3xl font-bold" data-testid="text-today-hours">
                {todaysHours}h
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground mb-1">Current Streak</p>
              <div className="flex items-center gap-2 justify-end">
                <span className="text-3xl" role="img" aria-label="fire">
                  🔥
                </span>
                <span className="text-3xl font-bold" data-testid="text-streak">
                  {studyData.dailyStreak}
                </span>
              </div>
            </div>
          </div>
        </Card>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Link href="/timer">
            <Card className="p-6 hover-elevate active-elevate-2 cursor-pointer h-full">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Start Session</h3>
                  <p className="text-xs text-muted-foreground">Begin studying</p>
                </div>
              </div>
            </Card>
          </Link>
          
          <Link href="/progress">
            <Card className="p-6 hover-elevate active-elevate-2 cursor-pointer h-full">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-chart-2/10 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-chart-2" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">View Progress</h3>
                  <p className="text-xs text-muted-foreground">Track stats</p>
                </div>
              </div>
            </Card>
          </Link>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <Link href="/leaderboard">
            <Card className="p-6 hover-elevate active-elevate-2 cursor-pointer h-full">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-chart-3/10 flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-chart-3" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Leaderboard</h3>
                  <p className="text-xs text-muted-foreground">See rankings</p>
                </div>
              </div>
            </Card>
          </Link>
          
          <Link href="/settings">
            <Card className="p-6 hover-elevate active-elevate-2 cursor-pointer h-full">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-muted/50 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Settings</h3>
                  <p className="text-xs text-muted-foreground">Preferences</p>
                </div>
              </div>
            </Card>
          </Link>
        </div>
        
        {studyData.dailyStreak >= 7 && (
          <Card className="p-4 mt-6 bg-primary/5 border-primary/20">
            <div className="flex items-center gap-3">
              <Badge variant="default" className="text-xs">Achievement</Badge>
              <p className="text-sm font-medium">
                7-day streak! You're on fire! 🎉
              </p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
