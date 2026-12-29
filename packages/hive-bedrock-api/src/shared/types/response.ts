export type HiveResponse<T> =
  | {
      data: T;
      error: null;
      metadata: HiveMetadata;
    }
  | {
      data: null;
      error: HiveError;
      metadata: HiveMetadata;
    };

export type HiveMetadata = {
  /**
   * The HTTP status code of the response.
   */
  status: number;
  duration: number;

  headers: HiveHeaders;
  pagination?: HivePagination;

  leaderboardSource?: "modern" | "legacy";
  realtime?: boolean;
  playerOnline?: boolean;
};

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
