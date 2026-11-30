import type { CatalogueUnlockUppercase } from "@/types/catalogue.js";

export type APICatalogueItem = {
  UUID: string;
  display: string;
  total_sold?: number;
  unlock_data: CatalogueUnlockUppercase;
};
export type APICatalogueItems = APICatalogueItem[];
