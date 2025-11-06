import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { ArrowLeft, Bell, Trash2 } from 'lucide-react';
import { Link } from 'wouter';
import { useState } from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { useQuery, useMutation } from '@tanstack/react-query';
import { getUserStats, updateUserStats, resetUserStats } from '@/lib/api';
import { queryClient } from '@/lib/queryClient';

export default function Settings() {
  const { toast } = useToast();
  const [showResetDialog, setShowResetDialog] = useState(false);
  
  const { data: studyData } = useQuery({
    queryKey: ['/api/user-stats'],
    queryFn: getUserStats,
  });
  
  const updateStatsMutation = useMutation({
    mutationFn: updateUserStats,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/user-stats'] });
    },
  });
  
  const resetMutation = useMutation({
    mutationFn: resetUserStats,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/user-stats'] });
      queryClient.invalidateQueries({ queryKey: ['/api/study-sessions'] });
      queryClient.invalidateQueries({ queryKey: ['/api/leaderboard'] });
      setShowResetDialog(false);
      toast({
        title: 'Data reset',
        description: 'All study data has been cleared',
        variant: 'destructive',
      });
    },
  });
  
  const handleNotificationToggle = (enabled: boolean) => {
    if (studyData) {
      updateStatsMutation.mutate({
        notificationsEnabled: enabled ? 1 : 0,
      });
      
      if (enabled && 'Notification' in window) {
        Notification.requestPermission();
      }
      
      toast({
        title: enabled ? 'Notifications enabled' : 'Notifications disabled',
        description: enabled 
          ? 'You will receive daily study reminders' 
          : 'Daily reminders are turned off',
      });
    }
  };
  
  const handleReset = () => {
    resetMutation.mutate();
  };
  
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
        <div className="flex items-center mb-8">
          <Link href="/">
            <Button variant="ghost" size="icon" data-testid="button-back">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold ml-2">Settings</h1>
        </div>
        
        <div className="space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-muted-foreground mb-3 px-1">
              NOTIFICATIONS
            </h2>
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Bell className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Daily Reminders</p>
                    <p className="text-sm text-muted-foreground">
                      Get reminded to study
                    </p>
                  </div>
                </div>
                <Switch
                  checked={studyData.notificationsEnabled === 1}
                  onCheckedChange={handleNotificationToggle}
                  data-testid="switch-notifications"
                />
              </div>
            </Card>
          </div>
          
          <div>
            <h2 className="text-sm font-semibold text-muted-foreground mb-3 px-1">
              DATA
            </h2>
            <Card className="p-4">
              <Button
                variant="destructive"
                className="w-full justify-start"
                onClick={() => setShowResetDialog(true)}
                data-testid="button-reset-data"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Reset All Data
              </Button>
              <p className="text-xs text-muted-foreground mt-3 px-1">
                This will clear all your study hours, streaks, and sessions. This action cannot be undone.
              </p>
            </Card>
          </div>
          
          <div>
            <h2 className="text-sm font-semibold text-muted-foreground mb-3 px-1">
              ABOUT
            </h2>
            <Card className="p-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">App Version</span>
                  <span className="font-medium">1.0.0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Study Hours</span>
                  <span className="font-medium" data-testid="text-total-hours">
                    {studyData.totalStudyHours.toFixed(1)}h
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Current Streak</span>
                  <span className="font-medium" data-testid="text-current-streak">
                    {studyData.dailyStreak} days
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
      
      <AlertDialog open={showResetDialog} onOpenChange={setShowResetDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reset all data?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete all your study hours, streaks, and session history. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-reset">Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleReset}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-testid="button-confirm-reset"
            >
              Reset Data
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
