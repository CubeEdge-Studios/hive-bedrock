import type { APIRequestOptions } from "@/client/types/options.js";
import { Game } from "@/shared/enums.js";
import BaseHiveAPI from "@/shared/HiveAPI.js";
import type { BaseHiveAPIOptions } from "@/shared/types/options.js";
import type { HiveResponse } from "@/shared/types/response.js";
import { normalizeParam } from "@/shared/util.js";
import { transformActivityEventDto } from "./transformers/activity.js";
import {
  transformCosmeticDto,
  transformEditionDropDto,
  transformEditionHolderDto,
} from "./transformers/catalogue.js";
import {
  transformEntitlementDto,
  transformOwnedCosmeticDto,
  transformWishlistEntryDto,
} from "./transformers/inventory.js";
import {
  transformDiscovery,
  transformGameDto,
  transformMapDto,
  transformNetworkStatisticsDto,
  transformProgressionDto,
} from "./transformers/metadata.js";
import {
  transformPlayerProfileDto,
  transformPlayerSearchSummaryDto,
} from "./transformers/players.js";
import {
  transformCompletedQuestDto,
  transformPlayerQuestDto,
  transformQuestDto,
} from "./transformers/quests.js";
import {
  transformLeaderboardDto,
  transformLeaderboardEntryDto,
  transformPlayerStatisticsDto,
} from "./transformers/statistics.js";
import type { ActivityEventDto } from "./types/activity.js";
import type { RawActivityResponse } from "./types/api/activity.js";
import type {
  RawCosmeticDto,
  RawListResponseCosmeticDto,
  RawListResponseEditionDropDto,
  RawListResponseEditionHolderDto,
} from "./types/api/catalogue.js";
import type {
  RawListResponseEntitlementDto,
  RawListResponseOwnedCosmeticDto,
  RawListResponseWishlistEntryDto,
} from "./types/api/inventory.js";
import type {
  RawDiscovery,
  RawEnvelopeNetworkStatisticsDto,
  RawGameDto,
  RawListResponseGameDto,
  RawListResponseMapDto,
  RawProgressionDto,
} from "./types/api/metadata.js";
import type { RawListResponsePlayerSummaryDto, RawPlayerProfileDto } from "./types/api/players.js";
import type {
  RawListResponseCompletedQuestDto,
  RawListResponseQuestDto,
  RawPlayerQuestsDto,
  RawQuestDto,
} from "./types/api/quests.js";
import type {
  RawLeaderboardDto,
  RawLeaderboardEntryDto,
  RawListResponseLeaderboardDto,
  RawListResponseLeaderboardEntryDto,
  RawListResponsePlayerStatisticsDto,
  RawPlayerStatisticsDto,
} from "./types/api/statistics.js";
import type { CosmeticDto, EditionDropDto, EditionHolderDto } from "./types/catalogue.js";
import type { EntitlementDto, OwnedCosmeticDto, WishlistEntryDto } from "./types/inventory.js";
import type {
  Discovery,
  GameDto,
  MapDto,
  NetworkStatisticsDto,
  ProgressionDto,
} from "./types/metadata.js";
import type { PlayerProfileDto, PlayerSummaryDto } from "./types/players.js";
import type { CompletedQuestDto, PlayerQuestsDto, QuestDto } from "./types/quests.js";
import type {
  AnyPlayerStatisticsDto,
  LeaderboardDto,
  LeaderboardEntryDto,
  PlayerStatisticsDto,
} from "./types/statistics.js";

export type HiveAPIv2Options = BaseHiveAPIOptions & {};

export default class HiveAPIv2 extends BaseHiveAPI {
  constructor(public options?: HiveAPIv2Options) {
    const headers = new Headers(options?.clientOptions?.headers ?? {});

    if (options?.apiKey) {
      headers.set("Authorization", `Basic ${btoa(options.apiKey)}`);
    }

    super({
      ...options?.clientOptions,
      headers,
    });
  }

  // Discovery
  async getDiscovery(options?: {
    requestOptions?: APIRequestOptions;
  }): Promise<HiveResponse<Discovery>> {
    const response = await this.request<RawDiscovery>(`/v2`, options?.requestOptions ?? {});
    if (response.error) return response;

    return {
      ...response,
      data: transformDiscovery(response.data),
    };
  }

