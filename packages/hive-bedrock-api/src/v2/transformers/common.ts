import type { Game } from "@/shared/enums.js";
import type { RawGameRef, RawPlayerRef } from "../types/api/common.js";
import type { GameRef, PlayerRef } from "../types/common.js";

export function transformGameRef<G extends Game>(raw: RawGameRef<G>): GameRef<G> {
  return {
    game_id: raw.game_id,
    mode: raw.mode ?? null,
  };
}

export function transformPlayerRef(raw: RawPlayerRef): PlayerRef {
  return {
    id: raw.id,
    username: raw.username ?? null,
  };
}
