import type { Game } from "@/shared/enums.js";
import type {
  RawActivityCosmeticUnlocked,
  RawActivityEventDtoDetails,
  RawActivityMeta,
  RawActivityRoundPlayed,
} from "./api/activity.js";
import type { GameStatistics } from "./statistics.js";

// Player Activity
export type ActivityEventDto = ActivityEventDtoDetails &
  (ActivityRoundPlayed | AcitivytCosmeticUnlocked);

export type ActivityEventDtoDetails = RawActivityEventDtoDetails;

export type ActivityRoundPlayed<G extends Game = Game> = Omit<
  RawActivityRoundPlayed<G>,
  "details"
> & {
  details: Omit<RawActivityRoundPlayed<G>["details"], "changeset"> & {
    changeset: Partial<GameStatistics<G>>;
  };
};

export type AcitivytCosmeticUnlocked = RawActivityCosmeticUnlocked;

export type ActivityMeta = RawActivityMeta;
