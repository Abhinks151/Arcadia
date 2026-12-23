import { useSyncExternalStore } from "react";
import type { CellValue, GameState, PlayerSymbol } from "../types/game";

const INITIAL_BOARD: CellValue[] = new Array(9).fill(null);
const DEFAULT_MESSAGE = "Start Playing";

const initialState: GameState = {
  board: INITIAL_BOARD,
  message: DEFAULT_MESSAGE,
  player: null,
  isConnected: false,
  roomName: null,
};

let state: GameState = initialState;
const listeners = new Set<() => void>();

function emitChange(): void {
  listeners.forEach((listener) => listener());
}

function setState(updater: Partial<GameState>): void {
  state = { ...state, ...updater };
  emitChange();
}

export const gameStore = {
  getState: (): GameState => state,
  subscribe: (listener: () => void): (() => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  setBoard: (board: CellValue[]): void => {
    setState({ board, message: DEFAULT_MESSAGE });
  },
  setMessage: (message: string): void => {
    setState({ message });
  },
  setPlayer: (player: PlayerSymbol | null): void => {
    setState({ player });
  },
  setConnected: (isConnected: boolean): void => {
    setState({ isConnected });
  },
  setRoomName: (roomName: string | null): void => {
    setState({ roomName });
  },
  resetMessage: (): void => {
    setState({ message: DEFAULT_MESSAGE });
  },
};

export function useGameStore(): GameState {
  return useSyncExternalStore(
    gameStore.subscribe,
    gameStore.getState,
    gameStore.getState,
  );
}
