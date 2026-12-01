import type { CatalogueUnlock } from "@/types/catalogue.js";
import type { APIPagination } from "./common.js";

export type APICosmeticDto = {
  id?: string;
  type?: string;
  display_name?: string;
  image_url?: string;
  total_sold?: number;
  unlock?: CatalogueUnlock;
  store_offer?: APIStoreOffer;
};
export type APIListResponseCosmeticDto = {
  data?: APICosmeticDto[];
  pagination?: APIPagination;
};

export type APIStoreOffer = {
  name?: string;
  retail_product_id?: string;
  contents?: APIContent[];
};
export type APIContent = {
  type?: string;
  id?: string;
};
