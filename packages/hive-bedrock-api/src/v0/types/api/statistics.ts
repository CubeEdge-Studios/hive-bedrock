import type { Game } from "hive-bedrock-data";
import type { StatisticsByGame } from "@/types/statistics.js";
import type { APIEmptyArray } from "./errors.js";
import type { APIStatisticsMain } from "./players.js";

export type APIGameStats<G extends Game> = StatisticsByGame<"played">[G];

export type APIAllGameStats = {
  [G in Game]: (APIGameStats<G> & { UUID: string; first_played: number }) | APIEmptyArray;
} & {
  main: APIStatisticsMain | APIEmptyArray;
};

export type APILeaderboard<G extends Game> =
  | APILeaderboardEntry<G>[]
  | { [key: string]: APILeaderboardEntry<G> };

export type APILeaderboardEntry<G extends Game> = {
  index: number;
  human_index: number;
  username: string;
  UUID: string;
} & APIGameStats<G>;

export type APIMonthlyEntry<K extends Game | "all"> = K extends Game
  ? APILeaderboardEntry<K>
  : { [G in Game]: APILeaderboardEntry<G> };
