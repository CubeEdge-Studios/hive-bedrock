export type Response<T, P extends boolean = false> =
  | {
      data: T;
      error: null;
      metadata: ResponseMetadata<P>;
    }
  | {
      data: null;
      error: ResponseError;
      metadata: ResponseMetadata<P>;
    };

export type ResponseMetadata<P extends boolean = false> = {
  status: number;
  headers: ResponseHeaders;
} & (P extends true ? { pagination: ResponsePagination } : { pagination?: never });

export type ResponseHeaders = {
  rateLimit?: {
    limit?: number;
    remaining?: number;
    reset?: number;
    retryAfter?: number;
  };

  etag?: string;
  leaderboardSource?: "modern" | "legacy";
  realtime?: boolean;
  playerOnline?: boolean;
};

export type ResponseError = {
  code: string;
  message: string;
};

export type ResponsePagination = {
  limit?: number;
  offset?: number;
  cursor?: string;
  nextCursor?: string;
  total?: number;
};
