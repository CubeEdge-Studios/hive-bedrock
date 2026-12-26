import type { Game } from "@/shared/enums.js";
import type { RawEmptyArray } from "../types/api/common.js";
import type { RawGameStatistics, RawPlayerGameStatistics } from "../types/api/statistics.js";
import type { GameStatistics, PlayerGameStatistics } from "../types/statistics.js";
import { gameTransformers } from "./game-statistics.js";

export function transformStatistics<G extends Game>(
  game: G,
  raw: Partial<RawGameStatistics<G>> | Partial<RawPlayerGameStatistics<G>> | RawEmptyArray,
): GameStatistics<G> | null {
  if (Array.isArray(raw)) return null;
  return gameTransformers[game](raw as RawGameStatistics<G>);
}

function hasFirstPlayed(raw: object): raw is { first_played: number } {
  return "first_played" in raw;
}

export function transformPlayerGameStatistics<G extends Game>(
  game: G,
  raw: RawPlayerGameStatistics<G> | RawEmptyArray,
): PlayerGameStatistics<G> | null {
  if (Array.isArray(raw)) return null;

  const transformed = transformStatistics(game, raw);
  if (!transformed) return null;

  const base = { ...transformed, UUID: raw.UUID };
  const result = hasFirstPlayed(raw)
    ? { ...base, first_played: new Date(raw.first_played * 1000).toISOString() }
    : base;

  return result as unknown as PlayerGameStatistics<G>;
}
