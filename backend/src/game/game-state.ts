import { getWinner } from "./get-winner.js";
import { getRoom, updateRoom } from "./room-registry.js";


let isGameOver = false;


export function getGameBoard(roomId: string) {
  const room = getRoom(roomId)
  if (!room) {
    return undefined;
  }

  return [...room.board]
}


export function resetGame(roomId: string) {

  const room = getRoom(roomId)
  if (!room) {
    return undefined;
  }

  for (let i = 0; i < room.board.length; i++) {
    room.board[i] = null
  }
  room.currentPlayer = 1;
  isGameOver = false;


  updateRoom(room)

  return getGameBoard(roomId)
}


export function makeMove(roomid: string, socketId: string, index: number) {
  const room = getRoom(roomid)
  if (!room) {
    return undefined;
  }

  const player = room.players.filter((client) => client.playerId === socketId);
  if (player.length > 1) {
    return undefined
  }



  // validate the index
  if (
    !Number.isInteger(index) ||
    index < 0 ||
    index >= room.board.length ||
    isGameOver ||
    room.board[index] !== null
  ) {
    return null;
  }


  if (room.currentPlayer !== player[0].value) {
    return null;
  }

  room.board[index] = player[0].value;

  room.currentPlayer = room.currentPlayer === 1 ? 0 : 1;


  const winner = getWinner(room.board)
  if (winner !== null) {
    isGameOver = true;
  }


  updateRoom(room)

  return {
    board: getGameBoard(room?.roomId),
    winner
  }
}