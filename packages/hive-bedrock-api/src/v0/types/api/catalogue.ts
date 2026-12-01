import type { CatalogueUnlockUppercase } from "@/shared/types/api/catalogue.js";

export type RawCatalogueItem = {
  UUID: string;
  display: string;
  total_sold?: number;
  unlock_data: CatalogueUnlockUppercase;
};
export type RawCatalogueItems = RawCatalogueItem[];
