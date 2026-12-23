export type CellValue = number | null;

export type PlayerSymbol = "X" | "O";

export interface PlayerCreatedPayload {
  value: PlayerSymbol;
}

export interface GameCompletedPayload {
  winner: number;
}

export interface GameState {
  board: CellValue[];
  message: string;
  player: PlayerSymbol | null;
  isConnected: boolean;
  roomName: string | null;
}
