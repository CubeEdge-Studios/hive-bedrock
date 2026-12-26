import type { Game } from "@/shared/enums.js";
import type { StatisticsByGame } from "@/shared/types/api/statistics.js";
import type { RawEmptyArray } from "./common.js";
import type { RawStatisticsMain } from "./players.js";

export type RawGameStatistics<G extends Game> = StatisticsByGame<"played">[G];

/** Player Statistics */
export type RawPlayerGameStatistics<G extends Game> = (G extends Game.ParkourWorlds
  ? RawGameStatistics<G>
  : RawGameStatistics<G> & { first_played: number }) & { UUID: string };

export type RawAllPlayerStatistics = {
  [G in Game]: RawPlayerGameStatistics<G> | RawEmptyArray;
};
export type RawAllPlayerStatisticsWithPlayer = RawAllPlayerStatistics & {
  main: RawStatisticsMain | RawEmptyArray;
};

/** Leaderboards */
export type RawLeaderboardEntry<G extends Game> = {
  index: number;
  human_index: number;
  username: string;
  UUID: string;
} & RawGameStatistics<G>;

export type RawLeaderboard<G extends Game> =
  | RawLeaderboardEntry<G>[]
  | { [key: string]: RawLeaderboardEntry<G> };

export type RawMonthlyEntry<K extends Game | "all"> = K extends Game
  ? Omit<RawLeaderboardEntry<K>, "UUID">
  : { [G in Game]: Omit<RawLeaderboardEntry<G>, "UUID"> };
