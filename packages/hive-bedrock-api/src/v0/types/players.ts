import type { PlayerRank } from "@/shared/enums.js";
import type { RawPlayerSearchResult } from "./api/players.js";
import type { Avatar, Backbling, Costume, Hat, HubTitle, Mount, Pet } from "./inventory.js";

/** Player Search */
export type PlayerSearchResult = Omit<RawPlayerSearchResult, "UUID"> & { uuid: string };

/** Player Information */
export type Player = {
  uuid: string;
  xuid: number;
  mcid: string;

  username: string;
  username_cc: string;

  rank: PlayerRank;
  first_played: string;

  daily_login_streak: number;
  longest_daily_login_streak: number;

  hub_title_count: number;
  hub_title_unlocked: HubTitle[];
  equipped_hub_title: HubTitle | null;

  avatar_count: number;
  avatar_unlocked: Avatar[];
  equipped_avatar: Avatar | null;

  costume_count: number;
  costume_unlocked: Costume[];
  equipped_costume: Costume | null;

  hat_count: number;
  hat_unlocked: Hat[];
  equipped_hat: Hat | null;

  backbling_count: number;
  backbling_unlocked: Backbling[];
  equipped_backbling: Backbling | null;

  pet_count: number;
  pet_unlocked: Pet[];
  equipped_pet: Pet | null;

  mount_count: number;
  mounts_unlocked: Mount[];

  friend_count: number;
  quest_count: number;

  paid_ranks: PlayerRank[];
  player_number: number;

  variable_entitlements: string[] | null;
};
