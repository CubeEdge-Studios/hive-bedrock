import { IMAGE_CDN } from "../api.js";
import type { GameInformation } from "../types/games.js";

export default {
  id: "gi",
  short_name: "GI",
  name: "Ghost Invasion",

  statistics: false,
  discontinued: true,

  description:
    "As a human defend yourself from the spooky ghosts. As a ghost, try to infect all humans before the time runs out!",
  icon_url: `${IMAGE_CDN}/icons/hub/games/gi.png`,
  colour: "#88a2bc",

  levelling: {
    max_level: 20,
    increment: 100,
    cap: null,
  },
} satisfies GameInformation<"gi">;
