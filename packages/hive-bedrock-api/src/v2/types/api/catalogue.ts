import type { CatalogueUnlock } from "@/shared/types/api/catalogue.js";
import type { RawPagination, RawPlayerRef } from "./common.js";

// Costumes & Hub Titles
export type RawCatalogueUnlock = CatalogueUnlock;
export type RawCosmeticDto = {
  id?: string;
  type?: string;
  display_name?: string;
  image_url?: string;
  total_sold?: number;
  unlock?: RawCatalogueUnlock;
  store_offer?: RawStoreOffer;
};
export type RawListResponseCosmeticDto = {
  data: RawCosmeticDto[];
  pagination: RawPagination;
};

export type RawStoreOffer = {
  name?: string;
  retail_product_id?: string;
  contents?: RawContent[];
};
export type RawContent = {
  type?: string;
  id?: string;
};

// HotDrops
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
