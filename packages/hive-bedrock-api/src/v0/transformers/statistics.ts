import type { Game } from "@/shared/enums.js";
import type {
  RawBaseLeaderboardEntry,
  RawGameStatistics,
  RawLeaderboard,
  RawLeaderboardEntry,
  RawPlayerGameStatistics,
} from "../types/api/statistics.js";
import type {
  BaseLeaderboardEntry,
  GameStatistics,
  Leaderboard,
  LeaderboardEntry,
  PlayerGameStatistics,
} from "../types/statistics.js";
import { gameTransformers } from "./game-statistics.js";

// Player Statistics
export function transformStatistics<G extends Game>(
  game: G,
  raw: Partial<RawGameStatistics<G>>,
): GameStatistics<G> {
  return gameTransformers[game](raw as RawGameStatistics<G>);
}

export function transformPlayerGameStatistics<G extends Game>(
  game: G,
  raw: RawPlayerGameStatistics<G>,
): PlayerGameStatistics<G> {
  const base = { ...transformStatistics(game, raw), UUID: raw.UUID };

  if ("first_played" in raw)
    return {
      ...base,
      first_played: new Date(raw.first_played * 1000).toISOString(),
    } as unknown as PlayerGameStatistics<G>;

  return base as unknown as PlayerGameStatistics<G>;
}

// Leaderboards
export function transformBaseLeaderboardEntry<G extends Game>(
  game: G,
  raw: RawBaseLeaderboardEntry<G>,
): BaseLeaderboardEntry<G> {
  return {
    ...transformStatistics(game, raw),
    index: raw.index,
    human_index: raw.human_index,
    username: raw.username,
  };
}

export function transformLeaderboardEntry<G extends Game>(
  game: G,
  raw: RawLeaderboardEntry<G>,
): LeaderboardEntry<G> {
  return {
    ...transformBaseLeaderboardEntry(game, raw),
    UUID: raw.UUID,
  } as unknown as LeaderboardEntry<G>;
}

export function transformLeaderboard<G extends Game>(
  game: G,
  raw: RawLeaderboard<G>,
): Leaderboard<G> {
  const entries = Object.values(raw);
  return entries.map((entry) => transformLeaderboardEntry(game, entry));
}
