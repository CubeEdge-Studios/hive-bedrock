import type { Game } from "@/shared/enums.js";

export type GameRef<G extends Game = Game> = {
  game_id: G;
  mode: string | null;
};

export type PlayerRef = {
  id: string;
  username: string | null;
};
