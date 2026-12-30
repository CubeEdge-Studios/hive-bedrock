import type { RawPlayerSearchResult, RawStatisticsMain } from "../types/api/players.js";
import type { Player, PlayerSearchResult } from "../types/players.js";
import {
  transformAvatar,
  transformBackbling,
  transformCostume,
  transformHat,
  transformMount,
  transformPet,
} from "./inventory.js";

// Player Search
export function transformPlayerSearchResult(raw: RawPlayerSearchResult): PlayerSearchResult {
  return {
    uuid: raw.UUID,
    username: raw.username,
    username_cc: raw.username_cc,
  };
}

// Player Information
export function transformPlayer(raw: RawStatisticsMain): Player {
  return {
    uuid: raw.UUID,
    xuid: raw.xuid.toString(),
    mcid: raw.mcid,

    username: raw.username,
    username_cc: raw.username_cc,

    rank: raw.rank,
    first_played: new Date(raw.first_played * 1000).toISOString(),

    daily_login_streak: raw.daily_login_streak,
    longest_daily_login_streak: raw.longest_daily_login_streak,

    hub_title_count: raw.hub_title_count,
    hub_title_unlocked: raw.hub_title_unlocked ?? [],
    equipped_hub_title: raw.equipped_hub_title ?? null,

    avatar_count: raw.avatar_count,
    avatar_unlocked: (raw.avatar_unlocked ?? []).map(transformAvatar),
    equipped_avatar: raw.equipped_avatar ? transformAvatar(raw.equipped_avatar) : null,

    costume_count: raw.costume_count,
    costume_unlocked: (raw.costume_unlocked ?? []).map(transformCostume),
    equipped_costume: raw.equipped_costume ? transformCostume(raw.equipped_costume) : null,

    hat_count: raw.hat_count,
    hat_unlocked: (raw.hat_unlocked ?? []).map(transformHat),
    equipped_hat: raw.equipped_hat ? transformHat(raw.equipped_hat) : null,

    backbling_count: raw.backbling_count,
    backbling_unlocked: (raw["cosmetics.backbling"] ?? []).map(transformBackbling),
    equipped_backbling: raw.equipped_backbling ? transformBackbling(raw.equipped_backbling) : null,

    pet_count: (raw.pets ?? []).length,
    pet_unlocked: (raw.pets ?? []).map(transformPet),
    equipped_pet: raw.equipped_pet ? transformPet(raw.equipped_pet) : null,

    mount_count: (raw.mounts ?? []).length,
    mounts_unlocked: (raw.mounts ?? []).map(transformMount),

    friend_count: raw.friend_count,
    quest_count: raw.quest_count,

    paid_ranks: raw.paid_ranks ?? [],
    player_number: raw.player_number,

    variable_entitlements: raw.variable_entitlements ?? null,
  };
}
