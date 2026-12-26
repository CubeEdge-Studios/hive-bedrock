import type { Game } from "@/shared/enums.js";
import type { RawLockerUnlock } from "./api/activity.js";
import type { GameStatistics } from "./statistics.js";

/** Player Activity */
export type RoundPlayed<G extends Game = Game> = {
  time: string;
  type: "ROUND_PLAYED";
  game: G;
  victory: boolean;
  changeset: GameStatistics<G> & { level: number | null };
};
export type LockerUnlock = Omit<RawLockerUnlock, "time"> & { time: string };
export type Activity<G extends Game = Game> = RoundPlayed<G> | LockerUnlock;
