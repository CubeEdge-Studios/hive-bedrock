import type {
  RawExternalIdentities,
  RawLoginStreak,
  RawPlayerProfileDto,
  RawPlayerSummaryDto,
} from "./api/players.js";

// Player Search
export type PlayerSummaryDto = RawPlayerSummaryDto;

// Player Information
export type PlayerProfileDto = Omit<RawPlayerProfileDto, "external_identities" | "login_streak"> & {
  external_identities: ExternalIdentities;
  login_streak: LoginStreak;
};
export type LoginStreak = RawLoginStreak;
export type ExternalIdentities = RawExternalIdentities;
