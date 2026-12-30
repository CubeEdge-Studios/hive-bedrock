import type { CatalogueUnlockUppercase } from "@/shared/types/api/catalogue.js";

// Costumes & Hub Titles
export type RawCatalogueUnlock = CatalogueUnlockUppercase;

export type RawCatalogueItem = {
  UUID: string;
  display: string;
  unlock_data: RawCatalogueUnlock;
};

// HotDrops
export type RawEditionHolder = {
  edition: number;
  UUID: string;
};

export type RawEditionDrop = {
  UUID: string;
  name: string | null;
  type: string | null;
  total_sold: number;
  windows: {
    from: number | null;
    to: number | null;
    stock: number;
  }[];
};
