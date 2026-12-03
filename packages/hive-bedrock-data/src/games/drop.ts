import { IMAGE_CDN } from "../api.js";
import type { GameInformation } from "../types/games.js";

export default {
  id: "drop",
  short_name: "DROP",
  name: "Block Drop",

  statistics: true,

  description: "Competitive parkour. Be the last player standing in a disintegrating arena.",
  icon_url: `${IMAGE_CDN}/icons/hub/games/drop.png`,
  colour: "#116a2e",

  levelling: {
    max_level: 25,
    increment: 150,
    cap: 22,
  },
} satisfies GameInformation<"drop">;
