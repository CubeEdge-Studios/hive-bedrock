import type { APIClientOptions } from "../client/types.js";

export type HiveAPIOptions = {
  /**
   * Whether to resolve dynamic/stat-track hubtitles. If true titles returned should match the titles seen in-game. If false, titles will be returned with placeholders.
   */
  resolveDynamicHubTitles?: boolean;

  /**
   * Add's variable entitlements to player response. Only has an effect on the v0 player main endpoint.
   */
  addVariableEntitlements?: boolean;

  /**
   * Changes the source of the leaderboard data. Notible differences mainly include how a players position is calculated and request speed. Defaults to "modern" which is the recommended source.
   */
  leaderboardSource?: "modern" | "legacy";
} & APIClientOptions;
