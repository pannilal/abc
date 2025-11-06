import { 
  type User, 
  type InsertUser,
  type StudySession,
  type InsertStudySession,
  type UserStats,
  type InsertUserStats,
  type LeaderboardEntry,
  type InsertLeaderboardEntry,
} from "@shared/schema";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createStudySession(session: InsertStudySession): Promise<StudySession>;
  getStudySessions(userId?: string): Promise<StudySession[]>;
  
  getUserStats(userId?: string): Promise<UserStats | undefined>;
  updateUserStats(stats: Partial<UserStats> & { userId?: string }): Promise<UserStats>;
  resetUserStats(userId?: string): Promise<void>;
  
  getLeaderboard(): Promise<LeaderboardEntry[]>;
  updateLeaderboardEntry(entry: Partial<LeaderboardEntry> & { userId?: string }): Promise<LeaderboardEntry>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private sessions: StudySession[] = [];
  private stats: Map<string, UserStats> = new Map();
  private leaderboard: LeaderboardEntry[] = [];
  
  constructor() {
    const mockData: LeaderboardEntry[] = [
      { id: '1', name: 'Alex Chen', studyHours: 45.5, streak: 12, isUser: 0 },
      { id: '2', name: 'Jordan Smith', studyHours: 38.2, streak: 8, isUser: 0 },
      { id: '3', name: 'Sam Taylor', studyHours: 35.7, streak: 15, isUser: 0 },
      { id: '4', name: 'Morgan Lee', studyHours: 32.1, streak: 6, isUser: 0 },
      { id: '5', name: 'Casey Brown', studyHours: 28.9, streak: 9, isUser: 0 },
    ];
    this.leaderboard = mockData;
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(u => u.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const user: User = {
      id: crypto.randomUUID(),
      ...insertUser,
    };
    this.users.set(user.id, user);
    return user;
  }

  async createStudySession(session: InsertStudySession): Promise<StudySession> {
    const created: StudySession = {
      id: crypto.randomUUID(),
      userId: session.userId || 'default_user',
      date: session.date,
      duration: session.duration,
      createdAt: new Date(),
    };
    this.sessions.push(created);
    return created;
  }

  async getStudySessions(userId: string = 'default_user'): Promise<StudySession[]> {
    return this.sessions
      .filter(s => s.userId === userId)
      .sort((a, b) => {
        const timeA = a.createdAt?.getTime() || 0;
        const timeB = b.createdAt?.getTime() || 0;
        return timeB - timeA;
      });
  }

  async getUserStats(userId: string = 'default_user'): Promise<UserStats | undefined> {
    let stats = this.stats.get(userId);
    
    if (!stats) {
      stats = {
        id: crypto.randomUUID(),
        userId,
        totalStudyHours: 0,
        dailyStreak: 0,
        lastStudyDate: null,
        notificationsEnabled: 1,
      };
      this.stats.set(userId, stats);
    }
    
    return stats;
  }

  async updateUserStats(stats: Partial<UserStats> & { userId?: string }): Promise<UserStats> {
    const userId = stats.userId || 'default_user';
    const existing = await this.getUserStats(userId);
    
    if (!existing) {
      const newStats: UserStats = {
        id: crypto.randomUUID(),
        userId,
        totalStudyHours: stats.totalStudyHours || 0,
        dailyStreak: stats.dailyStreak || 0,
        lastStudyDate: stats.lastStudyDate || null,
        notificationsEnabled: stats.notificationsEnabled ?? 1,
      };
      this.stats.set(userId, newStats);
      return newStats;
    }
    
    const updated: UserStats = {
      ...existing,
      ...stats,
      userId,
    };
    this.stats.set(userId, updated);
    return updated;
  }

  async resetUserStats(userId: string = 'default_user'): Promise<void> {
    this.sessions = this.sessions.filter(s => s.userId !== userId);
    this.stats.delete(userId);
    
    const userEntry = this.leaderboard.find(e => e.isUser === 1);
    if (userEntry) {
      userEntry.studyHours = 0;
      userEntry.streak = 0;
    }
  }

  async getLeaderboard(): Promise<LeaderboardEntry[]> {
    return [...this.leaderboard].sort((a, b) => b.studyHours - a.studyHours);
  }

  async updateLeaderboardEntry(entry: Partial<LeaderboardEntry> & { userId?: string }): Promise<LeaderboardEntry> {
    const existing = this.leaderboard.find(e => e.isUser === 1);
    
    if (existing) {
      existing.studyHours = entry.studyHours ?? existing.studyHours;
      existing.streak = entry.streak ?? existing.streak;
      return existing;
    } else {
      const created: LeaderboardEntry = {
        id: crypto.randomUUID(),
        name: 'You',
        studyHours: entry.studyHours || 0,
        streak: entry.streak || 0,
        isUser: 1,
      };
      this.leaderboard.push(created);
      return created;
    }
  }
}

export const storage = new MemStorage();
