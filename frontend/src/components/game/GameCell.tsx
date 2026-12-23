import type { CellValue } from "../../types/game";

interface GameCellProps {
  value: CellValue;
  index: number;
  onSelect: (index: number) => void;
}

export function GameCell({ value, index, onSelect }: GameCellProps) {
  const symbol = value === null ? "" : value === 1 ? "X" : "O";
  const symbolClass =
    symbol === "X" ? "cell--x" : symbol === "O" ? "cell--o" : "";

  return (
    <button
      type="button"
      className={`game-cell ${symbolClass}`.trim()}
      onClick={() => onSelect(index)}
      aria-label={`Cell ${index + 1}${symbol ? `, ${symbol}` : ""}`}
    >
      {symbol}
    </button>
  );
}
