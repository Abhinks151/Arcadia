// import { socket } from "./lib/socket";
import { useEffect, useState } from "react";
import "./App.css";
import { Box } from "./components/Box";
import { socket } from "./lib/socket";

function App() {
  const [gameBoard, setGameBoard] = useState<(number | null)[]>(
    new Array(9).fill(null),
  );
  const [message, setMessage] = useState<string>("Start Playing");
  const [player, setPlayer] = useState<"X" | "O" | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  // Room management states
  const [roomName, setRoomName] = useState<string>("");

  useEffect(() => {
    socket.connect();

    socket.on("connect", () => {
      console.log("Connected:", socket.id);
      setIsConnected(true);
    });

    socket.on("disconnect", () => {
      setIsConnected(false);
    });

    socket.on("send-board", (data) => {
      setMessage("Start Playing");
      setGameBoard(data);
    });

    socket.on("player-created", (data: { value: "X" | "O" }) => {
      setPlayer(data.value);
    });

    socket.on("game-completed", ({ winner }) => {
      setMessage(
        `Player ${winner === 1 ? "X" : "O"} won the match , reset and continue playing`,
      );
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("send-board");
      socket.disconnect();
    };
  }, []);

  const handleClick = (index: number) => {
    socket.emit("handle-click", { index });
  };

  function handleGameReset() {
    setMessage("Start Playing");
    socket.emit("reset-board");
  }

  function handleRoomCreation() {
    socket.emit("create-room", roomName);
    setRoomName("");
  }

  function handleRoomJoining() {
    socket.emit("join-room", roomName);
    setRoomName("");
  }

  return (
    <>
      <div className="container">
        <div>
          <input
            type="text"
            value={roomName}
            className="room-input"
            onChange={(e) => setRoomName(e.target.value)}
          />
          <button id="room-action-btn" onClick={handleRoomCreation}>
            create room
          </button>
          <button id="room-action-btn" onClick={handleRoomJoining}>
            join room
          </button>
        </div>
        <h1 id="player-identifier">{message}</h1>
        <h1 id="player-identifier">{isConnected && "player is connected"}</h1>
        <h1 id="player-identifier">{player}</h1>
        <div className="board">
          {gameBoard.map((box, index) => {
            return (
              <Box box={box} key={index} onClick={() => handleClick(index)} />
            );
          })}
        </div>
        <h1 id="title"></h1>
        <button id="reset-btn" onClick={handleGameReset}>
          Reset Game
        </button>
      </div>
    </>
  );
}

export default App;
