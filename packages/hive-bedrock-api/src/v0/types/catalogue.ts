import type { RawCatalogueItem, RawEditionDrop, RawEditionHolder } from "./api/catalogue.js";

/** Costumes & Hub Titles */
export type CatalogueItem = Omit<RawCatalogueItem, "UUID"> & { uuid: string };

/** HotDrops */
export type EditionHolder = Omit<RawEditionHolder, "UUID"> & { uuid: string };
export type EditionDrop = Omit<RawEditionDrop, "UUID"> & { uuid: string };
