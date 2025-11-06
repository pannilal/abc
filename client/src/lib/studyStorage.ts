export interface StudySession {
  date: string;
  duration: number;
}

export interface StudyData {
  totalStudyHours: number;
  dailyStreak: number;
  studySessions: StudySession[];
  lastStudyDate: string | null;
  notificationsEnabled: boolean;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  studyHours: number;
  streak: number;
}

const STORAGE_KEY = 'smart_study_data';
const LEADERBOARD_KEY = 'study_leaderboard';

export function getStudyData(): StudyData {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  return {
    totalStudyHours: 0,
    dailyStreak: 0,
    studySessions: [],
    lastStudyDate: null,
    notificationsEnabled: true,
  };
}

export function saveStudyData(data: StudyData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function addStudySession(durationMinutes: number): void {
  const data = getStudyData();
  const today = new Date().toISOString().split('T')[0];
  
  data.totalStudyHours += durationMinutes / 60;
  data.studySessions.push({
    date: today,
    duration: durationMinutes,
  });
  
  if (data.lastStudyDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];
    
    if (data.lastStudyDate === yesterdayStr) {
      data.dailyStreak += 1;
    } else if (data.lastStudyDate === null) {
      data.dailyStreak = 1;
    } else {
      data.dailyStreak = 1;
    }
    data.lastStudyDate = today;
  }
  
  saveStudyData(data);
}

export function resetStudyData(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function getLeaderboardData(): LeaderboardEntry[] {
  const stored = localStorage.getItem(LEADERBOARD_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  
  const mockData: LeaderboardEntry[] = [
    { id: '1', name: 'Alex Chen', studyHours: 45.5, streak: 12 },
    { id: '2', name: 'Jordan Smith', studyHours: 38.2, streak: 8 },
    { id: '3', name: 'Sam Taylor', studyHours: 35.7, streak: 15 },
    { id: '4', name: 'Morgan Lee', studyHours: 32.1, streak: 6 },
    { id: '5', name: 'Casey Brown', studyHours: 28.9, streak: 9 },
  ];
  
  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(mockData));
  return mockData;
}

export function updateUserInLeaderboard(studyHours: number, streak: number): void {
  const leaderboard = getLeaderboardData();
  const userIndex = leaderboard.findIndex(entry => entry.name === 'You');
  
  if (userIndex >= 0) {
    leaderboard[userIndex].studyHours = studyHours;
    leaderboard[userIndex].streak = streak;
  } else {
    leaderboard.push({
      id: 'user',
      name: 'You',
      studyHours,
      streak,
    });
  }
  
  leaderboard.sort((a, b) => b.studyHours - a.studyHours);
  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(leaderboard));
}
