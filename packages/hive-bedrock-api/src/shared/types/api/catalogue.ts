export type CatalogueUnlockType =
  | "store_purchase"
  | "quest_points"
  | "game_level"
  | "bundle_purchase"
  | "special_event"
  | "achievement"
  | "game_purchase"
  | "legacy";

export type CatalogueUnlock = {
  active: boolean;
} & (
  | CatalogueUnlockLegacy
  | CatalogueUnlockStorePurchase
  | CatalogueUnlockQuestPoints
  | CatalogueUnlockAchievement
  | CatalogueUnlockGameLevel
  | CatalogueUnlockBundlePurchase
  | CatalogueUnlockGamePurchase
  | CatalogueUnlockSpecialEvent
);
export type CatalogueUnlockLegacy = {
  type: "legacy";
  metadata: {
    originalUnlockType: string;
    description?: string;
    lastAvailable?: string;
  } & { [key: string]: unknown };
};
export type CatalogueUnlockStorePurchase = {
  type: "store_purchase";
  store_offer: {
    name: string;
    retailProductID: string;
    contents: {
      type: string;
      UUID: string;
    }[];
  };
};
export type CatalogueUnlockQuestPoints = {
  type: "quest_points";
  metadata: {
    questPoints: number;
  };
};
export type CatalogueUnlockAchievement = {
  type: "achievement";
  metadata: {
    requirement?: string;
    description?: string;
  };
};
export type CatalogueUnlockGameLevel = {
  type: "game_level";
  metadata: {
    game: string;
    level: number;
    additionalRequirement?: string;
  };
};
export type CatalogueUnlockBundlePurchase = {
  type: "bundle_purchase";
  metadata: {
    bundleId: string;
  };
};
export type CatalogueUnlockGamePurchase = {
  type: "game_purchase";
  metadata: {
    description: string;
  };
};
export type CatalogueUnlockSpecialEvent = {
  type: "special_event";
  metadata: {
    game?: string;
    description: string;
  };
};

type ToUppercase<T> = T extends { type: infer U extends string }
  ? Omit<T, "type"> & { type: Uppercase<U> }
  : never;

export type CatalogueUnlockUppercaseType = ToUppercase<CatalogueUnlockType>;
export type CatalogueUnlockUppercase = ToUppercase<CatalogueUnlock>;
