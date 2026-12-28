import type { Game } from "@/shared/enums.js";
import type { RawPagination } from "./common.js";
import type { RawGameStatistics } from "./statistics.js";

// Player Activity
export type RawActivityEventDto = RawActivityEventDtoDetails &
  (RawActivityRoundPlayed | RawActivityCosmeticUnlocked);
export type RawActivityEventDtoDetails = {
  id: string;
  occurred_at: string;
};
export type RawActivityRoundPlayed<G extends Game = Game> = {
  type: "round_played";
  game_id: G;
  details: {
    victory: boolean;
    changeset: Partial<RawGameStatistics<G>>;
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
