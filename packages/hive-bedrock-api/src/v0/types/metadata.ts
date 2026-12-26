import type {
  RawGameMeta,
  RawGlobalStatistics,
  RawLevelUnlock,
  RawLevelUnlockType,
  RawMapEntry,
} from "./api/metadata.js";
import type { Avatar, Costume, HubTitle } from "./inventory.js";

/** Game Maps */
export type MapEntry = RawMapEntry;

/** Game Metadata */
export type LevelUnlock =
  | (Omit<Extract<RawLevelUnlock, { global: true }>, "globalCosmetic"> & {
      globalCosmetic: LevelUnlockGlobalCosmetic | null;
    })
  | Extract<RawLevelUnlock, { global: false }>;
export type LevelUnlockGlobalCosmetic =
  | ({ type: "avatar" } & Avatar)
  | ({ type: "hub_title" } & HubTitle)
  | ({ type: "costume" } & Costume);

export type LevelUnlockType = RawLevelUnlockType;

export type GameMeta = Omit<RawGameMeta, "levelUnlocks" | "levelUnlockTypes"> & {
  levelUnlocks: { [level: string]: LevelUnlock[] };
  levelUnlockTypes: { [type: string]: LevelUnlockType };
};

/** Global Statistics */
export type GlobalStatistics = RawGlobalStatistics;

/** Available Leaderboard Months */
export type AvailableMonth = {
  month: string;
  year: string;
  month_number: number;
  resource: string;
  entries: number;
};
