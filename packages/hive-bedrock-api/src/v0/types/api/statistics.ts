import type { Game } from "hive-bedrock-data";
import type { StatisticsByGame } from "@/types/statistics.js";
import type { APIEmptyArray } from "./common.js";
import type { APIStatisticsMain } from "./players.js";

export type APIGameStats<G extends Game> = StatisticsByGame<"played">[G];

/** Player Statistics */
export type APIAllGameStats = {
  [G in Game]: (APIGameStats<G> & { UUID: string; first_played: number }) | APIEmptyArray;
} & {
  main: APIStatisticsMain | APIEmptyArray;
};

/** Leaderboards */
export type APILeaderboardEntry<G extends Game> = {
  index: number;
  human_index: number;
  username: string;
} & APIGameStats<G>;

export type APILeaderboard<G extends Game> =
  | (APILeaderboardEntry<G> & { UUID: string })[]
  | { [key: string]: APILeaderboardEntry<G> & { UUID: string } };

export type APIMonthlyEntry<K extends Game | "all"> = K extends Game
  ? APILeaderboardEntry<K>
  : { [G in Game]: APILeaderboardEntry<G> };
