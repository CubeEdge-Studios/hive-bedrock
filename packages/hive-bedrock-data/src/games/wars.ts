import { IMAGE_CDN } from "../api.js";
import type { GameInformation } from "../types/games.js";

export default {
  id: "wars",
  short_name: "WARS",
  name: "Treasure Wars",

  statistics: true,
  discontinued: true,

  description:
    "Bedwars with treasure, Treasures grant infinite respawns. Protect your treasure and destroy others.",
  icon_url: `${IMAGE_CDN}/icons/hub/games/wars.png`,
  colour: "#ffc626",

  levelling: {
    max_level: 100,
    increment: 150,
    cap: 52,
  },
} satisfies GameInformation<"wars">;
