import type { PlayerSymbol } from "../../types/game";

interface GameStatusProps {
  message: string;
  player: PlayerSymbol | null;
  onReset: () => void;
}

export function GameStatus({ message, player, onReset }: GameStatusProps) {
  return (
    <div className="game-status">
      <div className="status-badges">
        <span className="badge badge--player">
          You: {player ?? "Waiting..."}
        </span>
      </div>
      <p className="status-message" role="status" aria-live="polite">
        {message}
      </p>
      <button type="button" className="btn btn--secondary" onClick={onReset}>
        Reset Game
      </button>
    </div>
  );
}
