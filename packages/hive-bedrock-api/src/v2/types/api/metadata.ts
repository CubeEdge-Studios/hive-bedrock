import type { APIPagination } from "./common.js";

export type APIDiscovery = {
  version: string;
  links: Record<string, string>;
};

/** Game Maps */
export type APIMapDto = {
  id: string;
  game_id: string;
  name: string;
  variant?: string;
  seasonal_theme?: string;
  image_url?: string;
};
export type APIListResponseMapDto = {
  data: APIMapDto[];
  pagination: APIPagination;
};

/** Game Metadata */
export type APIGameDto = {
  id: string;
  name: string;
  short_name: string;
  capabilities: APICapabilities;
  stat_schema: APIStatSchemaEntry[];
  links?: Record<string, string>;
};
export type APIListResponseGameDto = {
  data: APIGameDto[];
  pagination: APIPagination;
};

export type APICapabilities = {
  statistics: boolean;
  maps: boolean;
  progression: boolean;
  all_time_leaderboards: boolean;
  monthly_leaderboards: boolean;
  season_leaderboards: boolean;
};
export type APIStatSchemaEntry = {
  key: string;
  type: string; // parkour returns type 'object' along with other broken statistics
};

/** Game Progression */
export type APIProgressionDto = {
  game_id: string;
  max_level: number;
  prestige: APIPrestige;
  levels: APILevel[];
  reward_types: { [rewardType: string]: APIRewardType };
};

export type APILevel = {
  level: number;
  cumulative_xp: number;
  rewards: APILevelReward[];
};
export type APIPrestige = {
  enabled: boolean;
  max_level: number;
};
export type APIRewardType = {
  name: string;
  icon: string | null;
  default: string | null;
};

export type APILevelReward = {
  name: string;
  icon: string | null;
  type: string;
} & ({ global: true; globalCosmetic: APIRewardGlobalCosmetic } | { global: false });
export type APIRewardGlobalCosmetic = {
  type: string;
  display?: string;
  url?: string;
  name?: string;
};

/** Global Statistics */
export type APIEnvelopeNetworkStatisticsDto = {
  data: APINetworkStatisticsDto;
  meta: APIMeta;
};

export type APINetworkStatisticsDto = {
  players: APIPlayers;
};
export type APIMeta = {
  as_of: string;
  is_estimate: boolean;
};

export type APIPlayers = {
  estimated_unique_total: number;
  estimated_unique_by_game: APIGameCount[];
};
export type APIGameCount = {
  game_id: string;
  estimated_unique: number;
};
