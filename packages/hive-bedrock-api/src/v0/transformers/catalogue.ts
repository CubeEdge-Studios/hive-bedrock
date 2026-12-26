import type { CatalogueUnlockUppercase } from "@/shared/types/api/catalogue.js";
import type { RawCatalogueItem } from "../types/api/catalogue.js";
import type { CatalogueItem } from "../types/catalogue.js";

export function transformCatalogueItem(raw: RawCatalogueItem): CatalogueItem {
  return {
    UUID: raw.UUID,
    display: raw.display,
    unlock_data: transformCatalogueUnlock(raw.unlock_data),
  };
}

export function transformCatalogueUnlock(raw: CatalogueUnlockUppercase): CatalogueUnlockUppercase {
  return raw;
}
