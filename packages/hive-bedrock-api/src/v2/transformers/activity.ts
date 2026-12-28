import type { Game } from "@/shared/enums.js";
import type {
  ActivityCosmeticUnlocked,
  ActivityEventDto,
  ActivityRoundPlayed,
} from "../types/activity.js";
import type {
  RawActivityCosmeticUnlocked,
  RawActivityEventDto,
  RawActivityRoundPlayed,
} from "../types/api/activity.js";
import { transformStatistics } from "./statistics.js";

// Player Activity
export function transformActivityEventDto(raw: RawActivityEventDto): ActivityEventDto {
  const base = {
    id: raw.id,
    occurred_at: raw.occurred_at,
  };

  if (raw.type === "round_played") {
    return {
      ...base,
      ...transformActivityRoundPlayed(raw),
    };
  }

  if (raw.type === "cosmetic_unlocked") {
    return {
      ...base,
      ...transformActivityCosmeticUnlocked(raw),
    };
  }

  throw new Error(`Unknown activity event type: ${(raw as { type: string }).type}`);
}

export function transformActivityRoundPlayed<G extends Game = Game>(
  raw: RawActivityRoundPlayed<G>,
): ActivityRoundPlayed<G> {
  const transformed = transformStatistics(raw.game_id, raw.details.changeset);

  return {
    type: "round_played",
    game_id: raw.game_id,
    details: {
      victory: raw.details.victory,
      changeset: transformed || {},
    },
  };
}

export function transformActivityCosmeticUnlocked(
  raw: RawActivityCosmeticUnlocked,
): ActivityCosmeticUnlocked {
  return {
    type: "cosmetic_unlocked",
    details: {
      unlock_type: raw.details.unlock_type,
      unlock_id: raw.details.unlock_id ?? undefined,
    },
  };
}
