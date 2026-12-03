import type { APIRequestOptions } from "@/client/types.js";
import type { Game } from "@/shared/enums.js";
import BaseHiveAPI from "@/shared/HiveAPI.js";
import type { BaseHiveAPIOptions } from "@/shared/types/options.js";
import type { HiveResponse } from "@/shared/types/response.js";
import { transformPlayer } from "./transformers/player.js";
import { transformPlayerGameStatistics } from "./transformers/statistics.js";
import type { RawAllGameStats } from "./types/api/statistics.js";
import type { Player } from "./types/players.js";
import type { AllGameStatistics, AllGameStatisticsWithPlayer } from "./types/statistics.js";

export type HiveAPIv0Options = BaseHiveAPIOptions & {
  /**
   * Whether to resolve dynamic/stat-track hubtitles. If true titles returned should match the titles seen in-game. If false, titles will be returned with placeholders. Defaults to true.
   */
  resolveDynamicHubTitles?: boolean;

  /**
   * Add's variable entitlements to player response. Only has an effect on the v0 player main endpoint. Defaults to true.
   */
  addVariableEntitlements?: boolean;

  /**
   * Changes the source of the leaderboard data. Notible differences mainly include how a players position is calculated and request speed. Defaults to "modern" which is the recommended source.
   */
  leaderboardSource?: "modern" | "legacy";
};

export default class HiveAPIv0 extends BaseHiveAPI {
  constructor(public options?: HiveAPIv0Options) {
    const headers = new Headers(options?.clientOptions?.headers ?? {});
    headers.set(
      "X-Hive-Resolve-Dynamic-Hub-Titles",
      String(options?.resolveDynamicHubTitles ?? true),
    );
    headers.set("X-Hive-Variable-Entitlements", String(options?.addVariableEntitlements ?? true));
    headers.set("X-Hive-Leaderboard-Source", options?.leaderboardSource ?? "modern");

    if (options?.apiKey) {
      headers.set("Authorization", `Basic ${btoa(options.apiKey)}`);
    }

    super({
      ...options?.clientOptions,
      headers,
    });
  }

  async getPlayer(
    identifier: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<HiveResponse<Player>> {
    const response = await this.request<RawAllGameStats>(
      `/v0/game/all/all/${encodeURIComponent(identifier)}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;
    if (!response.data.main || Array.isArray(response.data.main)) {
      return {
        ...response,
        data: null,
        error: this.createError("Player data missing", "player_data_missing", 404),
      };
    }

    return {
      ...response,
      data: transformPlayer(response.data.main),
    };
  }

  async getAllStatisticsWithPlayer(
    identifier: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<HiveResponse<AllGameStatisticsWithPlayer>> {
    const response = await this.request<RawAllGameStats>(
      `/v0/game/all/all/${encodeURIComponent(identifier)}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    if (!response.data.main || Array.isArray(response.data.main)) {
      return {
        ...response,
        data: null,
        error: this.createError("Player data missing", "player_data_missing", 404),
      };
    }

    const statistics = Object.fromEntries(
      Object.entries(response.data)
        .filter(([key]) => key !== "main")
        .map(([game, stats]) => [
          game,
          transformPlayerGameStatistics(game as Game, stats as RawAllGameStats[Game]),
        ]),
    ) as AllGameStatistics;

    return {
      ...response,
      data: {
        ...statistics,
        main: transformPlayer(response.data.main),
      },
    };
  }
}
