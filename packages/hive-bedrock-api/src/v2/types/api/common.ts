import type { Game } from "@/shared/enums.js";

export type RawPagination = {
  limit?: number;
  offset?: number;
  cursor?: string;
  next_cursor?: string;
  total?: number;
};

export type RawGameRef<G extends Game = Game> = {
  game_id: G;
  mode: string | null;
};

export type RawPlayerRef = {
  id: string;
  username?: string;
};
