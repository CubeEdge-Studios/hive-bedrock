import type { APIGameRef, APIPagination } from "./common.js";

/** Quests */
export type APIQuestDto = {
  id: string;
  kind: string;
  category: string;
  description: string;
  short_description: string;
  games: APIGameRef[];
  required: number;
  single_game: boolean;
  reward: APIReward;
  available_from: string;
  available_until: string;
  parent_id: string | null;
  parts: APIQuestDto[] | null;
};
export type APIListResponseQuestDto = {
  data: APIQuestDto[];
  pagination: APIPagination;
};

export type APIReward = {
  type: string;
  amount?: number;
  entitlement_id?: string;
  display?: string;
};

/** Player Quests */
export type APIPlayerQuestsDto = {
  active: APIActive[];
  daily_limit: APIDailyLimit;
  completed_count: number;
};

export type APIActive = {
  quest: APIQuestDto;
  accepted_at: string;
  progress: number;
  required: number;
  status: string;
  parts: APIPart[];
};
export type APIDailyLimit = {
  accepted: number;
  resets_at: string;
};

export type APIPart = {
  quest_id: string;
  progress: number;
  required: number;
  completed: boolean;
};

export type APICompletedQuestDto = {
  quest_id: string;
  quest: APIQuestDto;
};
export type APIListResponseCompletedQuestDto = {
  data: APICompletedQuestDto[];
  pagination: APIPagination;
};
