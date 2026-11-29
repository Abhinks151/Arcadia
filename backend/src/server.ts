import express from "express"
import { createServer } from "node:http";
import { Server, Socket } from "socket.io";


const app = express();

const httpServer = createServer(app)

const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:5173"
  }
})

// app.get("/", (req, res) => {
//   res.send("server is running")
// })

io.on("connection", (socket) => {
  console.log(socket.id);

  logSocketCommunication(io, socket)

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

function logSocketCommunication(io: Server, socket: Socket) {
  socket.on("message", (data) => {
    console.log("Message received:", data);
  });
}



httpServer.listen(3000, () => {
  console.log("Server is running");
})


// import type { Server, Socket } from "socket.io";
// import { registerGameHandlers } from "./game.handler";

// export function handleConnection(io: Server, socket: Socket) {
//   console.log("Client connected:", socket.id);

//   registerGameHandlers(io, socket);

//   socket.on("disconnect", () => {
//     console.log("Client disconnected:", socket.id);
//   });
// }

// import type { Server } from "socket.io";
// import { handleConnection } from "./connection.handler";

// export function registerSocketHandlers(io: Server) {
//   io.on("connection", (socket) => {
//     handleConnection(io, socket);
//   });
// }