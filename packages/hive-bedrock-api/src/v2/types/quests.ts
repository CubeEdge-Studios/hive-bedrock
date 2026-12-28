import type {
  RawActive,
  RawCompletedQuestDto,
  RawDailyLimit,
  RawPart,
  RawPlayerQuestsDto,
  RawQuestDto,
  RawReward,
} from "./api/quests.js";
import type { GameRef } from "./common.js";

// Quests
export type QuestDto = Omit<RawQuestDto, "games" | "reward" | "parts"> & {
  games: GameRef[];
  reward: Reward;
  parts: QuestDto[] | null;
};

export type Reward = RawReward;

// Player Quests
export type PlayerQuestsDto = Omit<RawPlayerQuestsDto, "active" | "daily_limit"> & {
  active: Active[];
  daily_limit: DailyLimit;
};

export type Active = Omit<RawActive, "quest" | "parts"> & {
  quest: QuestDto;
  parts: Part[];
};

export type DailyLimit = RawDailyLimit;
export type Part = RawPart;

export type CompletedQuestDto = Omit<RawCompletedQuestDto, "quest"> & {
  quest: QuestDto;
};
