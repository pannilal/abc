import { Card } from '@/components/ui/card';
import { ArrowLeft, Clock, Flame, BookOpen } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';
import { useQuery } from '@tanstack/react-query';
import { getUserStats, getStudySessions } from '@/lib/api';

export default function Progress() {
  const { data: studyData } = useQuery({
    queryKey: ['/api/user-stats'],
    queryFn: getUserStats,
  });
  
  const { data: sessions = [] } = useQuery({
    queryKey: ['/api/study-sessions'],
    queryFn: getStudySessions,
  });
  
  if (!studyData) {
    return (
      <div className="min-h-screen pb-20 bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }
  
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return date.toISOString().split('T')[0];
  });
  
  const chartData = last7Days.map(date => {
    const daySessions = sessions.filter(s => s.date === date);
    const minutes = daySessions.reduce((sum, s) => sum + s.duration, 0);
    const dayName = new Date(date).toLocaleDateString('en-US', { weekday: 'short' });
    return {
      day: dayName,
      hours: Number((minutes / 60).toFixed(1)),
      isToday: date === new Date().toISOString().split('T')[0],
    };
  });
  
  const totalSessions = sessions.length;
  
  return (
    <div className="min-h-screen pb-20 bg-background">
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="flex items-center mb-8">
          <Link href="/">
            <Button variant="ghost" size="icon" data-testid="button-back">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold ml-2">Your Progress</h1>
        </div>
        
        <div className="grid grid-cols-3 gap-4 mb-6">
          <Card className="p-4">
            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <p className="text-2xl font-bold" data-testid="text-total-hours">
                {studyData.totalStudyHours.toFixed(1)}
              </p>
              <p className="text-xs text-muted-foreground">Total Hours</p>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-chart-3/10 flex items-center justify-center mb-2">
                <Flame className="w-5 h-5 text-chart-3" />
              </div>
              <p className="text-2xl font-bold" data-testid="text-streak">
                {studyData.dailyStreak}
              </p>
              <p className="text-xs text-muted-foreground">Day Streak</p>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-chart-2/10 flex items-center justify-center mb-2">
                <BookOpen className="w-5 h-5 text-chart-2" />
              </div>
              <p className="text-2xl font-bold" data-testid="text-total-sessions">
                {totalSessions}
              </p>
              <p className="text-xs text-muted-foreground">Sessions</p>
            </div>
          </Card>
        </div>
        
        <Card className="p-6 mb-6">
          <h2 className="font-semibold mb-4">Weekly Activity</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <XAxis 
                dataKey="day" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
              />
              <Bar dataKey="hours" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.isToday ? 'hsl(var(--primary))' : 'hsl(var(--chart-2))'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>
        
        <Card className="p-6">
          <h2 className="font-semibold mb-4">Achievements</h2>
          <div className="space-y-3">
            <div className={`flex items-center gap-3 p-3 rounded-lg ${studyData.dailyStreak >= 7 ? 'bg-primary/5' : 'bg-muted/30'}`}>
              <span className="text-2xl">🔥</span>
              <div className="flex-1">
                <p className="font-medium text-sm">Week Warrior</p>
                <p className="text-xs text-muted-foreground">Study for 7 days straight</p>
              </div>
              {studyData.dailyStreak >= 7 && (
                <span className="text-xs font-semibold text-primary">Unlocked!</span>
              )}
            </div>
            
            <div className={`flex items-center gap-3 p-3 rounded-lg ${studyData.totalStudyHours >= 10 ? 'bg-primary/5' : 'bg-muted/30'}`}>
              <span className="text-2xl">⏰</span>
              <div className="flex-1">
                <p className="font-medium text-sm">Time Master</p>
                <p className="text-xs text-muted-foreground">Complete 10 hours of study</p>
              </div>
              {studyData.totalStudyHours >= 10 && (
                <span className="text-xs font-semibold text-primary">Unlocked!</span>
              )}
            </div>
            
            <div className={`flex items-center gap-3 p-3 rounded-lg ${totalSessions >= 20 ? 'bg-primary/5' : 'bg-muted/30'}`}>
              <span className="text-2xl">📚</span>
              <div className="flex-1">
                <p className="font-medium text-sm">Study Champion</p>
                <p className="text-xs text-muted-foreground">Complete 20 study sessions</p>
              </div>
              {totalSessions >= 20 && (
                <span className="text-xs font-semibold text-primary">Unlocked!</span>
              )}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
