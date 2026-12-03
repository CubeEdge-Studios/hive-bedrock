import type { GameInformation } from "../types/games.js";
import bed from "./bed.js";
import bridge from "./bridge.js";
import build from "./build.js";
import ctf from "./ctf.js";
import dr from "./dr.js";
import drop from "./drop.js";
import gi from "./gi.js";
import grav from "./grav.js";
import ground from "./ground.js";
import hide from "./hide.js";
import mob from "./mob.js";
import murder from "./murder.js";
import parkour from "./parkour.js";
import party from "./party.js";
import sg from "./sg.js";
import sky from "./sky.js";
import skyClassic from "./sky-classic.js";
import skyKits from "./sky-kits.js";
import wars from "./wars.js";

type GameInformationMap<K extends string = string> = {
  [P in K]: GameInformation<P>;
};

function defineGames<K extends string>(games: GameInformationMap<K>) {
  return games;
}

export const Games = defineGames({
  drop,
  party,
  ctf,
  dr,
  grav,
  ground,
  hide,
  build,
  murder,
  sky,
  "sky-classic": skyClassic,
  "sky-kits": skyKits,
  sg,
  bridge,
  wars,
  bed,
  parkour,
  mob,
  gi,
});
export type GamesKey = keyof typeof Games;
