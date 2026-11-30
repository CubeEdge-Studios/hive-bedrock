import type { CatalogueUnlockUppercase } from "@/types/catalogue.js";

export type APIStoreOffer = {
  name: string;
  retailProductID: string;
  contents: {
    type: string;
    UUID: string | null;
  }[];
};

export type APICatalogueItem = {
  UUID: string;
  display: string;
  total_sold?: number;
  unlock_data: CatalogueUnlockUppercase;
};

export type APICatalogueItems = APICatalogueItem[];

export type APIEditionHolder = {
  edition: number;
  UUID: string;
};

export type APIEditionHolders = APIEditionHolder[];

export type APIEditionDrop = {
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

export type APIEditionDrops = APIEditionDrop[];
