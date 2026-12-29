import type { parkourWorldCourses } from "@/shared/parkours.js";
import { Game } from "../../enums.js";

export type BaseGameStatisticsByGame = {
  [Game.HideAndSeek]: {
    xp: number;
    victories: number;
    deaths: number;
    hider_kills: number;
    seeker_kills: number;
    taunts: number;
  };
  [Game.DeathRun]: {
    xp: number;
    victories: number;
    deaths: number;
    checkpoints: number;
    activated: number;
    kills: number;
  };
  [Game.TreasureWars]: {
    xp: number;
    victories: number;
    final_kills: number;
    kills: number;
    treasure_destroyed: number;
    deaths: number;
    prestige: number;
  };
  [Game.MurderMystery]: {
    xp: number;
    victories: number;
    deaths: number;
    coins: number;
    murders: number;
    murderer_eliminations: number;
    prestige: number;
    bux: number;
  };
  [Game.SurvivalGames]: {
    xp: number;
    victories: number;
    crates: number;
    deathmatches: number;
    cows: number;
    kills: number;
    deaths: number;
    teleporters_used: number;
    launchpads_used: number;
    flares_used: number;
  };
  [Game.SkyWars]: {
    xp: number;
    victories: number;
    kills: number;
    mystery_chests_destroyed: number;
    ores_mined: number;
    spells_used: number;
    deaths: number;
    final_kills: number;
    prestige: number;
  };
  [Game.CaptureTheFlag]: {
    xp: number;
    victories: number;
    assists: number;
    deaths: number;
    flags_captured: number;
    kills: number;
    flags_returned: number;
  };
  [Game.BlockDrop]: {
    xp: number;
    victories: number;
    blocks_destroyed: number;
    powerups_collected: number;
    vaults_used: number;
    deaths: number;
  };
  [Game.GroundWars]: {
    xp: number;
    victories: number;
    blocks_destroyed: number;
    blocks_placed: number;
    deaths: number;
    projectiles_fired: number;
    kills: number;
  };
  [Game.BuildBattle]: {
    xp: number;
    victories: number;
    rating_good_received: number;
    rating_love_received: number;
    rating_meh_received: number;
    rating_okay_received: number;
    rating_great_received: number;
  };
  [Game.BlockParty]: {
    xp: number;
    victories: number;
    powerups_collected: number;
    rounds_survived: number;
  };
  [Game.TheBridge]: {
    xp: number;
    deaths: number;
    goals: number;
    kills: number;
    victories: number;
  };
  [Game.Gravity]: {
    xp: number;
    victories: number;
    deaths: number;
    maps_completed: number;
    maps_completed_without_dying: number;
  };
  [Game.BedWars]: {
    xp: number;
    victories: number;
    final_kills: number;
    kills: number;
    beds_destroyed: number;
    deaths: number;
    prestige: number;
  };
  [Game.SkyWarsClassic]: {
    xp: number;
    victories: number;
    kills: number;
    deaths: number;
    selected_kit: string;
  };
  [Game.SkyWarsKits]: {
    xp: number;
    victories: number;
    kills: number;
    deaths: number;
    ores_mined: number;
    spells_used: number;
    mystery_chests_destroyed: number;
    selected_kit: string;
  };
  [Game.ParkourWorlds]: {
    parkours: {
      Volcano: ParkourWorld<(typeof parkourWorldCourses)["Volcano"][number]> | null;
      Rooftops: ParkourWorld<(typeof parkourWorldCourses)["Rooftops"][number]> | null;
      City: ParkourWorld<(typeof parkourWorldCourses)["City"][number]> | null;
      Jungle: ParkourWorld<(typeof parkourWorldCourses)["Jungle"][number]> | null;

      total_stars: number;
    };
  };
};

export type ParkourCourse = {
  best_run_time: number | null;
  best_checkpoint_times: {
    [coordinates: string]: number;
  };
  collected_stars: string[];
  course_stars: number;
};
export type ParkourWorld<K extends string> = {
  [C in K]: ParkourCourse;
} & {
  parkour_stars: number;
};

export type BridgeSoloStatistics = {
  m_solo_deaths: number;
  m_solo_goals: number;
  m_solo_kills: number;
  m_solo_played: number;
  m_solo_victories: number;
};
