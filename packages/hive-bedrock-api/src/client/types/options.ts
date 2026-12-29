export type APIClientOptions = {
  /**
   * The base URL for the Hive API. Defaults to "https://api.playhive.com".
   */
  baseUrl?: string;

  /**
   * The default timeout for API requests in milliseconds. Defaults to 5000 (5 seconds).
   */
  defaultTimeout?: number;

  /**
   * Default headers sent with every API request.
   */
  headers?: HeadersInit;
};

export type APIRequestOptions = {
  /**
   * Additional headers for this specific API request.
   */
  headers?: HeadersInit;

  /**
   * Additional search parameters for this specific API request.
   */
  searchParams?: Record<string, string | number | boolean | undefined>;

  requestInit?: RequestInit;

  /**
   * The timeout for this specific API request in milliseconds. If not provided, the default timeout from the client options will be used.
   */
  timeout?: number;
};
