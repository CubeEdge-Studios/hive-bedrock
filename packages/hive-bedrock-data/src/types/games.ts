export interface GameInformation<G extends string> {
  id: G;
  short_name: Uppercase<G>;
  name: string;

  statistics: boolean;
  discontinued?: boolean;
  variant?: string;

  description: string;
  icon_url: string;
  colour: string;

  levelling: {
    max_level: number;
    increment: number;
    cap: number | null;
    multiplier?: number;
    max_prestige?: number;
  } | null;
}
