export type { APIClientOptions, APIRequestOptions } from "./client/types/options.js";
export { Game, PlayerRank } from "./shared/enums.js";

export type {
  HiveError,
  HiveErrorDetail,
  HiveMetadata,
  HivePagination,
  HiveResponse,
} from "./shared/types/response.js";
export { getMountIconUrl, getPetIconUrl } from "./shared/util.js";

export * as v0 from "./v0/index.js";
export * as v2 from "./v2/index.js";
