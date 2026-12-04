import { Game } from "@/shared/enums.js";
import { parkourWorldCourses } from "@/shared/parkours.js";
import type { ParkourCourse, ParkourWorld } from "@/shared/types/api/statistics.js";
import type { RawGameStatistics } from "../types/api/statistics.js";
import type { GameStatistics } from "../types/statistics.js";

export const gameTransformers: {
  [G in Game]: (raw: RawGameStatistics<G>) => GameStatistics<G> | null;
} = {
  [Game.BedWars]: (raw) =>
    raw.played
      ? {
          xp: raw.xp,
          played: raw.played,
          victories: raw.victories,
          final_kills: raw.final_kills,
          kills: raw.kills,
          beds_destroyed: raw.beds_destroyed,
          deaths: raw.deaths,
          prestige: raw.prestige,
          game_id: Game.BedWars,
        }
      : null,
  [Game.BlockDrop]: (raw) =>
    raw.played
      ? {
          xp: raw.xp,
          played: raw.played,
          victories: raw.victories,
          blocks_destroyed: raw.blocks_destroyed,
          powerups_collected: raw.powerups_collected,
          vaults_used: raw.vaults_used,
          deaths: raw.deaths,
          game_id: Game.BlockDrop,
        }
      : null,
  [Game.BlockParty]: (raw) =>
    raw.played
      ? {
          xp: raw.xp,
          played: raw.played,
          victories: raw.victories,
          powerups_collected: raw.powerups_collected,
          rounds_survived: raw.rounds_survived,
          game_id: Game.BlockParty,
        }
      : null,
  [Game.BuildBattle]: (raw) =>
    raw.played
      ? {
          xp: raw.xp,
          played: raw.played,
          victories: raw.victories,
          rating_meh_received: raw.rating_meh_received,
          rating_okay_received: raw.rating_okay_received,
          rating_good_received: raw.rating_good_received,
          rating_great_received: raw.rating_great_received,
          rating_love_received: raw.rating_love_received,
          game_id: Game.BuildBattle,
        }
      : null,
  [Game.CaptureTheFlag]: (raw) =>
    raw.played
      ? {
          xp: raw.xp,
          played: raw.played,
          victories: raw.victories,
          kills: raw.kills,
          deaths: raw.deaths,
          assists: raw.assists,
          flags_captured: raw.flags_captured,
          flags_returned: raw.flags_returned,
          game_id: Game.CaptureTheFlag,
        }
      : null,
  [Game.DeathRun]: (raw) =>
    raw.played
      ? {
          xp: raw.xp,
          played: raw.played,
          victories: raw.victories,
          kills: raw.kills,
          deaths: raw.deaths,
          checkpoints: raw.checkpoints,
          activated: raw.activated,
          game_id: Game.DeathRun,
        }
      : null,
  [Game.Gravity]: (raw) =>
    raw.played
      ? {
          xp: raw.xp,
          played: raw.played,
          victories: raw.victories,
          deaths: raw.deaths,
          maps_completed: raw.maps_completed,
          maps_completed_without_dying: raw.maps_completed_without_dying,
          game_id: Game.Gravity,
        }
      : null,
  [Game.GroundWars]: (raw) =>
    raw.played
      ? {
          xp: raw.xp,
          played: raw.played,
          victories: raw.victories,
          kills: raw.kills,
          deaths: raw.deaths,
          blocks_placed: raw.blocks_placed,
          blocks_destroyed: raw.blocks_destroyed,
          projectiles_fired: raw.projectiles_fired,
          game_id: Game.GroundWars,
        }
      : null,
  [Game.HideAndSeek]: (raw) =>
    raw.played
      ? {
          xp: raw.xp,
          played: raw.played,
          victories: raw.victories,
          hider_kills: raw.hider_kills,
          seeker_kills: raw.seeker_kills,
          deaths: raw.deaths,
          taunts: raw.taunts,
          game_id: Game.HideAndSeek,
        }
      : null,
  [Game.MurderMystery]: (raw) =>
    raw.played
      ? {
          xp: raw.xp,
          played: raw.played,
          victories: raw.victories,
          murders: raw.murders,
          murderer_eliminations: raw.murderer_eliminations,
          deaths: raw.deaths,
          coins: raw.coins,
          prestige: raw.prestige,
          bux: raw.bux,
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
          xp: raw.xp,
          played: raw.played,
          victories: raw.victories,
          kills: raw.kills,
          final_kills: raw.final_kills,
          deaths: raw.deaths,
          mystery_chests_destroyed: raw.mystery_chests_destroyed,
          ores_mined: raw.ores_mined,
          spells_used: raw.spells_used,
          prestige: raw.prestige,
          game_id: Game.SkyWars,
        }
      : null,
  [Game.SkyWarsClassic]: (raw) =>
    raw.played
      ? {
          xp: raw.xp,
          played: raw.played,
          victories: raw.victories,
          kills: raw.kills,
          deaths: raw.deaths,
          selected_kit: raw.selected_kit,
          game_id: Game.SkyWarsClassic,
        }
      : null,
  [Game.SkyWarsKits]: (raw) =>
    raw.played
      ? {
          xp: raw.xp,
          played: raw.played,
          victories: raw.victories,
          kills: raw.kills,
          deaths: raw.deaths,
          mystery_chests_destroyed: raw.mystery_chests_destroyed,
          ores_mined: raw.ores_mined,
          spells_used: raw.spells_used,
          selected_kit: raw.selected_kit,
          game_id: Game.SkyWarsKits,
        }
      : null,
  [Game.SurvivalGames]: (raw) =>
    raw.played
      ? {
          xp: raw.xp,
          played: raw.played,
          victories: raw.victories,
          kills: raw.kills,
          deaths: raw.deaths,
          crates: raw.crates,
          teleporters_used: raw.teleporters_used,
          launchpads_used: raw.launchpads_used,
          cows: raw.cows,
          flares_used: raw.flares_used,
          deathmatches: raw.deathmatches,
          game_id: Game.SurvivalGames,
        }
      : null,
  [Game.TheBridge]: (raw) =>
    raw.played
      ? {
          xp: raw.xp,
          played: raw.played,
          victories: raw.victories,
          deaths: raw.deaths,
          goals: raw.goals,
          kills: raw.kills,
          game_id: Game.TheBridge,
        }
      : null,
  [Game.TreasureWars]: (raw) =>
    raw.played
      ? {
          xp: raw.xp,
          played: raw.played,
          victories: raw.victories,
          kills: raw.kills,
          deaths: raw.deaths,
          final_kills: raw.final_kills,
          treasure_destroyed: raw.treasure_destroyed,
          prestige: raw.prestige,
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
