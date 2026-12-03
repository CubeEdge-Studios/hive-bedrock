import { IMAGE_CDN } from "../api.js";
import type { GameInformation } from "../types/games.js";

export default {
  id: "dr",
  short_name: "DR",
  name: "Deathrun",

  statistics: true,

  description: "Race through parkour maps, avoiding the obstacles being activated by deaths.",
  icon_url: `${IMAGE_CDN}/icons/hub/games/dr.png`,
  colour: "#dac4a2",

  levelling: {
    max_level: 75,
    increment: 200,
    cap: 42,
  },
} satisfies GameInformation<"dr">;
