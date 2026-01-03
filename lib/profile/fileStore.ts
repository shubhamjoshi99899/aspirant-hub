import { randomUUID } from "crypto";
import fs from "fs/promises";
import path from "path";
import { ProfileStore } from "./store";
import { SavedDoubt, UserProfile } from "./types";

interface ProfileData {
  users: Record<string, UserProfile>;
}

const dataPath = path.join(process.cwd(), "data", "profiles.json");
const tempPath = `${dataPath}.tmp`;

const ensureServer = () => {
  if (typeof window !== "undefined") {
    throw new Error("Profile store is server-only");
  }
};

const ensureFile = async () => {
  await fs.mkdir(path.dirname(dataPath), { recursive: true });
  try {
    await fs.access(dataPath);
  } catch {
    const seed: ProfileData = { users: {} };
    await fs.writeFile(dataPath, JSON.stringify(seed, null, 2), "utf-8");
  }
};

const readData = async (): Promise<ProfileData> => {
  ensureServer();
  await ensureFile();
  try {
    const raw = await fs.readFile(dataPath, "utf-8");
    const parsed = JSON.parse(raw) as ProfileData;
    return parsed && parsed.users ? parsed : { users: {} };
  } catch (error) {
    console.error("Failed to read profile data", error);
    return { users: {} };
  }
};

const writeData = async (data: ProfileData) => {
  ensureServer();
  await fs.writeFile(tempPath, JSON.stringify(data, null, 2), "utf-8");
  await fs.rename(tempPath, dataPath);
};

const now = () => Date.now();

const normalizeProfile = (profile: UserProfile): UserProfile => {
  return {
    id: profile.id,
    name: profile.name,
    dob: profile.dob,
    category: profile.category,
    gender: profile.gender,
    education: profile.education,
    targetExams: profile.targetExams ?? (profile as unknown as { exams?: string[] }).exams ?? [],
    preparationStage: profile.preparationStage,
    weakTopics: profile.weakTopics ?? [],
    savedDoubts: (profile.savedDoubts ?? []).map((doubt) => ({
      ...doubt,
      ts:
        doubt.ts ??
        (typeof (doubt as unknown as { createdAt?: string }).createdAt === "string"
          ? Date.parse((doubt as unknown as { createdAt?: string }).createdAt!)
          : now())
    })),
    createdAt: profile.createdAt ?? now(),
    updatedAt: profile.updatedAt ?? now()
  };
};

class FileProfileStore implements ProfileStore {
  async getOrCreateProfile(userId: string): Promise<UserProfile> {
    const data = await readData();
    const existing = data.users[userId];
    if (existing) {
      const normalized = normalizeProfile(existing);
      data.users[userId] = normalized;
      await writeData(data);
      return normalized;
    }

    const profile: UserProfile = {
      id: userId,
      targetExams: [],
      weakTopics: [],
      savedDoubts: [],
      createdAt: now(),
      updatedAt: now()
    };
    data.users[userId] = profile;
    await writeData(data);
    return profile;
  }

  async updateProfile(userId: string, partial: Partial<UserProfile>): Promise<UserProfile> {
    const data = await readData();
    const current = data.users[userId] ?? (await this.getOrCreateProfile(userId));
    const updated: UserProfile = {
      ...current,
      ...partial,
      id: current.id,
      savedDoubts: partial.savedDoubts ?? current.savedDoubts,
      updatedAt: now(),
      createdAt: current.createdAt
    };
    data.users[userId] = updated;
    await writeData(data);
    return updated;
  }

  async addDoubt(userId: string, doubt: SavedDoubt): Promise<SavedDoubt> {
    const data = await readData();
    const profile = data.users[userId] ?? (await this.getOrCreateProfile(userId));
    const entry: SavedDoubt = {
      ...doubt,
      id: doubt.id || randomUUID(),
      ts: doubt.ts ?? now()
    };
    profile.savedDoubts = [entry, ...(profile.savedDoubts ?? [])];
    profile.updatedAt = now();
    data.users[userId] = profile;
    await writeData(data);
    return entry;
  }

  async listRecentDoubts(userId: string, examId?: string, limit = 5): Promise<SavedDoubt[]> {
    const data = await readData();
    const profile = data.users[userId];
    if (!profile || !profile.savedDoubts) {
      return [];
    }

    const filtered = examId
      ? profile.savedDoubts.filter((item) => item.examId === examId)
      : profile.savedDoubts;

    return filtered.slice(0, limit);
  }

  async markHelpful(userId: string, doubtId: string, helpful: boolean): Promise<SavedDoubt | null> {
    const data = await readData();
    const profile = data.users[userId];
    if (!profile) {
      return null;
    }
    const idx = profile.savedDoubts.findIndex((item) => item.id === doubtId);
    if (idx === -1) {
      return null;
    }

    const updated = { ...profile.savedDoubts[idx], helpful };
    profile.savedDoubts[idx] = updated;
    profile.updatedAt = now();
    data.users[userId] = profile;
    await writeData(data);
    return updated;
  }
}

export const fileProfileStore = new FileProfileStore();
export default fileProfileStore;
