import type { CellValue } from "../../types/game";
import { GameCell } from "./GameCell";

interface GameBoardProps {
  board: CellValue[];
  onCellClick: (index: number) => void;
}

export function GameBoard({ board, onCellClick }: GameBoardProps) {
  return (
    <div className="game-board" role="grid" aria-label="Tic-Tac-Toe Board">
      {board.map((value, index) => (
        <GameCell
          key={index}
          value={value}
          index={index}
          onSelect={onCellClick}
        />
      ))}
    </div>
  );
}
