import type { Game, MapSeason, MapVariant } from "@/shared/enums.js";
import type { RawPagination } from "./common.js";

export type RawDiscovery = {
  version: string;
  links: Record<string, string>;
};

// Game Maps
export type RawMapDto = {
  id: string;
  game_id: Game;
  name: string;
  variant?: MapVariant;
  seasonal_theme?: MapSeason;
  image_url?: string;
};
export type RawListResponseMapDto = {
  data: RawMapDto[];
  pagination: RawPagination;
};

// Game Metadata
export type RawGameDto = {
  id: string;
  name: string;
  short_name: string;
  capabilities: RawCapabilities;
  stat_schema: RawStatSchemaEntry[];
  links?: Record<string, string>;
};
export type RawListResponseGameDto = {
  data: RawGameDto[];
  pagination: RawPagination;
};

export type RawCapabilities = {
  statistics: boolean;
  maps: boolean;
  progression: boolean;
  all_time_leaderboards: boolean;
  monthly_leaderboards: boolean;
  season_leaderboards: boolean;
};
export type RawStatSchemaEntry = {
  key: string;
  type: string; // parkour returns type 'object' along with other broken statistics
};

// Game Progression
export type RawProgressionDto = {
  game_id: Game;
  max_level: number;
  prestige: RawPrestige;
  levels: RawLevel[];
  reward_types: { [rewardType: string]: RawRewardType };
};

export type RawLevel = {
  level: number;
  cumulative_xp: number;
  rewards: RawLevelReward[];
};
export type RawPrestige = {
  enabled: boolean;
  max_level: number;
};
export type RawRewardType = {
  name: string;
  icon: string | null;
  default: string | null;
};

export type RawLevelReward = {
  name: string;
  icon: string | null;
  type: string;
} & ({ global: true; globalCosmetic: RawRewardGlobalCosmetic } | { global: false });
export type RawRewardGlobalCosmetic = {
  type: string;
  display?: string;
  url?: string;
  name?: string;
};

// Global Statistics
export type RawEnvelopeNetworkStatisticsDto = {
  data: RawNetworkStatisticsDto;
  meta: RawMeta;
};

export type RawNetworkStatisticsDto = {
  players: RawPlayers;
};
export type RawMeta = {
  as_of: string;
  is_estimate: boolean;
};

export type RawPlayers = {
  estimated_unique_total: number;
  estimated_unique_by_game: RawGameCount[];
};
export type RawGameCount = {
  game_id: Game;
  estimated_unique: number;
};
