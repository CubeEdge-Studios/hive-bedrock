import { Game } from "@/shared/enums.js";
import type { RawGameStatistics } from "../types/api/statistics.js";
import type { GameStatistics } from "../types/statistics.js";

export const gameTransformers: {
  [G in Game]: (raw: RawGameStatistics<G>) => GameStatistics<G> | null;
} = {
  [Game.BedWars]: (raw) =>
    raw.played
      ? {
          ...raw,
          game_id: Game.BedWars,
        }
      : null,
  [Game.BlockDrop]: (raw) =>
    raw.played
      ? {
          ...raw,
          game_id: Game.BlockDrop,
        }
      : null,
  [Game.BlockParty]: (raw) =>
    raw.played
      ? {
          ...raw,
          game_id: Game.BlockParty,
        }
      : null,
  [Game.BuildBattle]: (raw) =>
    raw.played
      ? {
          ...raw,
          game_id: Game.BuildBattle,
        }
      : null,
  [Game.CaptureTheFlag]: (raw) =>
    raw.played
      ? {
          ...raw,
          game_id: Game.CaptureTheFlag,
        }
      : null,
  [Game.DeathRun]: (raw) =>
    raw.played
      ? {
          ...raw,
          game_id: Game.DeathRun,
        }
      : null,
  [Game.Gravity]: (raw) =>
    raw.played
      ? {
          ...raw,
          game_id: Game.Gravity,
        }
      : null,
  [Game.GroundWars]: (raw) =>
    raw.played
      ? {
          ...raw,
          game_id: Game.GroundWars,
        }
      : null,
  [Game.HideAndSeek]: (raw) =>
    raw.played
      ? {
          ...raw,
          game_id: Game.HideAndSeek,
        }
      : null,
  [Game.MurderMystery]: (raw) =>
    raw.played
      ? {
          ...raw,
          game_id: Game.MurderMystery,
        }
      : null,
  [Game.ParkourWorlds]: (raw) =>
    raw.parkours
      ? {
          ...raw,
          game_id: Game.ParkourWorlds,
        }
      : null,
  [Game.SkyWars]: (raw) =>
    raw.played
      ? {
          ...raw,
          game_id: Game.SkyWars,
        }
      : null,
  [Game.SkyWarsClassic]: (raw) =>
    raw.played
      ? {
          ...raw,
          game_id: Game.SkyWarsClassic,
        }
      : null,
  [Game.SkyWarsKits]: (raw) =>
    raw.played
      ? {
          ...raw,
          game_id: Game.SkyWarsKits,
        }
      : null,
  [Game.SurvivalGames]: (raw) =>
    raw.played
      ? {
          ...raw,
          game_id: Game.SurvivalGames,
        }
      : null,
  [Game.TheBridge]: (raw) =>
    raw.played
      ? {
          ...raw,
          game_id: Game.TheBridge,
        }
      : null,
  [Game.TreasureWars]: (raw) =>
    raw.played
      ? {
          ...raw,
          game_id: Game.TreasureWars,
        }
      : null,
};
