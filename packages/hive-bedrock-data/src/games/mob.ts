import { IMAGE_CDN } from "../api.js";
import type { GameInformation } from "../types/games.js";

export default {
  id: "mob",
  short_name: "MOB",
  name: "Mob Game",

  statistics: false,
  discontinued: true,

  description:
    "Become iconic Minecraft mobs and inherit their unique characteristics! Each mob comes with its own special abilities, movement speed, and more.",
  icon_url: `${IMAGE_CDN}/icons/hub/games/mob.png`,
  colour: "#035a61",

  levelling: {
    max_level: 20,
    increment: 100,
    cap: null,
  },
} satisfies GameInformation<"mob">;