  // Players
  async searchPlayers(
    partialUsername: string,
    options?: { requestOptions?: APIRequestOptions; limit?: number },
  ): Promise<HiveResponse<PlayerSummaryDto[]>> {
    const limitOption = normalizeParam(options?.limit, undefined, 1, 50);

    const response = await this.request<RawListResponsePlayerSummaryDto>(`/v2/players`, {
      ...options?.requestOptions,
      searchParams: {
        ...options?.requestOptions?.searchParams,
        username_prefix: partialUsername,
        limit: limitOption,
      },
    });
    if (response.error) return response;

    return {
      ...response,
      data: response.data.data.map(transformPlayerSearchSummaryDto),
    };
  }
  async findPlayer(
    username: string,
    options?: { requestOptions?: APIRequestOptions; limit?: number },
  ): Promise<HiveResponse<PlayerSummaryDto>> {
    const limitOption = normalizeParam(options?.limit, undefined, 1, 50);

    const response = await this.request<RawListResponsePlayerSummaryDto>(`/v2/players`, {
      ...options?.requestOptions,
      searchParams: {
        ...options?.requestOptions?.searchParams,
        username: username,
        limit: limitOption,
      },
    });
    if (response.error) return response;

    const players = response.data.data;
    if (!players || players.length === 0)
      return {
        ...response,
        data: null,
        error: this.createError(
          `Player with username "${username}" not found.`,
          "player_not_found",
          404,
        ),
      };

    return {
      ...response,
      data: transformPlayerSearchSummaryDto(players[0]),
    };
  }

