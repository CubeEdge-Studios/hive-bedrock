import type { Game } from "@/shared/enums.js";
import type { RawEmptyArray } from "../types/api/common.js";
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
  raw: Partial<RawGameStatistics<G>> | Partial<RawPlayerGameStatistics<G>> | RawEmptyArray,
): GameStatistics<G> | null {
  if (Array.isArray(raw) || !raw) return null;
  return gameTransformers[game](raw as RawGameStatistics<G>);
}

function hasFirstPlayed(raw: object): raw is { first_played: number } {
  return "first_played" in raw;
}

export function transformPlayerGameStatistics<G extends Game>(
  game: G,
  raw: RawPlayerGameStatistics<G> | RawEmptyArray,
): PlayerGameStatistics<G> | null {
  if (Array.isArray(raw) || !raw) return null;

  const transformed = transformStatistics(game, raw);
  if (!transformed) return null;

  const base = { ...transformed, UUID: raw.UUID };
  const result = hasFirstPlayed(raw)
    ? { ...base, first_played: new Date(raw.first_played * 1000).toISOString() }
    : base;

  return result as unknown as PlayerGameStatistics<G>;
}

// Leaderboards
export function transformBaseLeaderboardEntry<G extends Game>(
  game: G,
  raw: RawBaseLeaderboardEntry<G>,
): BaseLeaderboardEntry<G> | null {
  const transformed = transformStatistics(game, raw);
  if (!transformed) return null;

  return {
    ...transformed,
    index: raw.index,
    human_index: raw.human_index,
    username: raw.username,
  } as unknown as BaseLeaderboardEntry<G>;
}

export function transformLeaderboardEntry<G extends Game>(
  game: G,
  raw: RawLeaderboardEntry<G>,
): LeaderboardEntry<G> | null {
  const transformed = transformBaseLeaderboardEntry(game, raw);
  if (!transformed) return null;

  return {
    ...transformed,
    UUID: raw.UUID,
  } as unknown as LeaderboardEntry<G>;
}

export function transformLeaderboard<G extends Game>(
  game: G,
  raw: RawLeaderboard<G>,
): Leaderboard<G> {
  const entries = Object.values(raw);
  return entries.map((entry) => transformLeaderboardEntry(game, entry)).filter((v) => v !== null);
}
