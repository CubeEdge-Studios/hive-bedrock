import type { Game } from "@/shared/enums.js";
import type { RawEmptyArray } from "./common.js";
import type { RawAvatar, RawCostume, RawHubTitle } from "./inventory.js";

/** Game Maps */
export type RawMapEntry = {
  name: string;
  season: string;
  variant: string;
  image: string;
};
export type RawMaps = RawMapEntry[];

/** Game Metadata */
export type RawLevelUnlock = {
  name: string;
  icon: string | null;
  type: string;
} & ({ global: true; globalCosmetic: RawLevelUnlockGlobalCosmetic } | { global: false });
export type RawLevelUnlockGlobalCosmetic =
  | ({ type: "hub_title" } & RawHubTitle)
  | ({ type: "costume" } & RawCostume)
  | ({ type: "avatar" } & RawAvatar);

export type RawLevelUnlockType = {
  name: string;
  icon: string;
  default: string | null;
};

export type RawGameMeta = {
  name: string;
  shortName: string;
  maxLevel: number;
  allowPrestiging: boolean;
  maxPrestige: number;
  experienceToLevel: {
    [key: string]: number;
  };
  levelUnlocks: { [level: string]: RawLevelUnlock[] } | RawEmptyArray;
  levelUnlockTypes: { [type: string]: RawLevelUnlockType } | RawEmptyArray;
};

/** Global Statistics */
export type RawGlobalStatistics = {
  unique_players: {
    global: number;
  } & Omit<{ [G in Game]: number }, Game.ParkourWorlds>;
};

/** Available Leaderboard Months */
export type RawAvailableMonths = {
  month: string;
  year: string;
  month_number: number;
  resource: string;
  entries?: number;
}[];
