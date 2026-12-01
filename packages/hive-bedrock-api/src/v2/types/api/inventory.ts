import type { APIPagination, APIPlayerRef } from "./common.js";

/** Player Cosmetics */
export type APIOwnedCosmeticDto = {
  id: string;
  type: string;
  display_name?: string;
  image_url?: string;
  equipped: boolean;
  render_url?: string;
  edition?: APIEdition;
};
export type APIListResponseOwnedCosmeticDto = {
  data: APIOwnedCosmeticDto[];
  pagination: APIPagination;
};

export type APIEdition = {
  number: number;
  total: number;
};

/** Player Entitlements */
export type APIEntitlementDto = {
  id: string;
  type: string;
  display_name: string | null;
  known: boolean;
  render_url: string | null;
};
export type APIListResponseEntitlementDto = {
  data: APIEntitlementDto[];
  pagination: APIPagination;
};

/** Player Wishlist */
export type APIWisthlistEntryDto = {
  id: string;
  type: string;
  display_name: string;
  added_at: string;
  retail_product_id: string;
  minecoin_price: number;
  keyart_url: string;
};
export type APIListResponseWishlistEntryDto = {
  data: APIWisthlistEntryDto[];
  pagination: APIPagination;
};

/** HotDrops */
export type APIEditionHolderDto = {
  number: number;
  player: APIPlayerRef;
};
export type APIListResponseEditionHolderDto = {
  data: APIEditionHolderDto[];
  pagination: APIPagination;
};

export type APIEditionDropDto = {
  id: string;
  display_name: string;
  type: string;
  total: number;
  windows: APIWindow[];
};
export type APIListResponseEditionDropDto = {
  data: APIEditionDropDto[];
  pagination: APIPagination;
};

export type APIWindow = {
  starts_at: string;
  ends_at: string;
  stock: number;
};
