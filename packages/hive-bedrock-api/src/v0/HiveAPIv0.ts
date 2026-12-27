import type { APIRequestOptions } from "@/client/types/options.js";
import type { Game, PlayerRank } from "@/shared/enums.js";
import BaseHiveAPI from "@/shared/HiveAPI.js";
import type { CatalogueUnlockUppercaseType } from "@/shared/types/api/catalogue.js";
import type { BaseHiveAPIOptions } from "@/shared/types/options.js";
import type { HiveResponse } from "@/shared/types/response.js";
import { transformActivity } from "./transformers/activity.js";
import {
  transformCatalogueItem,
  transformEditionDrop,
  transformEditionHolder,
} from "./transformers/catalogue.js";
import { transformWishlistEntry } from "./transformers/inventory.js";
import {
  transformAvailableMonth,
  transformGameMap,
  transformGameMetadata,
  transformGlobalStatistics,
} from "./transformers/metadata.js";
import { transformPlayer, transformPlayerSearchResult } from "./transformers/players.js";
import { transformPlayerQuests, transformQuest } from "./transformers/quests.js";
import {
  transformBaseLeaderboardEntry,
  transformLeaderboard,
  transformPlayerGameStatistics,
} from "./transformers/statistics.js";
import type { Activity } from "./types/activity.js";
import type { RawActivity } from "./types/api/activity.js";
import type { RawCatalogueItem, RawEditionDrop, RawEditionHolder } from "./types/api/catalogue.js";
import type { RawEmptyArray } from "./types/api/common.js";
import type { RawWishlistEntry } from "./types/api/inventory.js";
import type {
  RawAvailableMonth,
  RawGameMeta,
  RawGlobalStatistics,
  RawMapEntry,
} from "./types/api/metadata.js";
import type { RawPlayerSearchResult } from "./types/api/players.js";
import type { RawPlayerQuests, RawQuest } from "./types/api/quests.js";
import type {
  RawAllPlayerMonthlyEntry,
  RawAllPlayerStatistics,
  RawAllPlayerStatisticsWithPlayer,
  RawBaseLeaderboardEntry,
  RawLeaderboard,
  RawPlayerGameStatistics,
} from "./types/api/statistics.js";
import type { CatalogueItem, EditionDrop, EditionHolder } from "./types/catalogue.js";
import type { WishlistEntry } from "./types/inventory.js";
import type { AvailableMonth, GameMeta, GlobalStatistics, MapEntry } from "./types/metadata.js";
import type { Player, PlayerSearchResult } from "./types/players.js";
import type { PlayerQuests, Quest } from "./types/quests.js";
import type {
  AllPlayerMonthlyEntry,
  AllPlayerStatistics,
  AllPlayerStatisticsWithPlayer,
  BaseLeaderboardEntry,
  Leaderboard,
  PlayerGameStatistics,
} from "./types/statistics.js";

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

  async getCurrentQuestBoard(options?: {
    requestOptions?: APIRequestOptions;
  }): Promise<HiveResponse<Quest[]>> {
    const response = await this.request<RawQuest[]>(
      `/v0/quests/current`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: response.data.map(transformQuest),
    };
  }

  async getQuestById(
    questId: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<HiveResponse<Quest>> {
    const response = await this.request<RawQuest>(
      `/v0/quests/${encodeURIComponent(questId)}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: transformQuest(response.data),
    };
  }

  async searchPlayers(
    partialUsername: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<HiveResponse<PlayerSearchResult[]>> {
    const response = await this.request<RawPlayerSearchResult[]>(
      `/v0/player/search/${encodeURIComponent(partialUsername)}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: response.data.map(transformPlayerSearchResult),
    };
  }

  async getPlayerRank(
    uuid: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<HiveResponse<PlayerRank | null>> {
    const response = await this.request<{ rank: PlayerRank }>(
      `/v0/player/rank/${encodeURIComponent(uuid)}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: response.data.rank ?? null,
    };
  }

  async getPlayerQuestProgress(
    identifier: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<HiveResponse<PlayerQuests>> {
    const response = await this.request<RawPlayerQuests>(
      `/v0/player/quests/${encodeURIComponent(identifier)}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: transformPlayerQuests(response.data),
    };
  }

  async getPlayerWishlist(
    identifier: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<HiveResponse<WishlistEntry[]>> {
    const response = await this.request<RawWishlistEntry[]>(
      `/v0/player/wishlist/${encodeURIComponent(identifier)}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: response.data.map(transformWishlistEntry),
    };
  }

  async getPlayerRecentActivity(
    uuid: string,
    options?: { requestOptions?: APIRequestOptions; etag?: string },
  ): Promise<HiveResponse<Activity[] | null>> {
    const headers = new Headers(options?.requestOptions?.headers ?? {});
    if (options?.etag) {
      headers.set("If-None-Match", options.etag);
    }

    const response = await this.request<RawActivity[]>(
      `/v0/player/activity/${encodeURIComponent(uuid)}`,
      {
        ...options?.requestOptions,
        headers,
      },
    );
    if (response.error) {
      if (response.error.status === 304 && options?.etag) {
        return {
          ...response,
          data: null,
          error: null,
        };
      }

      return response;
    }

    return {
      ...response,
      data: response.data.map(transformActivity),
    };
  }

  async getGlobalPlayerCounts(options?: {
    requestOptions?: APIRequestOptions;
  }): Promise<HiveResponse<GlobalStatistics>> {
    const response = await this.request<RawGlobalStatistics>(
      `/v0/global/statistics`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: transformGlobalStatistics(response.data),
    };
  }

  async getSeasonalLeaderboard<G extends Game>(
    game: G,
    season: number,
    options?: { requestOptions?: APIRequestOptions; limit?: number; offset?: number },
  ): Promise<HiveResponse<Leaderboard<G>>> {
    const seasonOption = Math.max(1, season);
    const limitOption = Math.max(0, options?.limit ?? 100);
    const offsetOption = Math.max(0, options?.offset ?? 0);

    const response = await this.request<RawLeaderboard<G>>(
      `/v0/game/season/${game}/${seasonOption}/${limitOption}/${offsetOption}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: transformLeaderboard(game, response.data),
    };
  }

  async getPlayerSeasonalStatistics<G extends Game>(
    identifier: string,
    game: G,
    season: number,
    options?: {
      requestOptions?: APIRequestOptions;
    },
  ): Promise<HiveResponse<BaseLeaderboardEntry<G> | null>> {
    const seasonOption = Math.max(1, season);

    const response = await this.request<RawBaseLeaderboardEntry<G>>(
      `/v0/game/season/player/${game}/${encodeURIComponent(identifier)}/${seasonOption}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: transformBaseLeaderboardEntry(game, response.data),
    };
  }

  async getMonthlyLeaderboard<G extends Game>(
    game: G,
    year?: number,
    month?: number,
    options?: { requestOptions?: APIRequestOptions; limit?: number; offset?: number },
  ): Promise<HiveResponse<Leaderboard<G>>> {
    const yearOption = Math.max(2000, year ?? new Date().getFullYear());
    const monthOption = Math.max(1, Math.min(12, month ?? new Date().getMonth() + 1));

    const limitOption = Math.max(0, options?.limit ?? 100);
    const offsetOption = Math.max(0, options?.offset ?? 0);

    const response = await this.request<RawLeaderboard<G>>(
      `/v0/game/monthly/${game}/${yearOption}/${monthOption}/${limitOption}/${offsetOption}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: transformLeaderboard(game, response.data),
    };
  }

  async getAvailableMonthlyLeaderboards(
    game: Game,
    options?: {
      requestOptions?: APIRequestOptions;
    },
  ): Promise<HiveResponse<AvailableMonth[]>> {
    const response = await this.request<RawAvailableMonth[]>(
      `/v0/game/monthly/${game}/available`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: response.data.map(transformAvailableMonth),
    };
  }

  async getPlayerMonthlyStatistics<G extends Game>(
    identifier: string,
    game: G,
    year?: number,
    month?: number,
    options?: {
      requestOptions?: APIRequestOptions;
    },
  ): Promise<HiveResponse<BaseLeaderboardEntry<G> | null>> {
    const yearOption = Math.max(2000, year ?? new Date().getFullYear());
    const monthOption = Math.max(1, Math.min(12, month ?? new Date().getMonth() + 1));

    const response = await this.request<RawBaseLeaderboardEntry<G>>(
      `/v0/game/monthly/player/${game}/${encodeURIComponent(identifier)}/${yearOption}/${monthOption}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: transformBaseLeaderboardEntry(game, response.data),
    };
  }

  async getAllPlayerMonthlyStatistics(
    identifier: string,
    year?: number,
    month?: number,
    options?: {
      requestOptions?: APIRequestOptions;
    },
  ): Promise<HiveResponse<AllPlayerMonthlyEntry>> {
    const yearOption = Math.max(2000, year ?? new Date().getFullYear());
    const monthOption = Math.max(1, Math.min(12, month ?? new Date().getMonth() + 1));

    const response = await this.request<RawAllPlayerMonthlyEntry>(
      `/v0/game/monthly/player/all/${encodeURIComponent(identifier)}/${yearOption}/${monthOption}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    const statistics = Object.fromEntries(
      Object.entries(response.data).map(([game, stats]) => [
        game,
        transformBaseLeaderboardEntry(game as Game, stats as RawBaseLeaderboardEntry<Game>),
      ]),
    ) as AllPlayerMonthlyEntry;

    return {
      ...response,
      data: statistics,
    };
  }

  async getGameMetadata(
    game: Game,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<HiveResponse<GameMeta>> {
    const response = await this.request<RawGameMeta>(
      `/v0/game/meta/${game}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: transformGameMetadata(response.data),
    };
  }

  async getGameMaps(
    game: Game,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<HiveResponse<MapEntry[]>> {
    const response = await this.request<RawMapEntry[]>(
      `/v0/game/map/${game}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: response.data.map(transformGameMap),
    };
  }

  async getAllTimeLeaderboard<G extends Game>(
    game: G,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<HiveResponse<Leaderboard<G>>> {
    const response = await this.request<RawLeaderboard<G>>(
      `/v0/game/all/${game}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: transformLeaderboard(game, response.data),
    };
  }

  async getHubTitles(options?: {
    requestOptions?: APIRequestOptions;
    limit?: number;
    offset?: number;
    type?: CatalogueUnlockUppercaseType;
    active?: boolean;
    originalUnlockType?: CatalogueUnlockUppercaseType;
    game?: Game;
  }): Promise<HiveResponse<CatalogueItem[]>> {
    const searchParams = new URLSearchParams();
    if (typeof options?.limit === "number")
      searchParams.set("limit", String(Math.max(0, options?.limit ?? 50)));
    if (typeof options?.offset === "number")
      searchParams.set("offset", String(Math.max(0, options?.offset ?? 0)));

    if (options?.active !== undefined) searchParams.set("active", String(options.active));

    if (options?.game) searchParams.set("game", options.game);

    if (options?.type) searchParams.set("type", options.type);
    if (options?.originalUnlockType)
      searchParams.set("originalUnlockType", options.originalUnlockType);

    const queryString = searchParams.toString();
    const endpoint = queryString ? `/v0/catalogue/titles?${queryString}` : `/v0/catalogue/titles`;

    const response = await this.request<RawCatalogueItem[]>(
      endpoint,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: response.data.map(transformCatalogueItem),
    };
  }

  async getHubTitleById(
    uuid: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<HiveResponse<CatalogueItem>> {
    const response = await this.request<RawCatalogueItem>(
      `/v0/catalogue/titles/${uuid}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: transformCatalogueItem(response.data),
    };
  }

  async getCostumes(options?: {
    requestOptions?: APIRequestOptions;
    limit?: number;
    offset?: number;
    type?: CatalogueUnlockUppercaseType;
    active?: boolean;
    originalUnlockType?: CatalogueUnlockUppercaseType;
    game?: Game;
  }): Promise<HiveResponse<CatalogueItem[]>> {
    const searchParams = new URLSearchParams();
    if (typeof options?.limit === "number")
      searchParams.set("limit", String(Math.max(0, options?.limit ?? 50)));
    if (typeof options?.offset === "number")
      searchParams.set("offset", String(Math.max(0, options?.offset ?? 0)));

    if (options?.active !== undefined) searchParams.set("active", String(options.active));

    if (options?.game) searchParams.set("game", options.game);

    if (options?.type) searchParams.set("type", options.type);
    if (options?.originalUnlockType)
      searchParams.set("originalUnlockType", options.originalUnlockType);

    const queryString = searchParams.toString();
    const endpoint = queryString
      ? `/v0/catalogue/costumes?${queryString}`
      : `/v0/catalogue/costumes`;

    const response = await this.request<RawCatalogueItem[]>(
      endpoint,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: response.data.map(transformCatalogueItem),
    };
  }

  async getCostumeById(
    uuid: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<HiveResponse<CatalogueItem | null>> {
    const response = await this.request<RawCatalogueItem>(
      `/v0/catalogue/costumes/${uuid}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: transformCatalogueItem(response.data),
    };
  }

  async getLimitedEditions(options?: {
    requestOptions?: APIRequestOptions;
  }): Promise<HiveResponse<EditionDrop[]>> {
    const response = await this.request<RawEditionDrop[]>(
      `/v0/catalogue/editions`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: response.data.map(transformEditionDrop),
    };
  }

  async getLimitedEditionHolders(
    uuid: string,
    options?: { requestOptions?: APIRequestOptions; limit?: number; offset?: number },
  ): Promise<HiveResponse<EditionHolder[]>> {
    const limitOption = Math.max(0, options?.limit ?? 500);
    const offsetOption = Math.max(0, options?.offset ?? 0);

    const response = await this.request<RawEditionHolder[]>(
      `/v0/catalogue/editions/${uuid}?limit=${limitOption}&offset=${offsetOption}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: response.data.map(transformEditionHolder),
    };
  }

  async getPlayer(
    identifier: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<HiveResponse<Player>> {
    const response = await this.request<RawAllPlayerStatisticsWithPlayer>(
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

  async getPlayerStatistics<G extends Game>(
    identifier: string,
    game: G,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<HiveResponse<PlayerGameStatistics<G> | null>> {
    const response = await this.request<RawPlayerGameStatistics<G> | RawEmptyArray>(
      `/v0/game/all/${game}/${encodeURIComponent(identifier)}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    const statistics = transformPlayerGameStatistics(game, response.data);
    return {
      ...response,
      data: statistics,
    };
  }

  async getAllPlayerStatistics(
    identifier: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<HiveResponse<AllPlayerStatisticsWithPlayer>> {
    const response = await this.request<RawAllPlayerStatisticsWithPlayer>(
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
          transformPlayerGameStatistics(game as Game, stats as RawAllPlayerStatistics[Game]),
        ]),
    ) as AllPlayerStatistics;

    return {
      ...response,
      data: {
        ...statistics,
        main: transformPlayer(response.data.main),
      },
    };
  }
}
