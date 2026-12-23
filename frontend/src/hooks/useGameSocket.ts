import { useCallback, useEffect } from "react";
import { socket } from "../socket/socket";
import { gameStore } from "../store/game-store";
import type {
  CellValue,
  GameCompletedPayload,
  PlayerCreatedPayload,
} from "../types/game";

export function useGameSocket() {
  useEffect(() => {
    const handleConnect = () => {
      gameStore.setConnected(true);
    };

    const handleDisconnect = () => {
      gameStore.setConnected(false);
    };

    const handleSendBoard = (board: CellValue[]) => {
      gameStore.setBoard(board);
    };

    const handlePlayerCreated = ({ value }: PlayerCreatedPayload) => {
      gameStore.setPlayer(value);
    };

    const handleGameCompleted = ({ winner }: GameCompletedPayload) => {
      const winnerSymbol = winner === 1 ? "X" : "O";
      gameStore.setMessage(
        `Player ${winnerSymbol} won the match! Reset to continue playing.`,
      );
    };

    socket.connect();
    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("send-board", handleSendBoard);
    socket.on("player-created", handlePlayerCreated);
    socket.on("game-completed", handleGameCompleted);

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("send-board", handleSendBoard);
      socket.off("player-created", handlePlayerCreated);
      socket.off("game-completed", handleGameCompleted);
      socket.disconnect();
    };
  }, []);

  const makeMove = useCallback((index: number) => {
    socket.emit("handle-click", { index });
  }, []);

  const resetGame = useCallback(() => {
    gameStore.resetMessage();
    socket.emit("reset-board");
  }, []);

  const createRoom = useCallback((roomName: string) => {
    const trimmed = roomName.trim();
    if (!trimmed) return;
    socket.emit("create-room", trimmed);
    gameStore.setRoomName(trimmed);
  }, []);

  const joinRoom = useCallback((roomName: string) => {
    const trimmed = roomName.trim();
    if (!trimmed) return;
    socket.emit("join-room", trimmed);
    gameStore.setRoomName(trimmed);
  }, []);

  return {
    makeMove,
    resetGame,
    createRoom,
    joinRoom,
  };
}
