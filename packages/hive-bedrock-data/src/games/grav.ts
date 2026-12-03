import { IMAGE_CDN } from "../api.js";
import type { GameInformation } from "../types/games.js";

export default {
  id: "grav",
  short_name: "GRAV",
  name: "Gravity",

  statistics: true,

  description: "The ultimate movement challenge! Can you fall to the bottom safely?",
  icon_url: `${IMAGE_CDN}/icons/hub/games/grav.png`,
  colour: "#3D9BA4",

  levelling: {
    max_level: 25,
    increment: 150,
    cap: null,
  },
} satisfies GameInformation<"grav">;
