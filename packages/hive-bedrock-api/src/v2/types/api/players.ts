import type { RawPagination } from "./common.js";

/** Player Search */
export type RawPlayerSummaryDto = {
  id: string;
  username: string;
  username_normalized: string;
  links?: Record<string, string>;
};
export type RawListResponsePlayerSummaryDto = {
  data: RawPlayerSummaryDto[];
  pagination: RawPagination;
};

/** Player Information */
export type RawPlayerProfileDto = {
  id: string;
  username: string;
  username_normalized: string;
  external_identities: RawExternalIdentities;
  rank: string;
  paid_ranks: string[];
  first_joined_at: string;
  player_number: number;
  login_streak: RawLoginStreak;
  friend_count: number;
  quest_count: number;
  links?: Record<string, string>;
};
export type RawLoginStreak = {
  current: number;
  longest: number;
};
export type RawExternalIdentities = {
  xuid: string;
  playfab_id: string;
};
