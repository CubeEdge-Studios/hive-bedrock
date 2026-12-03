import { IMAGE_CDN } from "../api.js";
import type { GameInformation } from "../types/games.js";

export default {
  id: "sky-kits",
  short_name: "SKY-KITS",
  name: "SkyWars Kits",

  statistics: true,
  discontinued: true,
  variant: "sky",

  description: "Choose between a variety of kits to fight with in SkyWars.",
  icon_url: `${IMAGE_CDN}/icons/hub/games/sky-kits.png`,
  colour: "#d6654d",

  levelling: {
    max_level: 100,
    increment: 150,
    cap: 52,
  },
} satisfies GameInformation<"sky-kits">;
