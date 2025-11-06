import type { StudySession, UserStats, LeaderboardEntry } from '@shared/schema';

export async function getStudySessions(): Promise<StudySession[]> {
  const response = await fetch('/api/study-sessions');
  if (!response.ok) throw new Error('Failed to fetch study sessions');
  return response.json();
}

export async function createStudySession(date: string, duration: number): Promise<StudySession> {
  const response = await fetch('/api/study-sessions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ date, duration, userId: 'default_user' }),
  });
  if (!response.ok) throw new Error('Failed to create study session');
  return response.json();
}

export async function getUserStats(): Promise<UserStats> {
  const response = await fetch('/api/user-stats');
  if (!response.ok) throw new Error('Failed to fetch user stats');
  return response.json();
}

export async function updateUserStats(stats: Partial<UserStats>): Promise<UserStats> {
  const response = await fetch('/api/user-stats', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(stats),
  });
  if (!response.ok) throw new Error('Failed to update user stats');
  return response.json();
}

export async function resetUserStats(): Promise<void> {
  const response = await fetch('/api/user-stats', {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to reset user stats');
}

export async function getLeaderboard(): Promise<LeaderboardEntry[]> {
  const response = await fetch('/api/leaderboard');
  if (!response.ok) throw new Error('Failed to fetch leaderboard');
  return response.json();
}

export async function updateLeaderboard(studyHours: number, streak: number): Promise<LeaderboardEntry> {
  const response = await fetch('/api/leaderboard', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ studyHours, streak, userId: 'default_user' }),
  });
  if (!response.ok) throw new Error('Failed to update leaderboard');
  return response.json();
}
