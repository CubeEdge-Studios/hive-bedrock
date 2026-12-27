import type { APIClientOptions } from "../../client/types/options.js";

export type BaseHiveAPIOptions = {
  /**
   * A Hive API key, used for authentication in the format username:password for basic authentication.
   */
  apiKey?: string;

  /**
   * Options for the API client.
   */
  clientOptions?: APIClientOptions;
};
