import express from "express"
import { createServer } from "node:http";
import { Server, Socket } from "socket.io";
import { registerConnectionHandler } from "./socket/connection-handler.js";


const app = express();

const PORT = 3000;
const FRONTEND_URL = "http://localhost:5173";

const httpServer = createServer(app)

const io = new Server(httpServer, {
  cors: {
    origin: FRONTEND_URL
  }
});


registerConnectionHandler(io)

httpServer.listen(PORT, () => {
  console.log("Server is running");
})
