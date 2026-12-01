import type { Game } from "hive-bedrock-data";

export type APIPagination = {
  limit?: number;
  offset?: number;
  cursor?: string;
  next_cursor?: string;
  total?: number;
};

export type APIGameRef = {
  game_id: Game;
  mode: string | null;
};

export type APIPlayerRef = {
  id: string;
  username: string;
};