  async getPlayer(
    uuid: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<HiveResponse<PlayerProfileDto>> {
    const response = await this.request<RawPlayerProfileDto>(
      `/v2/players/${encodeURIComponent(uuid)}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: transformPlayerProfileDto(response.data),
    };
  }

  async getPlayerStatistics(
    uuid: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<HiveResponse<AnyPlayerStatisticsDto[]>> {
    const response = await this.request<RawListResponsePlayerStatisticsDto>(
      `/v2/players/${encodeURIComponent(uuid)}/statistics`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: response.data.data
        .map(transformPlayerStatisticsDto)
        .filter((x) => x !== null) as AnyPlayerStatisticsDto[],
    };
  }

  async getPlayerStatisticsByGame<G extends Game>(
    uuid: string,
    game: G,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<HiveResponse<PlayerStatisticsDto<G>>> {
    const response = await this.request<RawPlayerStatisticsDto<G>>(
      `/v2/players/${encodeURIComponent(uuid)}/statistics/${game}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: transformPlayerStatisticsDto(response.data),
    };
  }

  async getPlayerWishlist(
    uuid: string,
    options?: { requestOptions?: APIRequestOptions; limit?: number; offset?: number },
  ): Promise<HiveResponse<WishlistEntryDto[]>> {
    const response = await this.request<RawListResponseWishlistEntryDto>(
      `/v2/players/${encodeURIComponent(uuid)}/wishlist`,
      {
        ...options?.requestOptions,
        searchParams: {
          ...options?.requestOptions?.searchParams,
          limit: normalizeParam(options?.limit, undefined, 1, 200),
          offset: normalizeParam(options?.offset, undefined, 0),
        },
      },
    );
    if (response.error) return response;

    return {
      ...response,
      data: response.data.data.map(transformWishlistEntryDto),
    };
  }

  async getPlayerQuests(
    uuid: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<HiveResponse<PlayerQuestsDto>> {
    const response = await this.request<RawPlayerQuestsDto>(
      `/v2/players/${encodeURIComponent(uuid)}/quests`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: transformPlayerQuestDto(response.data),
    };
  }

  async getCompletedPlayerQuests(
    uuid: string,
    options?: { requestOptions?: APIRequestOptions; limit?: number; offset?: number },
  ): Promise<HiveResponse<CompletedQuestDto[]>> {
    const response = await this.request<RawListResponseCompletedQuestDto>(
      `/v2/players/${encodeURIComponent(uuid)}/quests/completed`,
      {
        ...options?.requestOptions,
        searchParams: {
          ...options?.requestOptions?.searchParams,
          limit: normalizeParam(options?.limit, undefined, 1, 200),
          offset: normalizeParam(options?.offset, undefined, 0),
        },
      },
    );
    if (response.error) return response;

    return {
      ...response,
      data: response.data.data.map(transformCompletedQuestDto),
    };
  }

  async getPlayerEntitlements(
    uuid: string,
    options?: {
      requestOptions?: APIRequestOptions;
      offset?: number;
      limit?: number;
      type?: string;
    },
  ): Promise<HiveResponse<EntitlementDto[]>> {
    const response = await this.request<RawListResponseEntitlementDto>(
      `/v2/players/${encodeURIComponent(uuid)}/entitlements`,
      {
        ...options?.requestOptions,
        searchParams: {
          ...options?.requestOptions?.searchParams,
          limit: normalizeParam(options?.limit, undefined, 1, 200),
          offset: normalizeParam(options?.offset, undefined, 0),
          type: options?.type,
        },
      },
    );
    if (response.error) return response;

    return {
      ...response,
      data: response.data.data.map(transformEntitlementDto),
    };
  }

  async getPlayerCosmetics(
    uuid: string,
    options?: {
      requestOptions?: APIRequestOptions;
      limit?: number;
      offset?: number;
      type?: string;
    },
  ): Promise<HiveResponse<OwnedCosmeticDto[]>> {
    const response = await this.request<RawListResponseOwnedCosmeticDto>(
      `/v2/players/${encodeURIComponent(uuid)}/cosmetics`,
      {
        ...options?.requestOptions,
        searchParams: {
          ...options?.requestOptions?.searchParams,
          limit: normalizeParam(options?.limit, undefined, 1, 200),
          offset: normalizeParam(options?.offset, undefined, 0),
          type: options?.type,
        },
      },
    );
    if (response.error) return response;

    return {
      ...response,
      data: response.data.data.map(transformOwnedCosmeticDto),
    };
  }

  async getPlayerActivity(
    uuid: string,
    options?: {
      requestOptions?: APIRequestOptions;
      limit?: number;
      cursor?: string;
      game_id?: Game;
      freshness?: "public" | "live";
    },
  ): Promise<HiveResponse<ActivityEventDto[]>> {
    const response = await this.request<RawActivityResponse>(
      `/v2/players/${encodeURIComponent(uuid)}/activity`,
      {
        ...options?.requestOptions,
        searchParams: {
          ...options?.requestOptions?.searchParams,
          limit: normalizeParam(options?.limit, undefined, 1, 10),
          cursor: options?.cursor,
          game_id: options?.game_id,
          freshness: options?.freshness,
        },
      },
    );
    if (response.error) return response;

    return {
      ...response,
      data: response.data.data.map(transformActivityEventDto),
    };
  }

  // Quests
  async getQuestBoard(options?: {
    requestOptions?: APIRequestOptions;
    limit?: number;
    offset?: number;
  }): Promise<HiveResponse<QuestDto[]>> {
    const response = await this.request<RawListResponseQuestDto>(`/v2/quests`, {
      ...options?.requestOptions,
      searchParams: {
        ...options?.requestOptions?.searchParams,
        limit: normalizeParam(options?.limit, undefined, 1, 200),
        offset: normalizeParam(options?.offset, undefined, 0),
      },
    });
    if (response.error) return response;

    return {
      ...response,
      data: response.data.data.map(transformQuestDto),
    };
  }

  async getQuestById(
    questId: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<HiveResponse<QuestDto>> {
    const response = await this.request<RawQuestDto>(
      `/v2/quests/${encodeURIComponent(questId)}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: transformQuestDto(response.data),
    };
  }

  // Leaderboards
  async getLeaderboards(options?: {
    requestOptions?: APIRequestOptions;
    limit?: number;
    offset?: number;
    game_id?: Game;
  }): Promise<HiveResponse<LeaderboardDto[]>> {
    const response = await this.request<RawListResponseLeaderboardDto>(`/v2/leaderboards`, {
      ...options?.requestOptions,
      searchParams: {
        ...options?.requestOptions?.searchParams,
        limit: normalizeParam(options?.limit, undefined, 1, 200),
        offset: normalizeParam(options?.offset, undefined, 0),
        game_id: options?.game_id,
      },
    });
    if (response.error) return response;

    return {
      ...response,
      data: response.data.data.map(transformLeaderboardDto),
    };
  }

  async getLeaderboard(
    leaderboardId: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<HiveResponse<LeaderboardDto>> {
    const response = await this.request<RawLeaderboardDto>(
      `/v2/leaderboards/${encodeURIComponent(leaderboardId)}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: transformLeaderboardDto(response.data),
    };
  }

  async getLeaderboardEntries(
    leaderboardId: string,
    options?: { requestOptions?: APIRequestOptions; limit?: number; offset?: number },
  ): Promise<HiveResponse<LeaderboardEntryDto[]>> {
    const response = await this.request<RawListResponseLeaderboardEntryDto>(
      `/v2/leaderboards/${encodeURIComponent(leaderboardId)}/entries`,
      {
        ...options?.requestOptions,
        searchParams: {
          ...options?.requestOptions?.searchParams,
          limit: normalizeParam(options?.limit, undefined, 1, 100),
          offset: normalizeParam(options?.offset, undefined, 0),
        },
      },
    );
    if (response.error) return response;

    const game_id = Object.values(Game).find((g) => leaderboardId.startsWith(g));
    if (!game_id)
      return {
        ...response,
        data: null,
        error: this.createError(
          `Invalid leaderboard ID: ${leaderboardId}. Could not determine game from ID.`,
          "invalid_leaderboard_id",
          400,
        ),
      };

    return {
      ...response,
      data: response.data.data.map((e) => transformLeaderboardEntryDto(game_id, e)),
    };
  }

  async getLeaderboardEntry(
    leaderboardId: string,
    uuid: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<HiveResponse<LeaderboardEntryDto>> {
    const response = await this.request<RawLeaderboardEntryDto>(
      `/v2/leaderboards/${encodeURIComponent(leaderboardId)}/entries/${encodeURIComponent(uuid)}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    const game_id = Object.values(Game).find((g) => leaderboardId.startsWith(g));
    if (!game_id)
      return {
        ...response,
        data: null,
        error: this.createError(
          `Invalid leaderboard ID: ${leaderboardId}. Could not determine game from ID.`,
          "invalid_leaderboard_id",
          400,
        ),
      };

    return {
      ...response,
      data: transformLeaderboardEntryDto(game_id, response.data),
    };
  }

  // Games
  async getGames(options?: {
    requestOptions?: APIRequestOptions;
  }): Promise<HiveResponse<GameDto[]>> {
    const response = await this.request<RawListResponseGameDto>(
      `/v2/games`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: response.data.data.map(transformGameDto),
    };
  }

  async getGame(
    gameId: Game,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<HiveResponse<GameDto>> {
    const response = await this.request<RawGameDto>(
      `/v2/games/${gameId}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: transformGameDto(response.data),
    };
  }

  async getGameProgression(
    gameId: Game,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<HiveResponse<ProgressionDto>> {
    const response = await this.request<RawProgressionDto>(
      `/v2/games/${gameId}/progression`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: transformProgressionDto(response.data),
    };
  }

  async getGameMaps(
    gameId: Game,
    options?: { requestOptions?: APIRequestOptions; limit?: number; offset?: number },
  ): Promise<HiveResponse<MapDto[]>> {
    const response = await this.request<RawListResponseMapDto>(`/v2/games/${gameId}/maps`, {
      ...options?.requestOptions,
      searchParams: {
        ...options?.requestOptions?.searchParams,
        limit: normalizeParam(options?.limit, undefined, 1, 200),
        offset: normalizeParam(options?.offset, undefined, 0),
      },
    });
    if (response.error) return response;

    return {
      ...response,
      data: response.data.data.map(transformMapDto),
    };
  }

  // Network
  async getNetworkStatistics(options?: {
    requestOptions?: APIRequestOptions;
  }): Promise<HiveResponse<NetworkStatisticsDto>> {
    const response = await this.request<RawEnvelopeNetworkStatisticsDto>(
      `/v2/network/statistics`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: transformNetworkStatisticsDto(response.data.data),
    };
  }

  // Cosmetics
  async getCosmetics(options?: {
    requestOptions?: APIRequestOptions;
    limit?: number;
    offset?: number;
    type?: "costume" | "hub_title";
  }): Promise<HiveResponse<CosmeticDto[]>> {
    const response = await this.request<RawListResponseCosmeticDto>(`/v2/cosmetics`, {
      ...options?.requestOptions,
      searchParams: {
        ...options?.requestOptions?.searchParams,
        limit: normalizeParam(options?.limit, undefined, 1, 50),
        offset: normalizeParam(options?.offset, undefined, 0),
        type: options?.type,
      },
    });
    if (response.error) return response;

    return {
      ...response,
      data: response.data.data.map(transformCosmeticDto),
    };
  }

  async getCosmeticById(
    cosmeticId: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<HiveResponse<CosmeticDto>> {
    const response = await this.request<RawCosmeticDto>(
      `/v2/cosmetics/${encodeURIComponent(cosmeticId)}`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: transformCosmeticDto(response.data),
    };
  }

  async getCosmeticEditions(
    cosmeticId: string,
    options?: { requestOptions?: APIRequestOptions; limit?: number; offset?: number },
  ): Promise<HiveResponse<EditionHolderDto[]>> {
    const response = await this.request<RawListResponseEditionHolderDto>(
      `/v2/cosmetics/${encodeURIComponent(cosmeticId)}/editions`,
      {
        ...options?.requestOptions,
        searchParams: {
          ...options?.requestOptions?.searchParams,
          limit: normalizeParam(options?.limit, undefined, 1, 500),
          offset: normalizeParam(options?.offset, undefined, 0),
        },
      },
    );
    if (response.error) return response;

    return {
      ...response,
      data: response.data.data.map(transformEditionHolderDto),
    };
  }

  async getEditionDrops(options?: {
    requestOptions?: APIRequestOptions;
  }): Promise<HiveResponse<EditionDropDto[]>> {
    const response = await this.request<RawListResponseEditionDropDto>(
      `/v2/cosmetics/editions`,
      options?.requestOptions ?? {},
    );
    if (response.error) return response;

    return {
      ...response,
      data: response.data.data.map(transformEditionDropDto),
    };
  }
}
