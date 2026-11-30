import type { Game } from "hive-bedrock-data";

/** Quests */
export type APIQuest = {
  uuid: string;
  multi: boolean;
  special: boolean;
  description: string;
  short_description: string;
  games: (Game | string)[];
  exact_game: boolean;
  required: number | null;
  single_game: boolean;
  reward_type: string | null;
  reward_amount: number;
  reward_entitlement_id: string | null;
  reward_display: string | null;
  start: number;
  end: number;
  parts: APIQuest[] | null;
  accepted_at?: number;
  progress?: number;
  completed?: boolean;
};

export type APIPlayerQuests = {
  active: APIQuest[];
  completed_count: number;
  accepted_today: number;
  limit_resets_at: number | null;
};
