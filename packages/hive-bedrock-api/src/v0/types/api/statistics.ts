import type { Game } from "@/shared/enums.js";
import type { StatisticsByGame } from "@/shared/types/api/statistics.js";
import type { RawEmptyArray } from "./common.js";
import type { RawStatisticsMain } from "./players.js";

export type RawGameStats<G extends Game> = StatisticsByGame<"played">[G];

/** Player Statistics */
export type RawAllGameStats = {
  [G in Game]: (RawGameStats<G> & { UUID: string; first_played: number }) | RawEmptyArray;
} & {
  main: RawStatisticsMain | RawEmptyArray;
};

/** Leaderboards */
export type RawLeaderboardEntry<G extends Game> = {
  index: number;
  human_index: number;
  username: string;
} & RawGameStats<G>;

export type RawLeaderboard<G extends Game> =
  | (RawLeaderboardEntry<G> & { UUID: string })[]
  | { [key: string]: RawLeaderboardEntry<G> & { UUID: string } };

export type RawMonthlyEntry<K extends Game | "all"> = K extends Game
  ? RawLeaderboardEntry<K>
  : { [G in Game]: RawLeaderboardEntry<G> };
