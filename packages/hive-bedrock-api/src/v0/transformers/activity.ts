import type { Game } from "@/shared/enums.js";
import type { Activity, RoundPlayed } from "../types/activity.js";
import type { RawActivity, RawRoundPlayed } from "../types/api/activity.js";
import type { RawGameStatistics } from "../types/api/statistics.js";
import { gameTransformers } from "./game-statistics.js";

/** Player Activity */
export function transformActivity<G extends Game = Game>(raw: RawActivity<G>): Activity<G> {
  if (raw.type === "LOCKER")
    return {
      time: new Date(raw.time * 1000).toISOString(),
      type: raw.type,
      unlock_type: raw.unlock_type,
      unlock_id: raw.unlock_id,
    };

  return {
    time: new Date(raw.time * 1000).toISOString(),
    type: raw.type,
    game: raw.game,
    victory: raw.victory,
    changeset: transformActivityChangeset(raw.game, raw.changeset),
  };
}
export function transformActivityChangeset<G extends Game = Game>(
  game: G,
  raw: RawRoundPlayed<G>["changeset"],
): RoundPlayed<G>["changeset"] {
  const statistics = gameTransformers[game](
    raw as RawGameStatistics<G>,
  ) as RoundPlayed<G>["changeset"];
  return { ...statistics, level: raw?.level ?? null };
}
