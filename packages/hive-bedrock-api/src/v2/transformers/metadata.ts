import type {
  RawCapabilities,
  RawDiscovery,
  RawGameDto,
  RawLevel,
  RawLevelReward,
  RawMapDto,
  RawNetworkStatisticsDto,
  RawPrestige,
  RawProgressionDto,
  RawRewardGlobalCosmetic,
  RawRewardType,
  RawStatSchemaEntry,
} from "../types/api/metadata.js";
import type {
  Capabilities,
  Discovery,
  GameDto,
  Level,
  LevelReward,
  MapDto,
  NetworkStatisticsDto,
  Prestige,
  ProgressionDto,
  RewardGlobalCosmetic,
  RewardType,
  StatSchemaEntry,
} from "../types/metadata.js";

export function transformDiscovery(raw: RawDiscovery): Discovery {
  return {
    version: raw.version,
    links: raw.links,
  };
}

// Game Maps
export function transformMapDto(raw: RawMapDto): MapDto {
  return {
    id: raw.id,
    game_id: raw.game_id,
    name: raw.name,
    variant: raw.variant ?? undefined,
    seasonal_theme: raw.seasonal_theme ?? undefined,
    image_url: raw.image_url ?? undefined,
  };
}

// Game Metadata
export function transformGameDto(raw: RawGameDto): GameDto {
  return {
    id: raw.id,
    name: raw.name,
    short_name: raw.short_name,
    capabilities: transformCapabilities(raw.capabilities),
    stat_schema: (raw.stat_schema ?? []).map(transformStatSchemaEntry),
    links: raw.links ?? undefined,
  };
}
export function transformCapabilities(raw: RawCapabilities): Capabilities {
  return {
    statistics: raw.statistics,
    maps: raw.maps,
    progression: raw.progression,
    all_time_leaderboards: raw.all_time_leaderboards,
    monthly_leaderboards: raw.monthly_leaderboards,
    season_leaderboards: raw.season_leaderboards,
  };
}
export function transformStatSchemaEntry(raw: RawStatSchemaEntry): StatSchemaEntry {
  return {
    key: raw.key,
    type: raw.type,
  };
}

// Game Progression
export function transformProgressionDto(raw: RawProgressionDto): ProgressionDto {
  return {
    game_id: raw.game_id,
    max_level: raw.max_level,
    prestige: transformPrestige(raw.prestige),
    levels: (raw.levels ?? []).map(transformLevel),
    reward_types: Object.fromEntries(
      Object.entries(raw.reward_types ?? {}).map(([key, value]) => [
        key,
        transformRewardType(value),
      ]),
    ),
  };
}

export function transformPrestige(raw: RawPrestige): Prestige {
  return {
    enabled: raw.enabled,
    max_level: raw.max_level,
  };
}

export function transformLevel(raw: RawLevel): Level {
  return {
    level: raw.level,
    cumulative_xp: raw.cumulative_xp,
    rewards: (raw.rewards ?? []).map(transformLevelReward),
  };
}
export function transformLevelReward(raw: RawLevelReward): LevelReward {
  const base = {
    type: raw.type,
    name: raw.name,
    icon: raw.icon ?? null,
  };
  if (!raw.global)
    return {
      ...base,
      global: false,
    };

  return {
    ...base,
    global: true,
    globalCosmetic: transformRewardGlobalCosmetic(raw.globalCosmetic),
  };
}
export function transformRewardGlobalCosmetic(raw: RawRewardGlobalCosmetic): RewardGlobalCosmetic {
  return {
    type: raw.type,
    display: raw.display ?? undefined,
    url: raw.url ?? undefined,
    name: raw.name ?? undefined,
  };
}

export function transformRewardType(raw: RawRewardType): RewardType {
  return {
    name: raw.name,
    icon: raw.icon ?? null,
    default: raw.default ?? null,
  };
}

// Global Statistics
export function transformNetworkStatisticsDto(raw: RawNetworkStatisticsDto): NetworkStatisticsDto {
  return {
    players: {
      estimated_unique_total: raw.players.estimated_unique_total,
      estimated_unique_by_game: raw.players.estimated_unique_by_game.map((gameCount) => ({
        game_id: gameCount.game_id,
        estimated_unique: gameCount.estimated_unique,
      })),
    },
  };
}
