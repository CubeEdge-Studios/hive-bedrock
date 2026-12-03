import { IMAGE_CDN } from "../api.js";
import type { GameInformation } from "../types/games.js";

export default {
  id: "ground",
  short_name: "GROUND",
  name: "Ground Wars",

  statistics: true,

  description: "Fight for territory control. each kill grants more territory.",
  icon_url: `${IMAGE_CDN}/icons/hub/games/ground.png`,
  colour: "#e47226",

  levelling: {
    max_level: 20,
    increment: 150,
    cap: null,
  },
} satisfies GameInformation<"ground">;
