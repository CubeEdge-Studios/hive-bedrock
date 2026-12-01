import type { Game } from "hive-bedrock-data";
import type { StatisticsByGame } from "@/types/statistics.js";
import type { APIPagination, APIPlayerRef } from "./common.js";

export type APIGameStats<G extends Game> = StatisticsByGame<"matches_played">[G];

/** Player Statistics */
export type APIPlayerStatisticsDto<G extends Game = Game> = {
  player_id: string;
  game_id: G;
  first_played_at: string | null;
  statistics: APIGameStats<G>;
};
export type APIListResponsePlayerStatisticsDto = {
  data: APIPlayerStatisticsDto<Game>[];
  pagination: APIPagination;
};

/** Leaderboards */
export type APILeaderboardDto = {
  id: string;
  game_id: string;
  kind: string; // 'all_time' | 'monthly' | 'season' | 'event'
  period?: string;
  season_id?: number;
  event_id?: string; // 'rewards-2023'
  status: string; // 'active' | 'closed'
  ordered_by: string;
  entry_count?: number; // no example found
  entry_count_is_estimate?: boolean; // no example found
  links?: Record<string, string>;
};
export type APIListResponseLeaderboardDto = {
  data: APILeaderboardDto[];
  pagination: APIPagination;
};

export type APILeaderboardEntryDto<G extends Game = Game> = {
  rank: number;
  player: APIPlayerRef;
  statistics: APIGameStats<G>;
};
export type APIListResponseLeaderboardEntryDto<G extends Game = Game> = {
  data: APILeaderboardEntryDto<G>[];
  pagination: APIPagination;
};
