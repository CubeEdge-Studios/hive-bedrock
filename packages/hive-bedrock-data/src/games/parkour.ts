import { IMAGE_CDN } from "../api.js";
import type { GameInformation } from "../types/games.js";

export default {
  id: "parkour",
  short_name: "PARKOUR",
  name: "Parkour Worlds",

  statistics: true,

  description: "An epic hub filled with fun parkours! Collect stars to unlock new worlds.",
  icon_url: `${IMAGE_CDN}/icons/hub/games/hub-parkour.png`,
  colour: "#66d4e8",

  levelling: null,
} satisfies GameInformation<"parkour">;
