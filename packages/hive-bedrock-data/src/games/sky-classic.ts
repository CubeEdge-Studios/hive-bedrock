import { IMAGE_CDN } from "../api.js";
import type { GameInformation } from "../types/games.js";

export default {
  id: "sky-classic",
  short_name: "SKY-CLASSIC",
  name: "SkyWars Classic",

  statistics: true,
  discontinued: true,
  variant: "sky",

  description: "No lucky ores. Loot chests to collect items.",
  icon_url: `${IMAGE_CDN}/icons/hub/games/sky.png`,
  colour: "#d6654d",

  levelling: {
    max_level: 100,
    increment: 150,
    cap: 52,
  },
} satisfies GameInformation<"sky-classic">;
