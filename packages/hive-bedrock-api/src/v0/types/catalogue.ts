import type { RawCatalogueItem } from "./api/catalogue.js";

export type CatalogueItem = Omit<RawCatalogueItem, "UUID"> & { uuid: string };
