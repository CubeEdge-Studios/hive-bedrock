import type { APIEmptyArray } from "./common.js";

/** Game Maps */
export type APIMapEntry = {
  name: string;
  season: string;
  variant: string;
  image: string;
};
export type APIMaps = APIMapEntry[];

/** Game Metadata */
export type APILevelUnlock = {
  name: string;
  icon: string | null;
  type: string;
} & ({ global: true; globalCosmetic: APILevelUnlockGlobalCosmetic } | { global: false });
export type APILevelUnlockGlobalCosmetic = {
  type: string;
  display?: string;
  url?: string;
  name?: string;
};

export type APILevelUnlockType = {
  name: string;
  icon: string;
  default: string | null;
};

export type APIGameMeta = {
  name: string;
  shortName: string;
  maxLevel: number;
  allowPrestiging: boolean;
  maxPrestige: number;
  experienceToLevel: {
    [key: string]: number;
  };
  levelUnlocks: { [level: string]: APILevelUnlock[] } | APIEmptyArray;
  levelUnlockTypes: { [type: string]: APILevelUnlockType } | APIEmptyArray;
};

/** Global Statistics */
export type APIGlobalStatistics = {
  unique_players: {
    global: number;
    [game: string]: number;
  };
};

/** Available Leaderboard Months */
export type APIAvailableMonths = {
  month: string;
  year: string;
  month_number: number;
  resource: string;
  entries?: number;
}[];
