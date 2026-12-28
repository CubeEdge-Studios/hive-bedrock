import type {
  RawEntitlementDto,
  RawOwnedCosmeticDto,
  RawWisthlistEntryDto,
} from "./api/inventory.js";

// Player Cosmetics
export type OwnedCosmeticDto = Omit<RawOwnedCosmeticDto, "edition"> & {
  edition?: Edition;
};

export type Edition = {
  number: number;
  total: number;
};

// Player Entitlements
export type EntitlementDto = RawEntitlementDto;

// Player Wishlist
export type WishlistEntryDto = RawWisthlistEntryDto;
