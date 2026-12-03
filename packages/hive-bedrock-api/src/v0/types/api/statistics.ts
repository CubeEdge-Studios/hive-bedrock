import type { Game } from "@/shared/enums.js";
import type { StatisticsByGame } from "@/shared/types/api/statistics.js";
import type { RawEmptyArray } from "./common.js";
import type { RawStatisticsMain } from "./players.js";

export type RawGameStatistics<G extends Game> = StatisticsByGame<"played">[G];
export type RawPlayerGameStatistics<G extends Game> = (G extends Game.ParkourWorlds
  ? RawGameStatistics<G>
  : RawGameStatistics<G> & { first_played: number }) & { UUID: string };

/** Player Statistics */
export type RawAllGameStats = {
  [G in Game]: RawPlayerGameStatistics<G> | RawEmptyArray;
} & {
  main: RawStatisticsMain | RawEmptyArray;
};

/** Leaderboards */
export type RawLeaderboardEntry<G extends Game> = {
  index: number;
  human_index: number;
  username: string;
} & RawGameStatistics<G>;

export type RawLeaderboard<G extends Game> =
  | (RawLeaderboardEntry<G> & { UUID: string })[]
  | { [key: string]: RawLeaderboardEntry<G> & { UUID: string } };

export type RawMonthlyEntry<K extends Game | "all"> = K extends Game
  ? RawLeaderboardEntry<K>
  : { [G in Game]: RawLeaderboardEntry<G> };
