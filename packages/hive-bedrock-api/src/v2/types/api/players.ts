import type { APIPagination } from "./common.js";

/** Player Search */
export type APIPlayerSummaryDto = {
  id: string;
  username: string;
  username_normalized: string;
  links?: Record<string, string>;
};
export type APIListResponsePlayerSummaryDto = {
  data: APIPlayerSummaryDto[];
  pagination: APIPagination;
};

/** Player Information */
export type APIPlayerProfileDto = {
  id: string;
  username: string;
  username_normalized: string;
  external_identities: APIExternalIdentities;
  rank: string;
  paid_ranks: string[];
  first_joined_at: string;
  player_number: number;
  login_streak: APILoginStreak;
  friend_count: number;
  quest_count: number;
  links?: Record<string, string>;
};
export type APILoginStreak = {
  current: number;
  longest: number;
};
export type APIExternalIdentities = {
  xuid: string;
  playfab_id: string;
};
