import type { APIEmptyArray } from "./errors.js";

export type APISearchResults = {
  UUID: string;
  username: string;
  username_cc: string;
}[];

export type APIStatisticsMain = {
  UUID: string;
  xuid?: number;
  mcid?: string;
  username?: string;
  username_cc?: string;
  rank: string;
  first_played: number;
  daily_login_streak: number;
  longest_daily_login_streak: number;

  hub_title_count: number;
  hub_title_unlocked?: APIHubTitle[];
  equipped_hub_title?: APIHubTitle;

  avatar_count: number;
  avatar_unlocked?: APIAvatar[];
  equipped_avatar?: APIAvatar;

  costume_count: number;
  costume_unlocked?: APICostume[];
  equipped_costume?: APICostume;

  hat_count: number;
  hat_unlocked?: APIHat[];
  equipped_hat?: APIHat;

  backbling_count: number;
  "cosmetics.backbling"?: APIBackbling[];
  equipped_backbling?: APIBackbling;

  pets: APIPet[];
  equipped_pet?: APIPet;

  mounts: APIMount[];

  friend_count: number;
  quest_count: number;
  paid_ranks?: string[];
  player_number: number;

  variable_entitlements?: string[];
};

export type APIMainProfile = {
  main: APIStatisticsMain | APIEmptyArray;
};

export type APIHubTitle = {
  display: string;
};

export type APIAvatar = {
  url: string;
  name: string;
};

export type APICostume = {
  name: string;
  render: string | null;
};

export type APIHat = {
  name: string;
  icon: string;
  rarity: string;
  render: string | null;
};

export type APIBackbling = {
  name: string;
  icon: string;
  rarity: string;
  render: string | null;
};

export type APIPet = {
  name: string;
  nickname: string | null;
  render: string | null;
};

export type APIMount = {
  name: string;
  render: string | null;
};

export type APIWishlistEntry = {
  UUID: string;
  added: number;

  name: string | null;
  type: string | null;

  retail_product_id: string | null;
  minecoin_price: number | null;
  keyart: string | null;
};
