/** Player Cosmetics */
export type APIHubTitle = {
  display: string;
};
export type APIAvatar = {
  url: string;
  name: string;
};
export type APICostume = {
  name: string;
  render: string | null;
};
export type APIHat = {
  name: string;
  icon: string;
  rarity: string;
  render: string | null;
};
export type APIBackbling = {
  name: string;
  icon: string;
  rarity: string;
  render: string | null;
};
export type APIPet = {
  name: string;
  nickname: string | null;
  render: string | null;
};
export type APIMount = {
  name: string;
  render: string | null;
};

/** Player Wishlist */
export type APIWishlistEntry = {
  UUID: string;
  added: number;

  name: string | null;
  type: string | null;

  retail_product_id: string | null;
  minecoin_price: number | null;
  keyart: string | null;
};

/** HotDrops */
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
