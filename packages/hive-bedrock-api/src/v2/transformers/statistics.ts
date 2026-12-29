import type { Game } from "@/shared/enums.js";
import type {
  RawGameStatistics,
  RawLeaderboardDto,
  RawLeaderboardEntryDto,
  RawPlayerStatisticsDto,
} from "../types/api/statistics.js";
import type {
  GameStatistics,
  LeaderboardDto,
  LeaderboardEntryDto,
  PlayerStatisticsDto,
} from "../types/statistics.js";
import { transformPlayerRef } from "./common.js";
import { gameTransformers } from "./game-statistics.js";

export function transformStatistics<G extends Game>(
  game: G,
  raw: Partial<RawGameStatistics<G>>,
): GameStatistics<G> {
  return gameTransformers[game](raw as RawGameStatistics<G>);
}

// Player Statistics
export function transformPlayerStatisticsDto<G extends Game>(
  raw: RawPlayerStatisticsDto<G>,
): PlayerStatisticsDto<G> {
  return {
    player_id: raw.player_id,
    game_id: raw.game_id,
    first_played_at: raw.first_played_at,
    statistics: transformStatistics(raw.game_id, raw.statistics),
  };
}

// Leaderboards
export function transformLeaderboardDto(raw: RawLeaderboardDto): LeaderboardDto {
  return {
    id: raw.id,
    game_id: raw.game_id,
    kind: raw.kind,
    period: raw.period ?? undefined,
    season_id: raw.season_id ?? undefined,
    event_id: raw.event_id ?? undefined,
    status: raw.status,
    ordered_by: raw.ordered_by,
    entry_count: raw.entry_count ?? undefined,
    entry_count_is_estimate: raw.entry_count_is_estimate ?? undefined,
    links: raw.links ?? undefined,
  };
}

export function transformLeaderboardEntryDto<G extends Game>(
  game_id: G,
  raw: RawLeaderboardEntryDto<G>,
): LeaderboardEntryDto<G> {
  return {
    rank: raw.rank,
    player: transformPlayerRef(raw.player),
    statistics: transformStatistics(game_id, raw.statistics),
  };
}
