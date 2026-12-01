import type { Game } from "hive-bedrock-data";

export type APIPagination = {
  limit?: number;
  offset?: number;
  cursor?: string;
  next_cursor?: string;
  total?: number;
};

export type APIGameRef<G extends Game = Game> = {
  game_id: G;
  mode: string | null;
};

export type APIPlayerRef = {
  id: string;
  username: string;
};
