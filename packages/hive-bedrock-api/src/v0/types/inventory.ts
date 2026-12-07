import type {
  RawAvatar,
  RawBackbling,
  RawCombinedStatTrackHubTitle,
  RawCostume,
  RawHat,
  RawHubTitle,
  RawMount,
  RawPet,
  RawSimpleHubTitle,
  RawStatTrack,
  RawStatTrackHubTitle,
  RawWishlistEntry,
} from "./api/inventory.js";

/** Player Cosmetics */
export type SimpleHubTitle = RawSimpleHubTitle;
export type StatTrack = RawStatTrack;
export type StatTrackHubTitle = RawStatTrackHubTitle;
export type CombinedStatTrackHubTitle = RawCombinedStatTrackHubTitle;
export type HubTitle = RawHubTitle;

export type Avatar = Omit<RawAvatar, "url"> & { icon: string };
export type Costume = Omit<RawCostume, "render"> & { icon: string | null };
export type Hat = RawHat;
export type Backbling = RawBackbling;
export type Pet = RawPet & { icon: string };
export type Mount = RawMount & { icon: string };

/** Player Wishlist */
export type WishlistEntry = Omit<RawWishlistEntry, "UUID" | "added"> & {
  uuid: string;
  added: string;
};
