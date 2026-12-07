import type { RawPlayerQuests, RawQuest } from "../types/api/quests.js";
import type { ActiveQuest, PlayerQuests, Quest } from "../types/quests.js";

export function transformQuest(raw: RawQuest): Quest {
  return {
    uuid: raw.uuid,
    multi: raw.multi,
    special: raw.special,
    description: raw.description,
    short_description: raw.short_description,
    games: Array.isArray(raw.games) ? raw.games : [],
    exact_game: raw.exact_game,
    required: raw.required,
    single_game: raw.single_game,
    reward_type: raw.reward_type,
    reward_amount: raw.reward_amount,
    reward_entitlement_id: raw.reward_entitlement_id,
    reward_display: raw.reward_display,
    start: new Date(raw.start * 1000).toISOString(),
    end: new Date(raw.end * 1000).toISOString(),
    parts: raw.parts ? raw.parts.map(transformQuest) : null,
  };
}

export function transformActiveQuest(raw: RawQuest): ActiveQuest {
  return {
    ...transformQuest(raw),
    accepted_at: raw.accepted_at ? new Date(raw.accepted_at * 1000).toISOString() : null,
    progress: raw.progress ?? 0,
    completed: raw.completed ?? false,
  };
}

export function transformPlayerQuests(raw: RawPlayerQuests): PlayerQuests {
  return {
    active: raw.active.map(transformActiveQuest),
    completed_count: raw.completed_count,
    accepted_today: raw.accepted_today,
    limit_resets_at: raw.limit_resets_at
      ? new Date(raw.limit_resets_at * 1000).toISOString()
      : null,
  };
}
