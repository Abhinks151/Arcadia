import { Server, Socket } from "socket.io";
import { createRoom, joinRoom } from "../../game/room-registry.js";



export function createRoomHandler(io: Server, socket: Socket) {
  socket.on("create-room", (roomName: string) => {

    createRoom(roomName, socket.id)
    socket.join(roomName)
  });
}

export function joinRoomHandler(io: Server, socket: Socket) {
  socket.on("join-room", (roomName: string) => {

    joinRoom(roomName, socket.id)
    socket.join(roomName)
  });
}