import type { RawPlayerQuests, RawQuest } from "./api/quests.js";

/** Quests */
export type Quest = Omit<
  RawQuest,
  "progress" | "completed" | "start" | "end" | "parts" | "accepted_at"
> & {
  start: string;
  end: string;
  parts: Quest[] | null;
};
export type ActiveQuest = Quest & {
  accepted_at: string | null;
  progress: number;
  completed: boolean;
};

export type PlayerQuests = Omit<RawPlayerQuests, "active" | "limit_resets_at"> & {
  active: Quest[];
  limit_resets_at: string | null;
};
