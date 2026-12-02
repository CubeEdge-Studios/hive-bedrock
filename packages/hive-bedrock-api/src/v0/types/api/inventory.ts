import type { Game } from "hive-bedrock-data";

/** Player Cosmetics */
export type RawSimpleHubTitle = {
  display: string;
};
export type RawStatTrack = {
  game: Game;
  placeholder: string;
} & (
  | { key: string }
  | ({
      keys: [string, string];
    } & (
      | {
          operation: "divide";
          style: "percent" | "dot";
        }
      | {
          operation: "add";
        }
      | {
          operation: "subtract";
        }
    ))
);
export type RawStatTrackHubTitle = RawSimpleHubTitle & {
  special_type: "stat_track";
  stat_track: RawStatTrack[];
};
export type RawCombinedStatTrackHubTitle = RawSimpleHubTitle & {
  special_type: "combined_stat_track";
};
export type RawHubTitle = RawSimpleHubTitle | RawStatTrackHubTitle | RawCombinedStatTrackHubTitle;

export type RawAvatar = {
  url: string;
  name: string;
};
export type RawCostume = {
  name: string;
  render: string | null;
};
export type RawHat = {
  name: string;
  icon: string;
  rarity: string;
  render: string | null;
};
export type RawBackbling = {
  name: string;
  icon: string;
  rarity: string;
  render: string | null;
};
export type RawPet = {
  name: string;
  nickname: string | null;
  render: string | null;
};
export type RawMount = {
  name: string;
  render: string | null;
};

/** Player Wishlist */
export type RawWishlistEntry = {
  UUID: string;
  added: number;

  name: string | null;
  type: string | null;

  retail_product_id: string | null;
  minecoin_price: number | null;
  keyart: string | null;
};

/** HotDrops */
export type RawEditionHolder = {
  edition: number;
  UUID: string;
};
export type RawEditionHolders = RawEditionHolder[];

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
export type RawEditionDrops = RawEditionDrop[];
