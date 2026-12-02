import { getMountIconUrl, getPetIconUrl } from "@/shared/util.js";
import type {
  RawAvatar,
  RawBackbling,
  RawCostume,
  RawHat,
  RawHubTitle,
  RawMount,
  RawPet,
} from "../types/api/inventory.js";
import type { Avatar, Backbling, Costume, Hat, HubTitle, Mount, Pet } from "../types/inventory.js";

export function transformHubTitle(raw: RawHubTitle): HubTitle {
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
