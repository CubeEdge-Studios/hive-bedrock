import type { PlayerRank } from "@/shared/enums.js";
import type { RawEmptyArray } from "./common.js";
import type {
  RawAvatar,
  RawBackbling,
  RawCostume,
  RawHat,
  RawHubTitle,
  RawMount,
  RawPet,
} from "./inventory.js";

/** Player Search */
export type RawPlayerSearchResult = {
  UUID: string;
  username: string;
  username_cc: string;
};

/** Player Information */
export type RawStatisticsMain = {
  UUID: string;
  xuid: number;
  mcid: string;
  username: string;
  username_cc: string;
  rank: PlayerRank;
  first_played: number;
  daily_login_streak: number;
  longest_daily_login_streak: number;

  hub_title_count: number;
  hub_title_unlocked?: RawHubTitle[];
  equipped_hub_title?: RawHubTitle;

  avatar_count: number;
  avatar_unlocked?: RawAvatar[];
  equipped_avatar?: RawAvatar;

  costume_count: number;
  costume_unlocked?: RawCostume[];
  equipped_costume?: RawCostume;

  hat_count: number;
  hat_unlocked?: RawHat[];
  equipped_hat?: RawHat;

  backbling_count: number;
  "cosmetics.backbling"?: RawBackbling[];
  equipped_backbling?: RawBackbling;

  pets: RawPet[];
  equipped_pet?: RawPet;

  mounts: RawMount[];

  friend_count: number;
  quest_count: number;
  paid_ranks?: PlayerRank[];
  player_number: number;

  variable_entitlements?: string[];
};

export type RawMainProfile = {
  main: RawStatisticsMain | RawEmptyArray;
};
