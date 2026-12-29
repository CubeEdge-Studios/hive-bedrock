import type { Game } from "@/shared/enums.js";
import type { BaseGameStatisticsByGame } from "@/shared/types/api/statistics.js";
import type { RawPagination, RawPlayerRef } from "./common.js";

// Statistics
export type RawGameStatisticsByGame = {
  [G in Exclude<Game, Game.ParkourWorlds>]: BaseGameStatisticsByGame[G] & {
    matches_played: number;
  };
} & {
  [Game.ParkourWorlds]: BaseGameStatisticsByGame[Game.ParkourWorlds];
};

export type RawGameStatistics<G extends Game> = RawGameStatisticsByGame[G];

// Player Statistics
export type RawPlayerStatisticsDto<G extends Game = Game> = {
  player_id: string;
  game_id: G;
  first_played_at: string | null;
  statistics: RawGameStatistics<G>;
};
export type RawListResponsePlayerStatisticsDto = {
  data: RawPlayerStatisticsDto<Game>[];
  pagination: RawPagination;
};

// Leaderboards
export type RawLeaderboardDto = {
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
export type RawListResponseLeaderboardDto = {
  data: RawLeaderboardDto[];
  pagination: RawPagination;
};

export type RawLeaderboardEntryDto<G extends Game = Game> = {
  rank: number;
  player: RawPlayerRef;
  statistics: RawGameStatistics<G>;
};
export type RawListResponseLeaderboardEntryDto<G extends Game = Game> = {
  data: RawLeaderboardEntryDto<G>[];
  pagination: RawPagination;
};
