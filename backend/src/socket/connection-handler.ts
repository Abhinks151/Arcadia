import type { Server, Socket } from "socket.io";
import { logSocketCommunication, resetGameBoard, sentGameBoard, updateGameBoard } from "./handlers/game-handlers.js";
import { assignPlayer, deletePlayer } from "../game/player-registry.js";
import { createRoomHandler, joinRoomHandler } from "./handlers/room-handlers.js";
// import { createRoom } from "./handlers/room-handlers.js";




export function registerConnectionHandler(io: Server) {
  io.on("connection", (socket) => {
    console.log("client connected: " + socket.id);

    // assign player with value and store in players map
    // const player = assignPlayer(socket.id)
    // socket.emit("player-created", player)

    logSocketCommunication(socket)
    sentGameBoard(io, socket)
    updateGameBoard(io, socket)
    resetGameBoard(io, socket)

    // Room management
    createRoomHandler(io, socket)
    joinRoomHandler(io, socket)


    socket.on("disconnect", () => {
      deletePlayer(socket.id)
      console.log("Client disconnected:", socket.id);
    });
  });
}

