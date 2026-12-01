import type { Server, Socket } from "socket.io";
import { getGameBoard, makeMove, resetGame } from "../../game/game-state.js";


export function resetGameBoard(io: Server, socket: Socket) {
  socket.on("reset-board", () => {



    const roomId = [...socket.rooms].find(
      (id) => id !== socket.id
    );

    if (!roomId) {
      return undefined
    }


    resetGame(roomId);

    io.emit("send-board", getGameBoard(roomId));
  });
}


export function updateGameBoard(io: Server, socket: Socket) {
  socket.on("handle-click", ({ index }) => {

    const roomId = [...socket.rooms].find(
      (id) => id !== socket.id
    );

    if (!roomId) {
      return undefined
    }

    const response = makeMove(roomId, socket.id, index)
    if (!response) return;

    io.emit("send-board", response.board);

    //if response.winner is not null then someone has won the game
    if (response.winner !== null) {
      io.emit("game-completed", { winner: response.winner })

    }

  });

}


export function logSocketCommunication(socket: Socket) {
  socket.on("message", (data) => {
    console.log("Message received:", data);
  });
}

export function sentGameBoard(io: Server, socket: Socket) {

  const roomId = [...socket.rooms].find(
    (id) => id !== socket.id
  );

  if (!roomId) {
    return undefined
  }

  io.emit("send-board", getGameBoard(roomId))
}

// export function gameCompleted(io: Server, winner: number | null) {
//   io.emit("game-completed", { winner })
// }
