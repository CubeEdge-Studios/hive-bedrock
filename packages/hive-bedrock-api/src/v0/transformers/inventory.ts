import { getMountIconUrl, getPetIconUrl } from "@/shared/util.js";
import type { RawEditionDrop, RawEditionHolder } from "../types/api/catalogue.js";
import type {
  RawAvatar,
  RawBackbling,
  RawCostume,
  RawHat,
  RawHubTitle,
  RawMount,
  RawPet,
  RawWishlistEntry,
} from "../types/api/inventory.js";
import type { EditionDrop, EditionHolder } from "../types/catalogue.js";
import type {
  Avatar,
  Backbling,
  Costume,
  Hat,
  HubTitle,
  Mount,
  Pet,
  WishlistEntry,
} from "../types/inventory.js";

/** Player Cosmetics */
export function transformHubTitle(raw: RawHubTitle): HubTitle {
  if ("special_type" in raw) {
    if (raw.special_type === "stat_track")
      return {
        display: raw.display,
        special_type: "stat_track",
        stat_track: raw.stat_track.map((st) => ({
          ...st,
          game: st.game,
          placeholder: st.placeholder,
        })),
      };

    if (raw.special_type === "combined_stat_track")
      return {
        display: raw.display,
        special_type: "combined_stat_track",
      };
  }

  return {
    ...raw,
    display: raw.display,
  };
}
export function transformAvatar(raw: RawAvatar): Avatar {
  return {
    name: raw.name,
    icon: raw.url,
  };
}
export function transformCostume(raw: RawCostume): Costume {
  return {
    name: raw.name,
    icon: raw.render ?? null,
  };
}
export function transformHat(raw: RawHat): Hat {
  return {
    name: raw.name,
    icon: raw.icon,
    rarity: raw.rarity,
    render: raw.render ?? null,
  };
}
export function transformBackbling(raw: RawBackbling): Backbling {
  return {
    name: raw.name,
    icon: raw.icon,
    rarity: raw.rarity,
    render: raw.render ?? null,
  };
}
export function transformPet(raw: RawPet): Pet {
  return {
    name: raw.name,
    nickname: raw.nickname ?? null,
    icon: getPetIconUrl(raw.name),
    render: raw.render ?? null,
  };
}
export function transformMount(raw: RawMount): Mount {
  return {
    name: raw.name,
    icon: getMountIconUrl(raw.name),
    render: raw.render ?? null,
  };
}

/** Player Wishlist */
export function transformWishlistEntry(raw: RawWishlistEntry): WishlistEntry {
  return {
    uuid: raw.UUID,
    added: new Date(raw.added * 1000).toISOString(),

    name: raw.name,
    type: raw.type,

    retail_product_id: raw.retail_product_id ?? null,
    minecoin_price: raw.minecoin_price ?? null,
    keyart: raw.keyart ?? null,
  };
}

/** HotDrops */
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
