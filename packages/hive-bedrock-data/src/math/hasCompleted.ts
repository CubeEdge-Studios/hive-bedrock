import { Games, type GamesKey } from "../games/index.js";
import calculateLevelFromXP from "./calculateLevelFromXP.js";

export default function hasCompleted(xp: number, game_id: GamesKey): boolean {
  const metadata = Games[game_id];
  if (!metadata?.levelling) return false;

  const level = calculateLevelFromXP(xp, game_id);
  if (level === null) return false;
  if (level >= metadata.levelling.max_level) return true;
  return false;
}
