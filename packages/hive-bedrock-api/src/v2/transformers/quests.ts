import type {
  RawActive,
  RawCompletedQuestDto,
  RawPlayerQuestsDto,
  RawQuestDto,
} from "../types/api/quests.js";
import type { Active, CompletedQuestDto, PlayerQuestsDto, QuestDto } from "../types/quests.js";
import { transformGameRef } from "./common.js";

// Quests
export function transformQuestDto(raw: RawQuestDto): QuestDto {
  return {
    id: raw.id,
    kind: raw.kind,
    category: raw.category,
    description: raw.description,
    short_description: raw.short_description,
    games: (raw.games ?? []).map(transformGameRef),
    required: raw.required,
    single_game: raw.single_game,
    reward: {
      type: raw.reward.type,
      amount: raw.reward.amount,
      entitlement_id: raw.reward.entitlement_id,
      display: raw.reward.display,
    },
    available_from: raw.available_from,
    available_until: raw.available_until,
    parent_id: raw.parent_id ?? null,
    parts: raw.parts ? raw.parts.map(transformQuestDto) : null,
  };
}

// Player Quests
export function transformPlayerQuestDto(raw: RawPlayerQuestsDto): PlayerQuestsDto {
  return {
    active: (raw.active ?? []).map(transformActive),
    daily_limit: {
      accepted: raw.daily_limit.accepted,
      resets_at: raw.daily_limit.resets_at,
    },
    completed_count: raw.completed_count,
  };
}

export function transformActive(raw: RawActive): Active {
  return {
    quest: transformQuestDto(raw.quest),
    accepted_at: raw.accepted_at,
    progress: raw.progress,
    required: raw.required,
    status: raw.status,
    parts: (raw.parts ?? []).map((part) => ({
      quest_id: part.quest_id,
      progress: part.progress,
      required: part.required,
      completed: part.completed,
    })),
  };
}

export function transformCompletedQuestDto(raw: RawCompletedQuestDto): CompletedQuestDto {
  return {
    quest_id: raw.quest_id,
    quest: transformQuestDto(raw.quest),
  };
}
