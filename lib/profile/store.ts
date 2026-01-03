import { SavedDoubt, UserProfile } from "./types";

export interface ProfileStore {
  getOrCreateProfile(userId: string): Promise<UserProfile>;
  updateProfile(userId: string, partial: Partial<UserProfile>): Promise<UserProfile>;
  addDoubt(userId: string, doubt: SavedDoubt): Promise<SavedDoubt>;
  listRecentDoubts(userId: string, examId?: string, limit?: number): Promise<SavedDoubt[]>;
  markHelpful(userId: string, doubtId: string, helpful: boolean): Promise<SavedDoubt | null>;
}
