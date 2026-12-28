import type { RawPlayerProfileDto, RawPlayerSummaryDto } from "../types/api/players.js";
import type { PlayerProfileDto, PlayerSummaryDto } from "../types/players.js";

// Player Search
export function transformPlayerSearchSummaryDto(raw: RawPlayerSummaryDto): PlayerSummaryDto {
  return {
    id: raw.id,
    username: raw.username,
    username_normalized: raw.username_normalized,
    links: raw.links,
  };
}

// Player Information
export function transformPlayerProfileDto(raw: RawPlayerProfileDto): PlayerProfileDto {
  return {
    id: raw.id,
    username: raw.username,
    username_normalized: raw.username_normalized,
    external_identities: {
      xuid: raw.external_identities.xuid,
      playfab_id: raw.external_identities.playfab_id,
    },
    rank: raw.rank,
    paid_ranks: raw.paid_ranks,
    first_joined_at: raw.first_joined_at,
    player_number: raw.player_number,
    login_streak: {
      current: raw.login_streak.current,
      longest: raw.login_streak.longest,
    },
    friend_count: raw.friend_count,
    quest_count: raw.quest_count,
    links: raw.links,
  };
}
