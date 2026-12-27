import type { CatalogueUnlockUppercase } from "@/shared/types/api/catalogue.js";
import type { RawCatalogueItem, RawEditionDrop, RawEditionHolder } from "../types/api/catalogue.js";
import type { CatalogueItem, EditionDrop, EditionHolder } from "../types/catalogue.js";

// Costumes & Hub Titles
export function transformCatalogueItem(raw: RawCatalogueItem): CatalogueItem {
  return {
    uuid: raw.UUID,
    display: raw.display,
    unlock_data: transformCatalogueUnlock(raw.unlock_data),
  };
}

export function transformCatalogueUnlock(raw: CatalogueUnlockUppercase): CatalogueUnlockUppercase {
  return raw;
}

// HotDrops
export function transformEditionHolder(raw: RawEditionHolder): EditionHolder {
  return {
    uuid: raw.UUID,
    edition: raw.edition,
  };
}

export function transformEditionDrop(raw: RawEditionDrop): EditionDrop {
  return {
    uuid: raw.UUID,
    name: raw.name,
    type: raw.type,
    total_sold: raw.total_sold,
    windows: raw.windows.map((window) => ({
      from: window.from ?? null,
      to: window.to ?? null,
      stock: window.stock,
    })),
  };
}
