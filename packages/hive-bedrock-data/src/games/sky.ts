import { IMAGE_CDN } from "../api.js";
import type { GameInformation } from "../types/games.js";

export default {
  id: "sky",
  short_name: "SKY",
  name: "SkyWars",

  statistics: true,

  description: "Loot chests and mine ores to gain items, then fight! Last team standing wins.",
  icon_url: `${IMAGE_CDN}/icons/hub/games/sky.png`,
  colour: "#d6654d",

  levelling: {
    max_level: 100,
    increment: 150,
    cap: 52,
    max_prestige: 5,
  },
} satisfies GameInformation<"sky">;
