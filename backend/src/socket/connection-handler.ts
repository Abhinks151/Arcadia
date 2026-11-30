import type { Server, Socket } from "socket.io";
import { logSocketCommunication, resetGameBoard, sentGameBoard, updateGameBoard } from "./handlers/game-handlers.js";




export function registerConnectionHandler(io: Server) {
  io.on("connection", (socket) => {
    console.log("client connected" + socket.id);

    logSocketCommunication(socket)
    sentGameBoard(io, socket)
    updateGameBoard(io, socket)
    resetGameBoard(io, socket)



    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id);
    });
  });
}

