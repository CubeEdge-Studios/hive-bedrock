import type {
  RawEdition,
  RawEntitlementDto,
  RawOwnedCosmeticDto,
  RawWisthlistEntryDto,
} from "../types/api/inventory.js";
import type {
  Edition,
  EntitlementDto,
  OwnedCosmeticDto,
  WishlistEntryDto,
} from "../types/inventory.js";

// Player Cosmetics
export function transformOwnedCosmeticDto(raw: RawOwnedCosmeticDto): OwnedCosmeticDto {
  return {
    id: raw.id,
    type: raw.type,
    display_name: raw.display_name,
    image_url: raw.image_url,
    equipped: raw.equipped,
    render_url: raw.render_url,
    edition: raw.edition ? transformEdition(raw.edition) : undefined,
  };
}

export function transformEdition(raw: RawEdition): Edition {
  return {
    number: raw.number,
    total: raw.total,
  };
}

// Player Entitlements
export function transformEntitlementDto(raw: RawEntitlementDto): EntitlementDto {
  return {
    id: raw.id,
    type: raw.type,
    display_name: raw.display_name ?? null,
    known: raw.known,
    render_url: raw.render_url ?? null,
  };
}

// Player Wishlist
export function transformWishlistEntryDto(raw: RawWisthlistEntryDto): WishlistEntryDto {
  return {
    id: raw.id,
    type: raw.type,
    display_name: raw.display_name,
    added_at: raw.added_at,
    retail_product_id: raw.retail_product_id,
    minecoin_price: raw.minecoin_price,
    keyart_url: raw.keyart_url,
  };
}
