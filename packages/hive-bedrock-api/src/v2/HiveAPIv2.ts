import type { APIRequestOptions } from "@/client/types/options.js";
import type { Game } from "@/shared/enums.js";
import BaseHiveAPI from "@/shared/HiveAPI.js";
import type { BaseHiveAPIOptions } from "@/shared/types/options.js";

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
  async getDiscovery(options?: { requestOptions?: APIRequestOptions }): Promise<unknown> {
    throw new Error("Method not implemented.");
  }

  // Players
  async searchPlayersByPartial(
    partialUsername: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<unknown> {
    throw new Error("Method not implemented.");
  }
  async searchPlayersByUUID(
    uuid: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<unknown> {
    throw new Error("Method not implemented.");
  }

  async getPlayer(
    uuid: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<unknown> {
    throw new Error("Method not implemented.");
  }

  async getPlayerStatistics(
    uuid: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<unknown> {
    throw new Error("Method not implemented.");
  }

  async getPlayerStatisticsByGame(
    uuid: string,
    game: Game,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<unknown> {
    throw new Error("Method not implemented.");
  }

  async getPlayerWishlist(
    uuid: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<unknown> {
    throw new Error("Method not implemented.");
  }

  async getPlayerQuests(
    uuid: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<unknown> {
    throw new Error("Method not implemented.");
  }

  async getCompletedPlayerQuests(
    uuid: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<unknown> {
    throw new Error("Method not implemented.");
  }

  async getPlayerEntitlements(
    uuid: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<unknown> {
    throw new Error("Method not implemented.");
  }

  async getPlayerCosmetics(
    uuid: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<unknown> {
    throw new Error("Method not implemented.");
  }

  async getPlayerActivity(
    uuid: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<unknown> {
    throw new Error("Method not implemented.");
  }

  // Quests
  async getQuestBoard(options?: { requestOptions?: APIRequestOptions }): Promise<unknown> {
    throw new Error("Method not implemented.");
  }

  async getQuestById(
    questId: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<unknown> {
    throw new Error("Method not implemented.");
  }

  // Leaderboards
  async getLeaderboards(options?: { requestOptions?: APIRequestOptions }): Promise<unknown> {
    throw new Error("Method not implemented.");
  }

  async getLeaderboard(
    leaderboardId: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<unknown> {
    throw new Error("Method not implemented.");
  }

  async getLeaderboardEntries(
    leaderboardId: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<unknown> {
    throw new Error("Method not implemented.");
  }

  async getLeaderboardEntry(
    leaderboardId: string,
    uuid: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<unknown> {
    throw new Error("Method not implemented.");
  }

  // Games
  async getGames(options?: { requestOptions?: APIRequestOptions }): Promise<unknown> {
    throw new Error("Method not implemented.");
  }

  async getGame(gameId: Game, options?: { requestOptions?: APIRequestOptions }): Promise<unknown> {
    throw new Error("Method not implemented.");
  }

  async getGameProgression(
    gameId: Game,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<unknown> {
    throw new Error("Method not implemented.");
  }

  async getGameMaps(
    gameId: Game,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<unknown> {
    throw new Error("Method not implemented.");
  }

  // Network
  async getNetworkStatistics(options?: { requestOptions?: APIRequestOptions }): Promise<unknown> {
    throw new Error("Method not implemented.");
  }

  // Cosmetics
  async getCosmetics(options?: { requestOptions?: APIRequestOptions }): Promise<unknown> {
    throw new Error("Method not implemented.");
  }

  async getCosmeticById(
    cosmeticId: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<unknown> {
    throw new Error("Method not implemented.");
  }

  async getCosmeticEditions(
    cosmeticId: string,
    options?: { requestOptions?: APIRequestOptions },
  ): Promise<unknown> {
    throw new Error("Method not implemented.");
  }

  async getEditionDrops(options?: { requestOptions?: APIRequestOptions }): Promise<unknown> {
    throw new Error("Method not implemented.");
  }
}
