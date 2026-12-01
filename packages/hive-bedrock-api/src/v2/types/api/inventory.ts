import type { RawPagination, RawPlayerRef } from "./common.js";

/** Player Cosmetics */
export type RawOwnedCosmeticDto = {
  id: string;
  type: string;
  display_name?: string;
  image_url?: string;
  equipped: boolean;
  render_url?: string;
  edition?: RawEdition;
};
export type RawListResponseOwnedCosmeticDto = {
  data: RawOwnedCosmeticDto[];
  pagination: RawPagination;
};

export type RawEdition = {
  number: number;
  total: number;
};

/** Player Entitlements */
export type RawEntitlementDto = {
  id: string;
  type: string;
  display_name: string | null;
  known: boolean;
  render_url: string | null;
};
export type RawListResponseEntitlementDto = {
  data: RawEntitlementDto[];
  pagination: RawPagination;
};

/** Player Wishlist */
export type RawWisthlistEntryDto = {
  id: string;
  type: string;
  display_name: string;
  added_at: string;
  retail_product_id: string;
  minecoin_price: number;
  keyart_url: string;
};
export type RawListResponseWishlistEntryDto = {
  data: RawWisthlistEntryDto[];
  pagination: RawPagination;
};

/** HotDrops */
export type RawEditionHolderDto = {
  number: number;
  player: RawPlayerRef;
};
export type RawListResponseEditionHolderDto = {
  data: RawEditionHolderDto[];
  pagination: RawPagination;
};

export type RawEditionDropDto = {
  id: string;
  display_name: string;
  type: string;
  total: number;
  windows: RawWindow[];
};
export type RawListResponseEditionDropDto = {
  data: RawEditionDropDto[];
  pagination: RawPagination;
};

export type RawWindow = {
  starts_at: string;
  ends_at: string;
  stock: number;
};
