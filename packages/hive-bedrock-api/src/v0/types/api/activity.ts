import type { Game } from "@/shared/enums.js";
import type { RawGameStatistics } from "./statistics.js";

/** Player Activity */
export type RawRoundPlayed<G extends Game = Game> = {
  time: number;
  type: "ROUND_PLAYED";
  game: G;
  victory: boolean;
  changeset: Partial<RawGameStatistics<G> & { level?: number }>;
};
export type RawLockerUnlock = {
  time: number;
  type: "LOCKER";
  unlock_type: string;
  unlock_id: string;
};

export type RawActivity<G extends Game = Game> = RawRoundPlayed<G> | RawLockerUnlock;
