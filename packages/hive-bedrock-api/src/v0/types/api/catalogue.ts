import type { CatalogueUnlockUppercase } from "@/shared/types/api/catalogue.js";

export type RawCatalogueItem = {
  UUID: string;
  display: string;
  unlock_data: CatalogueUnlockUppercase;
};
