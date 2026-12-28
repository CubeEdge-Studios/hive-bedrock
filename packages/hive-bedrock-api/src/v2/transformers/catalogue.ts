import type { CatalogueUnlock } from "@/shared/types/api/catalogue.js";
import type {
  RawCosmeticDto,
  RawEditionDropDto,
  RawEditionHolderDto,
  RawStoreOffer,
} from "../types/api/catalogue.js";
import type {
  CosmeticDto,
  EditionDropDto,
  EditionHolderDto,
  StoreOffer,
} from "../types/catalogue.js";
import { transformPlayerRef } from "./common.js";

// Costumes & Hub Titles
export function transformCosmeticDto(raw: RawCosmeticDto): CosmeticDto {
  return {
    id: raw.id,
    type: raw.type,
    display_name: raw.display_name,
    image_url: raw.image_url,
    total_sold: raw.total_sold,
    unlock: transformCatalogueUnlock(raw.unlock),
    store_offer: transformStoreOffer(raw.store_offer),
  };
}

export function transformCatalogueUnlock(raw?: CatalogueUnlock): CatalogueUnlock | undefined {
  return raw;
}

export function transformStoreOffer(raw?: RawStoreOffer): StoreOffer | undefined {
  if (!raw) return;
  return {
    name: raw.name,
    retail_product_id: raw.retail_product_id,
    contents: (raw.contents ?? []).map((content) => ({
      type: content.type,
      id: content.id,
    })),
  };
}

// HotDrops
export function transformEditionHolderDto(raw: RawEditionHolderDto): EditionHolderDto {
  return {
    number: raw.number,
    player: transformPlayerRef(raw.player),
  };
}

export function transformEditionDropDto(raw: RawEditionDropDto): EditionDropDto {
  return {
    id: raw.id,
    display_name: raw.display_name,
    type: raw.type,
    total: raw.total,
    windows: (raw.windows ?? []).map((window) => ({
      starts_at: window.starts_at,
      ends_at: window.ends_at,
      stock: window.stock,
    })),
  };
}
