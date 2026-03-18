export type PlayerSymbol = 'X' | 'O';

export interface GridCell {
  value: PlayerSymbol | null;
}

export interface GameState {
  board: GridCell[][];
  currentPlayer: PlayerSymbol;
  winner: PlayerSymbol | 'draw' | null;
}
