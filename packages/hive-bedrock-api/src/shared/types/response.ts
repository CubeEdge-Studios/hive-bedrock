export type HiveResponse<T, P extends boolean = false> =
  | {
      data: T;
      error: null;
      metadata: HiveMetadata<P>;
    }
  | {
      data: null;
      error: HiveError;
      metadata: HiveMetadata<false>;
    };

export type HiveMetadata<P extends boolean = false> = {
  /**
   * The HTTP status code of the response.
   */
  status: number;
  duration: number;

  headers: HiveHeaders;

  leaderboardSource?: "modern" | "legacy";
  realtime?: boolean;
  playerOnline?: boolean;
} & (P extends true ? { pagination: HivePagination } : { pagination?: never });

export type HiveHeaders = {
  rateLimit?: {
    limit?: number;
    remaining?: number;
    reset?: number;
    retryAfter?: number;
  };

  etag?: string;
};
export type HivePagination = {
  limit?: number;
  offset?: number;
  cursor?: string;
  nextCursor?: string;
  total?: number;
};

export type HiveError = {
  /**
   * The HTTP status code of the error response, or based on error when parsing the response body.
   */
  status?: number;
  code: string;
  message: string;
  details?: HiveErrorDetail[];
};
export type HiveErrorDetail = {
  field?: string;
  code?: string;
  message: string;
};
