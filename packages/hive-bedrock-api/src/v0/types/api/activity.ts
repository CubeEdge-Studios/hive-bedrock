import type { Game } from "hive-bedrock-data";
import type { APIGameStats } from "./statistics.js";

/** Player Activity */
export type APIRoundPlayed<G extends Game> = {
  time: number;
  type: "ROUND_PLAYED";
  game: G;
  victory: boolean;
  changeset: Partial<APIGameStats<G>> & { level?: number };
};
export type APILockerUnlock = {
  time: number;
  type: "LOCKER";
  unlock_type: string;
  unlock_id: string;
};

export type APIActivity<G extends Game = Game> = APIRoundPlayed<G> | APILockerUnlock;
