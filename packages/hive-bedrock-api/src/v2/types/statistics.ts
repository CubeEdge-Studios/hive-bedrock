import type { Game } from "@/shared/enums.js";
import type { RawGameStatistics, RawLeaderboardDto } from "./api/statistics.js";
import type { PlayerRef } from "./common.js";

// Statistics
export type GameStatisticsByGame = {
  [G in Game]: RawGameStatistics<G> & {
    game_id: G;
  };
};
export type GameStatistics<G extends Game> = GameStatisticsByGame[G];

// Player Statistics
export type PlayerStatisticsDto<G extends Game = Game> = {
  player_id: string;
  game_id: G;
  first_played_at: string | null;
  statistics: GameStatistics<G>;
};
export type AnyPlayerStatisticsDto = {
  [G in Game]: PlayerStatisticsDto<G>;
}[Game];

// Leaderboards
export type LeaderboardDto = RawLeaderboardDto;

export type LeaderboardEntryDto<G extends Game = Game> = {
  rank: number;
  player: PlayerRef;
  statistics: GameStatistics<G>;
};
