import type { CatalogueUnlock } from "@/shared/types/api/catalogue.js";
import type { RawPagination } from "./common.js";

export type RawCosmeticDto = {
  id?: string;
  type?: string;
  display_name?: string;
  image_url?: string;
  total_sold?: number;
  unlock?: CatalogueUnlock;
  store_offer?: RawStoreOffer;
};
export type RawListResponseCosmeticDto = {
  data?: RawCosmeticDto[];
  pagination?: RawPagination;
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
