import type { RawGameRef, RawPagination } from "./common.js";

/** Quests */
export type RawQuestDto = {
  id: string;
  kind: string;
  category: string;
  description: string;
  short_description: string;
  games: RawGameRef[];
  required: number;
  single_game: boolean;
  reward: RawReward;
  available_from: string;
  available_until: string;
  parent_id: string | null;
  parts: RawQuestDto[] | null;
};
export type RawListResponseQuestDto = {
  data: RawQuestDto[];
  pagination: RawPagination;
};

export type RawReward = {
  type: string;
  amount?: number;
  entitlement_id?: string;
  display?: string;
};

/** Player Quests */
export type RawPlayerQuestsDto = {
  active: RawActive[];
  daily_limit: RawDailyLimit;
  completed_count: number;
};

export type RawActive = {
  quest: RawQuestDto;
  accepted_at: string;
  progress: number;
  required: number;
  status: string;
  parts: RawPart[];
};
export type RawDailyLimit = {
  accepted: number;
  resets_at: string;
};

export type RawPart = {
  quest_id: string;
  progress: number;
  required: number;
  completed: boolean;
};

export type RawCompletedQuestDto = {
  quest_id: string;
  quest: RawQuestDto;
};
export type RawListResponseCompletedQuestDto = {
  data: RawCompletedQuestDto[];
  pagination: RawPagination;
};
