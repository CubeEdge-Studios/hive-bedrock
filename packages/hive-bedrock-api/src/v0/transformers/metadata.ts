import type { Game } from "@/shared/enums.js";
import type {
  RawAvailableMonth,
  RawGameMeta,
  RawGlobalStatistics,
  RawLevelUnlock,
  RawLevelUnlockType,
  RawMapEntry,
} from "../types/api/metadata.js";
import type {
  AvailableMonth,
  GameMeta,
  GlobalStatistics,
  LevelUnlock,
  LevelUnlockGlobalCosmetic,
  LevelUnlockType,
  MapEntry,
} from "../types/metadata.js";
import { transformAvatar, transformCostume, transformHubTitle } from "./inventory.js";

/** Game Maps */
export function transformGameMap(raw: RawMapEntry): MapEntry {
  return {
    name: raw.name,
    season: raw.season,
    variant: raw.variant,
    image: raw.image,
  };
}

/** Game Metadata */
export function transformGameMetadata(raw: RawGameMeta): GameMeta {
  return {
    name: raw.name,
    shortName: raw.shortName,
    maxLevel: raw.maxLevel,
    allowPrestiging: raw.allowPrestiging,
    maxPrestige: raw.maxPrestige,
    experienceToLevel: Object.fromEntries(
      Object.entries(raw.experienceToLevel ?? {}).map(([level, exp]) => [level, Number(exp)]),
    ),
    levelUnlocks: Object.fromEntries(
      Object.entries(raw.levelUnlocks ?? {}).map(([level, unlocks]) => [
        level,
        unlocks.map(transformLevelUnlock),
      ]),
    ),
    levelUnlockTypes: Object.fromEntries(
      Object.entries(raw.levelUnlockTypes ?? {}).map(([type, unlockType]) => [
        type,
        transformLevelUnlockType(unlockType),
      ]),
    ),
  };
}

export function transformLevelUnlock(raw: RawLevelUnlock): LevelUnlock {
  const base = {
    type: raw.type,
    name: raw.name,
    icon: raw.icon,
  };
  if (!raw.global)
    return {
      ...base,
      global: false,
    };

  const type = raw.globalCosmetic.type;
  const cosmetic =
    type === "hub_title"
      ? transformHubTitle(raw.globalCosmetic)
      : type === "avatar"
        ? transformAvatar(raw.globalCosmetic)
        : type === "costume"
          ? transformCostume(raw.globalCosmetic)
          : null;

  return {
    ...base,
    global: true,
    globalCosmetic: cosmetic
      ? ({
          type,
          ...cosmetic,
        } as LevelUnlockGlobalCosmetic)
      : null,
  };
}

export function transformLevelUnlockType(raw: RawLevelUnlockType): LevelUnlockType {
  return {
    name: raw.name,
    icon: raw.icon,
    default: raw.default,
  };
}

/** Global Statistics */
export function transformGlobalStatistics(raw: RawGlobalStatistics): GlobalStatistics {
  return {
    unique_players: {
      global: raw.unique_players.global,
      ...(Object.fromEntries(
        Object.entries(raw.unique_players).filter(([key]) => key !== "global"),
      ) as Omit<{ [G in Game]: number }, Game.ParkourWorlds>),
    },
  };
}

/** Available Leaderboard Months */
export function transformAvailableMonth(raw: RawAvailableMonth): AvailableMonth {
  return {
    month: raw.month,
    year: raw.year,
    month_number: raw.month_number,
    resource: raw.resource,
    entries: raw.entries ?? 0,
  };
}
