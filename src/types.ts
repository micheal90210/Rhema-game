export interface User {
  id: string;
  username: string;
  points: number;
  badge: string;
  telegramId?: string;
  rank?: number;
}

export interface Reward {
  id: string;
  title: string;
  description: string;
  pointsRequired: number;
  available: boolean;
}

export interface CommunityData {
  users: User[];
  rewards: Reward[];
}

export interface ActivityLog {
  id: string;
  type: "award" | "deduct" | "user_added" | "user_edited" | "user_deleted";
  message: string;
  timestamp: number;
  userId?: string;
  username?: string;
  points?: number;
}
