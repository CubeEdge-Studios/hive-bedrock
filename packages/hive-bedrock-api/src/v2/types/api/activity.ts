import type { Game } from "hive-bedrock-data";
import type { APIPagination } from "./common.js";
import type { APIGameStats } from "./statistics.js";

/** Player Activity */
export type APIActivityEventDto = ActivityEventDtoDetails &
  (APIActivityRoundPlayed | APIActivityCosmeticUnlocked);
export type ActivityEventDtoDetails = {
  id: string;
  occurred_at: string;
};
export type APIActivityRoundPlayed<G extends Game = Game> = {
  type: "round_played";
  game_id: G;
  details: {
    victory: boolean;
    changeset: Partial<APIGameStats<G>>;
  };
};
export type APIActivityCosmeticUnlocked = {
  type: "cosmetic_unlocked";
  details: {
    unlock_type: string;
    unlock_id?: string;
  };
};
export type APIActivityMeta = {
  player_online: boolean;
  activity_disabled?: boolean;
};
export type APIActivityResponse = {
  data: APIActivityEventDto[];
  pagination: APIPagination;
  meta: APIActivityMeta;
};
