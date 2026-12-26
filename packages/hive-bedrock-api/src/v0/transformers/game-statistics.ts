import { Game } from "@/shared/enums.js";
import { parkourWorldCourses } from "@/shared/parkours.js";
import type {
  ParkourCourse,
  ParkourWorld,
  TheBridgeSoloStatistics,
} from "@/shared/types/api/statistics.js";
import type { RawGameStatistics } from "../types/api/statistics.js";
import type { GameStatistics } from "../types/statistics.js";

export const gameTransformers: {
  [G in Game]: (raw: RawGameStatistics<G>) => GameStatistics<G> | null;
} = {
  [Game.BedWars]: (raw) =>
    raw.played
      ? {
          xp: raw.xp ?? 0,
          played: raw.played ?? 0,
          victories: raw.victories ?? 0,
          final_kills: raw.final_kills ?? 0,
          kills: raw.kills ?? 0,
          beds_destroyed: raw.beds_destroyed ?? 0,
          deaths: raw.deaths ?? 0,
          prestige: raw.prestige ?? 0,
          game_id: Game.BedWars,
        }
      : null,
  [Game.BlockDrop]: (raw) =>
    raw.played
      ? {
          xp: raw.xp ?? 0,
          played: raw.played ?? 0,
          victories: raw.victories ?? 0,
          blocks_destroyed: raw.blocks_destroyed ?? 0,
          powerups_collected: raw.powerups_collected ?? 0,
          vaults_used: raw.vaults_used ?? 0,
          deaths: raw.deaths ?? 0,
          game_id: Game.BlockDrop,
        }
      : null,
  [Game.BlockParty]: (raw) =>
    raw.played
      ? {
          xp: raw.xp ?? 0,
          played: raw.played ?? 0,
          victories: raw.victories ?? 0,
          powerups_collected: raw.powerups_collected ?? 0,
          rounds_survived: raw.rounds_survived ?? 0,
          game_id: Game.BlockParty,
        }
      : null,
  [Game.BuildBattle]: (raw) =>
    raw.played
      ? {
          xp: raw.xp ?? 0,
          played: raw.played ?? 0,
          victories: raw.victories ?? 0,
          rating_meh_received: raw.rating_meh_received ?? 0,
          rating_okay_received: raw.rating_okay_received ?? 0,
          rating_good_received: raw.rating_good_received ?? 0,
          rating_great_received: raw.rating_great_received ?? 0,
          rating_love_received: raw.rating_love_received ?? 0,
          game_id: Game.BuildBattle,
        }
      : null,
  [Game.CaptureTheFlag]: (raw) =>
    raw.played
      ? {
          xp: raw.xp ?? 0,
          played: raw.played ?? 0,
          victories: raw.victories ?? 0,
          kills: raw.kills ?? 0,
          deaths: raw.deaths ?? 0,
          assists: raw.assists ?? 0,
          flags_captured: raw.flags_captured ?? 0,
          flags_returned: raw.flags_returned ?? 0,
          game_id: Game.CaptureTheFlag,
        }
      : null,
  [Game.DeathRun]: (raw) =>
    raw.played
      ? {
          xp: raw.xp ?? 0,
          played: raw.played ?? 0,
          victories: raw.victories ?? 0,
          kills: raw.kills ?? 0,
          deaths: raw.deaths ?? 0,
          checkpoints: raw.checkpoints ?? 0,
          activated: raw.activated ?? 0,
          game_id: Game.DeathRun,
        }
      : null,
  [Game.Gravity]: (raw) =>
    raw.played
      ? {
          xp: raw.xp ?? 0,
          played: raw.played ?? 0,
          victories: raw.victories ?? 0,
          deaths: raw.deaths ?? 0,
          maps_completed: raw.maps_completed ?? 0,
          maps_completed_without_dying: raw.maps_completed_without_dying ?? 0,
          game_id: Game.Gravity,
        }
      : null,
  [Game.GroundWars]: (raw) =>
    raw.played
      ? {
          xp: raw.xp ?? 0,
          played: raw.played ?? 0,
          victories: raw.victories ?? 0,
          kills: raw.kills ?? 0,
          deaths: raw.deaths ?? 0,
          blocks_placed: raw.blocks_placed ?? 0,
          blocks_destroyed: raw.blocks_destroyed ?? 0,
          projectiles_fired: raw.projectiles_fired ?? 0,
          game_id: Game.GroundWars,
        }
      : null,
  [Game.HideAndSeek]: (raw) =>
    raw.played
      ? {
          xp: raw.xp ?? 0,
          played: raw.played ?? 0,
          victories: raw.victories ?? 0,
          hider_kills: raw.hider_kills ?? 0,
          seeker_kills: raw.seeker_kills ?? 0,
          deaths: raw.deaths ?? 0,
          taunts: raw.taunts ?? 0,
          game_id: Game.HideAndSeek,
        }
      : null,
  [Game.MurderMystery]: (raw) =>
    raw.played
      ? {
          xp: raw.xp ?? 0,
          played: raw.played ?? 0,
          victories: raw.victories ?? 0,
          murders: raw.murders ?? 0,
          murderer_eliminations: raw.murderer_eliminations ?? 0,
          deaths: raw.deaths ?? 0,
          coins: raw.coins ?? 0,
          prestige: raw.prestige ?? 0,
          bux: raw.bux ?? 0,
          game_id: Game.MurderMystery,
        }
      : null,
  [Game.ParkourWorlds]: (raw) =>
    raw.parkours
      ? {
          parkours: {
            total_stars: raw.parkours.total_stars,
            City: transformParkourWorld("City", raw.parkours.City),
            Jungle: transformParkourWorld("Jungle", raw.parkours.Jungle),
            Rooftops: transformParkourWorld("Rooftops", raw.parkours.Rooftops),
            Volcano: transformParkourWorld("Volcano", raw.parkours.Volcano),
          } as GameStatistics<Game.ParkourWorlds>["parkours"],
          game_id: Game.ParkourWorlds,
        }
      : null,
  [Game.SkyWars]: (raw) =>
    raw.played
      ? {
          xp: raw.xp ?? 0,
          played: raw.played ?? 0,
          victories: raw.victories ?? 0,
          kills: raw.kills ?? 0,
          final_kills: raw.final_kills ?? 0,
          deaths: raw.deaths ?? 0,
          mystery_chests_destroyed: raw.mystery_chests_destroyed ?? 0,
          ores_mined: raw.ores_mined ?? 0,
          spells_used: raw.spells_used ?? 0,
          prestige: raw.prestige ?? 0,
          game_id: Game.SkyWars,
        }
      : null,
  [Game.SkyWarsClassic]: (raw) =>
    raw.played
      ? {
          xp: raw.xp ?? 0,
          played: raw.played ?? 0,
          victories: raw.victories ?? 0,
          kills: raw.kills ?? 0,
          deaths: raw.deaths ?? 0,
          selected_kit: raw.selected_kit,
          game_id: Game.SkyWarsClassic,
        }
      : null,
  [Game.SkyWarsKits]: (raw) =>
    raw.played
      ? {
          xp: raw.xp ?? 0,
          played: raw.played ?? 0,
          victories: raw.victories ?? 0,
          kills: raw.kills ?? 0,
          deaths: raw.deaths ?? 0,
          mystery_chests_destroyed: raw.mystery_chests_destroyed ?? 0,
          ores_mined: raw.ores_mined ?? 0,
          spells_used: raw.spells_used ?? 0,
          selected_kit: raw.selected_kit,
          game_id: Game.SkyWarsKits,
        }
      : null,
  [Game.SurvivalGames]: (raw) =>
    raw.played
      ? {
          xp: raw.xp ?? 0,
          played: raw.played ?? 0,
          victories: raw.victories ?? 0,
          kills: raw.kills ?? 0,
          deaths: raw.deaths ?? 0,
          crates: raw.crates ?? 0,
          teleporters_used: raw.teleporters_used ?? 0,
          launchpads_used: raw.launchpads_used ?? 0,
          cows: raw.cows ?? 0,
          flares_used: raw.flares_used ?? 0,
          deathmatches: raw.deathmatches ?? 0,
          game_id: Game.SurvivalGames,
        }
      : null,
  [Game.TheBridge]: (raw) =>
    (raw.played ?? (raw as unknown as TheBridgeSoloStatistics).m_solo_played)
      ? {
          xp: raw.xp ?? 0,
          played: raw.played ?? (raw as unknown as TheBridgeSoloStatistics).m_solo_played ?? 0,
          victories:
            raw.victories ?? (raw as unknown as TheBridgeSoloStatistics).m_solo_victories ?? 0,
          deaths: raw.deaths ?? (raw as unknown as TheBridgeSoloStatistics).m_solo_deaths ?? 0,
          goals: raw.goals ?? (raw as unknown as TheBridgeSoloStatistics).m_solo_goals ?? 0,
          kills: raw.kills ?? (raw as unknown as TheBridgeSoloStatistics).m_solo_kills ?? 0,
          game_id: Game.TheBridge,
        }
      : null,
  [Game.TreasureWars]: (raw) =>
    raw.played
      ? {
          xp: raw.xp ?? 0,
          played: raw.played ?? 0,
          victories: raw.victories ?? 0,
          kills: raw.kills ?? 0,
          deaths: raw.deaths ?? 0,
          final_kills: raw.final_kills ?? 0,
          treasure_destroyed: raw.treasure_destroyed ?? 0,
          prestige: raw.prestige ?? 0,
          game_id: Game.TreasureWars,
        }
      : null,
};

export function transformParkourWorld<K extends string>(
  name: keyof typeof parkourWorldCourses,
  raw: ParkourWorld<K>,
): ParkourWorld<K> {
  const courseNames = parkourWorldCourses[name];

  return {
    ...Object.fromEntries(
      courseNames.map((courseName) => [
        courseName,
        transformParkourCourse(raw[courseName as keyof typeof raw] as ParkourCourse),
      ]),
    ),
    parkour_stars: raw.parkour_stars,
  } as ParkourWorld<K>;
}

export function transformParkourCourse(raw: ParkourCourse): ParkourCourse {
  return {
    best_run_time: raw?.best_run_time ?? null,
    best_checkpoint_times: Array.isArray(raw?.best_checkpoint_times)
      ? {}
      : (raw?.best_checkpoint_times ?? {}),
    collected_stars: raw?.collected_stars ?? [],
    course_stars: raw?.course_stars ?? 0,
  };
}
