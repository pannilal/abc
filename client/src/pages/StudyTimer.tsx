import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Play, Pause, Square } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import CircularTimer from '@/components/CircularTimer';
import BreakReminderDialog from '@/components/BreakReminderDialog';
import { useMutation, useQuery } from '@tanstack/react-query';
import { createStudySession, getUserStats, updateUserStats, updateLeaderboard } from '@/lib/api';
import { queryClient } from '@/lib/queryClient';

export default function StudyTimer() {
  const [, setLocation] = useLocation();
  const [timeInSeconds, setTimeInSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [showBreakReminder, setShowBreakReminder] = useState(false);
  const intervalRef = useRef<number | null>(null);
  
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = window.setInterval(() => {
        setTimeInSeconds(prev => {
          const newTime = prev + 1;
          if (newTime > 0 && newTime % 3000 === 0) {
            setShowBreakReminder(true);
          }
          return newTime;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);
  
  const handleStartPause = () => {
    setIsRunning(!isRunning);
  };
  
  const createSessionMutation = useMutation({
    mutationFn: async (duration: number) => {
      const today = new Date().toISOString().split('T')[0];
      await createStudySession(today, duration);
      
      const currentStats = await getUserStats();
      
      if (currentStats) {
        const newTotalHours = currentStats.totalStudyHours + (duration / 60);
        let newStreak = currentStats.dailyStreak;
        
        if (currentStats.lastStudyDate !== today) {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = yesterday.toISOString().split('T')[0];
          
          if (currentStats.lastStudyDate === yesterdayStr) {
            newStreak += 1;
          } else if (currentStats.lastStudyDate === null) {
            newStreak = 1;
          } else {
            newStreak = 1;
          }
        }
        
        await updateUserStats({
          totalStudyHours: newTotalHours,
          dailyStreak: newStreak,
          lastStudyDate: today,
        });
        
        await updateLeaderboard(newTotalHours, newStreak);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/user-stats'] });
      queryClient.invalidateQueries({ queryKey: ['/api/study-sessions'] });
      queryClient.invalidateQueries({ queryKey: ['/api/leaderboard'] });
    },
  });
  
  const handleStop = () => {
    if (timeInSeconds > 0) {
      const minutes = Math.floor(timeInSeconds / 60);
      createSessionMutation.mutate(minutes);
    }
    setIsRunning(false);
    setTimeInSeconds(0);
    setLocation('/');
  };
  
  const currentMinutes = Math.floor(timeInSeconds / 60);
  
  return (
    <div className="min-h-screen pb-20 bg-background">
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="flex items-center mb-8">
          <Link href="/">
            <Button variant="ghost" size="icon" data-testid="button-back">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold ml-2">Study Session</h1>
        </div>
        
        <div className="flex flex-col items-center justify-center py-12">
          <CircularTimer timeInSeconds={timeInSeconds} maxTime={3000} />
          
          <p className="text-sm text-muted-foreground mt-4 mb-12" data-testid="text-session-duration">
            Session: {currentMinutes} minutes
          </p>
          
          <div className="flex gap-4 w-full max-w-xs">
            <Button
              onClick={handleStartPause}
              size="lg"
              className="flex-1 h-14"
              data-testid={isRunning ? "button-pause" : "button-start"}
            >
              {isRunning ? (
                <>
                  <Pause className="w-5 h-5 mr-2" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-5 h-5 mr-2" />
                  Start
                </>
              )}
            </Button>
            
            {timeInSeconds > 0 && (
              <Button
                onClick={handleStop}
                variant="outline"
                size="lg"
                className="h-14"
                data-testid="button-stop"
              >
                <Square className="w-5 h-5" />
              </Button>
            )}
          </div>
        </div>
        
        <Card className="p-6 mt-8">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-primary">{currentMinutes}</p>
              <p className="text-sm text-muted-foreground">Minutes</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-chart-2">
                {(timeInSeconds / 60 / 60).toFixed(1)}
              </p>
              <p className="text-sm text-muted-foreground">Hours</p>
            </div>
          </div>
        </Card>
        
        <div className="mt-6 p-4 bg-muted/30 rounded-lg">
          <p className="text-sm text-center text-muted-foreground">
            💡 Tip: You'll get a break reminder every 50 minutes
          </p>
        </div>
      </div>
      
      <BreakReminderDialog 
        open={showBreakReminder} 
        onClose={() => setShowBreakReminder(false)} 
      />
    </div>
  );
}
