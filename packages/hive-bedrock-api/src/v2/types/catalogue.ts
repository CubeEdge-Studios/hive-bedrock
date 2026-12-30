import type {
  RawCatalogueUnlock,
  RawContent,
  RawCosmeticDto,
  RawEditionDropDto,
  RawEditionHolderDto,
  RawStoreOffer,
  RawWindow,
} from "./api/catalogue.js";
import type { PlayerRef } from "./common.js";

// Costumes & Hub Titles
export type CatalogueUnlock = RawCatalogueUnlock;

export type CosmeticDto = Omit<RawCosmeticDto, "store_offer"> & {
  store_offer?: StoreOffer;
};

export type StoreOffer = Omit<RawStoreOffer, "contents"> & {
  contents: Content[];
};

export type Content = RawContent;

// HotDrops
export type EditionHolderDto = Omit<RawEditionHolderDto, "player"> & {
  player: PlayerRef;
};

export type EditionDropDto = Omit<RawEditionDropDto, "windows"> & {
  windows: Window[];
};

export type Window = RawWindow;
