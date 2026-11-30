import { getWinner } from "./get-winner.js";
import { getPlayer } from "./player-registry.js";

const gameBoard = new Array(9).fill(null);
let currentTurn = "X";
let isGameOver = false;


export function getGameBoard() {

  //return a copy not the exact gameBoard reference
  return [...gameBoard]
}

export function makeMove(index: number, socketid: string) {
  if (
    !Number.isInteger(index) ||
    index < 0 ||
    index >= gameBoard.length ||
    isGameOver ||
    gameBoard[index] !== null
  ) {
    return null;
  }

  const player = getPlayer(socketid)
  if (player === undefined) return null;

  if (currentTurn !== player.value) return null;

  gameBoard[index] = player.value === "X" ? 1 : 0;


  const winner = getWinner(gameBoard)
  if (winner !== null) {
    isGameOver = true;
  }

  currentTurn = currentTurn === "X" ? "O" : "X";

  return {
    board: getGameBoard(),
    winner
  }
}

export function resetGame() {
  for (let i = 0; i < gameBoard.length; i++) {
    gameBoard[i] = null
  }
  currentTurn = "X";
  isGameOver = false;

  return getGameBoard()
}