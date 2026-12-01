import type { Game } from "hive-bedrock-data";
import type { RawPagination } from "./common.js";
import type { RawGameStats } from "./statistics.js";

/** Player Activity */
export type RawActivityEventDto = ActivityEventDtoDetails &
  (RawActivityRoundPlayed | RawActivityCosmeticUnlocked);
export type ActivityEventDtoDetails = {
  id: string;
  occurred_at: string;
};
export type RawActivityRoundPlayed<G extends Game = Game> = {
  type: "round_played";
  game_id: G;
  details: {
    victory: boolean;
    changeset: Partial<RawGameStats<G>>;
  };
};
export type RawActivityCosmeticUnlocked = {
  type: "cosmetic_unlocked";
  details: {
    unlock_type: string;
    unlock_id?: string;
  };
};
export type RawActivityMeta = {
  player_online: boolean;
  activity_disabled?: boolean;
};
export type RawActivityResponse = {
  data: RawActivityEventDto[];
  pagination: RawPagination;
  meta: RawActivityMeta;
};
