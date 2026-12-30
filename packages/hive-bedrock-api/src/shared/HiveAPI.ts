import { APIClientError, type APIResponse } from "@/client/types/response.js";
import { APIClient } from "../client/APIClient.js";
import type { APIClientOptions, APIRequestOptions } from "../client/types/options.js";
import type {
  HiveError,
  HiveErrorDetail,
  HiveMetadata,
  HivePagination,
  HiveResponse,
} from "./types/response.js";

export default class BaseHiveAPI {
  protected client: APIClient;

  constructor(options: APIClientOptions) {
    const headers = new Headers(options.headers ?? {});
    headers.set("X-Hive-Api-Version", "2026-11-10");

    this.client = new APIClient({
      ...options,
      headers,
    });
  }

  protected async request<T>(
    endpoint: string,
    options?: APIRequestOptions,
  ): Promise<HiveResponse<T>> {
    let response: APIResponse;
    try {
      response = await this.client.request(endpoint, options ?? {});
    } catch (error) {
      if (error instanceof APIClientError === false) throw error;

      const metadata = this.parseMetadata({
        status: error.status ?? 0,
        duration: error.duration,
        headers: error.headers,
        data: null,
      });

      return {
        data: null,
        error: this.createError(error.message, error.code, error.status),
        metadata: metadata as HiveMetadata,
      };
    }

    const metadata = this.parseMetadata(response);

    if (response.status >= 200 && response.status < 300) {
      return {
        data: response.data as T,
        error: null,
        metadata,
      };
    }

    return {
      data: null,
      error: this.parseError(response),
      metadata: metadata as HiveMetadata,
    };
  }

  protected createError(
    message: string,
    code?: string,
    status?: number,
    details?: HiveErrorDetail[],
  ): HiveError {
    return {
      status,
      code: code ?? "unknown_error",
      message,
      details,
    };
  }

  protected parseError(response: APIResponse): HiveError {
    const { status, data } = response;
    const body = typeof data === "object" && data !== null ? (data as Record<string, unknown>) : {};

    const details: HiveErrorDetail[] = [];
    if (Array.isArray(body.errors)) {
      for (const error of body.errors) {
        if (typeof error === "object" && error !== null) {
          const { field, code, message } = error as Record<string, unknown>;
          details.push({
            field: typeof field === "string" ? field : undefined,
            code: typeof code === "string" ? code : undefined,
            message: typeof message === "string" ? message : "",
          });
        }
      }
    }

    const messages = body.messages as Record<string, unknown> | undefined;
    if (typeof messages === "object" && messages !== null) {
      for (const [field, message] of Object.entries(messages)) {
        if (Array.isArray(message)) {
          for (const msg of message) {
            if (typeof msg === "string") {
              details.push({
                field: typeof field === "string" ? field : undefined,
                code: typeof field === "string" ? `${field}_error` : undefined,
                message: typeof msg === "string" ? msg : "",
              });
            }
          }
        } else if (typeof message === "string") {
          details.push({
            field: typeof field === "string" ? field : undefined,
            code: typeof field === "string" ? `${field}_error` : undefined,
            message: typeof message === "string" ? message : "",
          });
        }
      }
    }

    return this.createError(
      typeof body.message === "string" ? body.message : `Request failed with status ${status}.`,
      typeof body.code === "string" ? body.code : `http_${status}`,
      status,
      details.length > 0 ? details : undefined,
    );
  }

  protected parseMetadata(response: APIResponse): HiveMetadata {
    const { status, duration, headers } = response;

    const parseNumberHeader = (headerName: string): number | undefined => {
      if (!headers.has(headerName)) return undefined;
      const value = parseInt(headers.get(headerName) ?? "", 10);
      return Number.isFinite(value) ? value : undefined;
    };

    const parseBooleanHeader = (name: string): boolean | undefined => {
      const value = headers.get(name);
      return value === null ? undefined : value === "true";
    };

    const leaderboardSource = headers.get("X-Hive-Leaderboard-Source");

    let pagination: HivePagination | undefined;

    if (
      typeof response.data === "object" &&
      response.data !== null &&
      "pagination" in response.data
    ) {
      const paginationResponse = response.data.pagination as {
        limit?: number;
        offset?: number;
        cursor?: string;
        next_cursor?: string;
        total?: number;
      };
      pagination = {
        limit: paginationResponse.limit,
        offset: paginationResponse.offset,
        cursor: paginationResponse.cursor,
        nextCursor: paginationResponse.next_cursor,
        total: paginationResponse.total,
      };
    }

    return {
      status,
      duration,
      pagination,

      headers: {
        rateLimit: {
          limit: parseNumberHeader("X-RateLimit-Limit"),
          remaining: parseNumberHeader("X-RateLimit-Remaining"),
          reset: parseNumberHeader("X-RateLimit-Reset"),
          retryAfter: parseNumberHeader("Retry-After"),
        },

        etag: headers.get("ETag") ?? undefined,
      },

      leaderboardSource:
        leaderboardSource === "modern" || leaderboardSource === "legacy"
          ? leaderboardSource
          : undefined,
      realtime: parseBooleanHeader("X-Hive-Realtime"),
      playerOnline: parseBooleanHeader("X-Hive-Player-Online"),
    };
  }
}
