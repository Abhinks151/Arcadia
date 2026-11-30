import express from "express"
import { createServer } from "node:http";
import { Server, Socket } from "socket.io";


const app = express();

const PORT = 3000;
const FRONTEND_URL = "http://localhost:5173";

const httpServer = createServer(app)

const io = new Server(httpServer, {
  cors: {
    origin: FRONTEND_URL
  }
});

const gameBoard = new Array(9).fill(null);
let turn = 1;
let isGameOver = false;

// app.get("/", (req, res) => {
//   res.send("server is running")
// })

io.on("connection", (socket) => {
  console.log("client connected" + socket.id);

  logSocketCommunication(io, socket)
  sentGameBoard(io, socket)
  updateGameBoard(io, socket)
  resetGameBoard(io, socket)



  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

function logSocketCommunication(io: Server, socket: Socket) {
  socket.on("message", (data) => {
    console.log("Message received:", data);
  });
}

function sentGameBoard(io: Server, socket: Socket) {
  io.emit("send-board", gameBoard)
}
function gameCompleted(io: Server, socket: Socket, winner: number | null) {
  io.emit("game-completed", { winner })
}


function resetGameBoard(io: Server, socket: Socket) {
  socket.on("reset-board", () => {
    for (let i = 0; i < gameBoard.length; i++) {
      gameBoard[i] = null
    }
    turn = 1;
    isGameOver = false;
    sentGameBoard(io, socket)

  })
}


function updateGameBoard(io: Server, socket: Socket) {
  socket.on("handle-click", ({ index }) => {
    if (isGameOver || gameBoard[index] !== null) return;

    gameBoard[index] = turn;

    turn = turn === 1 ? 0 : 1;

    const winner = getWinner(gameBoard)
    if (winner !== null) {
      isGameOver = true;
      gameCompleted(io, socket, winner)
    }

    // io.emit("send-board", gameBoard);
    sentGameBoard(io, socket)
  });

}


function getWinner(gameBoard: (number | null)[]) {
  const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let [a, b, c] of winningCombinations) {
    if (
      gameBoard[a] !== null &&
      gameBoard[a] === gameBoard[b] &&
      gameBoard[b] === gameBoard[c]
    ) {
      return gameBoard[a];
    }
  }

  return null;
}


httpServer.listen(PORT, () => {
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