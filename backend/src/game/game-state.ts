import { getWinner } from "./get-winner.js";

const gameBoard = new Array(9).fill(null);
let turn = 1;
let isGameOver = false;


export function getGameBoard() {

  //return a copy not the exact gameBoard reference
  return [...gameBoard]
}

export function makeMove(index: number) {
  if (
    !Number.isInteger(index) ||
    index < 0 ||
    index >= gameBoard.length ||
    isGameOver ||
    gameBoard[index] !== null
  ) {
    return null;
  }

  gameBoard[index] = turn;

  turn = turn === 1 ? 0 : 1;

  const winner = getWinner(gameBoard)
  if (winner !== null) {
    isGameOver = true;
  }

  return {
    board: getGameBoard(),
    winner
  }
}

export function resetGame() {
  for (let i = 0; i < gameBoard.length; i++) {
    gameBoard[i] = null
  }
  turn = 1;
  isGameOver = false;

  return getGameBoard()
}