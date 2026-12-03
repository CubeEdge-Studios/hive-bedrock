import { IMAGE_CDN } from "../api.js";
import type { GameInformation } from "../types/games.js";

export default {
  id: "build",
  short_name: "BUILD",
  name: "Build Battle",

  statistics: true,

  description: "Battle it out to create the best build for a randomly chosen theme.",
  icon_url: `${IMAGE_CDN}/icons/hub/games/build.png`,
  colour: "#ae4009",

  levelling: {
    max_level: 30,
    increment: 100,
    cap: null,
  },
} satisfies GameInformation<"build">;
