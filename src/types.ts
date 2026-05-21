export interface ArcadeMachine {
  id: number;
  name: string;
  game: string;
  tokensRequired: number;
  available: boolean;
  lastMaintenance?: string;
}