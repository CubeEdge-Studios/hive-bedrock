import type { Game } from "@/shared/enums.js";
import type {
  RawCapabilities,
  RawDiscovery,
  RawGameDto,
  RawLevel,
  RawLevelReward,
  RawMapDto,
  RawMeta,
  RawPrestige,
  RawProgressionDto,
  RawRewardGlobalCosmetic,
  RawRewardType,
  RawStatSchemaEntry,
} from "./api/metadata.js";

export type Discovery = RawDiscovery;

// Game Maps
export type MapDto = RawMapDto;

// Game Metadata
export type GameDto = Omit<RawGameDto, "capabilities" | "stat_schema"> & {
  capabilities: Capabilities;
  stat_schema: StatSchemaEntry[];
};

export type Capabilities = RawCapabilities;
export type StatSchemaEntry = RawStatSchemaEntry;

// Game Progression
export type ProgressionDto = Omit<RawProgressionDto, "prestige" | "levels" | "reward_types"> & {
  prestige: Prestige;
  levels: Level[];
  reward_types: { [rewardType: string]: RewardType };
};

export type Level = Omit<RawLevel, "rewards"> & {
  rewards: LevelReward[];
};
export type Prestige = RawPrestige;
export type RewardType = RawRewardType;

export type LevelReward =
  | (Omit<Extract<RawLevelReward, { global: true }>, "globalCosmetic"> & {
      globalCosmetic: RewardGlobalCosmetic | null;
    })
  | Extract<RawLevelReward, { global: false }>;
export type RewardGlobalCosmetic = RawRewardGlobalCosmetic;

// Global Statistics
export type GlobalStatistics = {
  data: NetworkStatisticsDto;
  meta: Meta;
};

export type NetworkStatisticsDto = {
  players: Players;
};
export type Players = {
  estimated_unique_total: number;
  estimated_unique_by_game: GameCount[];
};
export type GameCount = {
  game_id: Game;
  estimated_unique: number;
};

export type Meta = RawMeta;
