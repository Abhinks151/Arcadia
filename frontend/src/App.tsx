// import { socket } from "./lib/socket";
import { useEffect, useState } from "react";
import "./App.css";
import { Box } from "./components/Box";
import { socket } from "./lib/socket";

function App() {
  useEffect(() => {
    socket.connect();

    socket.on("connect", () => {
      console.log("Connected:", socket.id);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const [gameBoard, setGameBoard] = useState<(number | null)[]>(
    new Array(9).fill(null),
  );

  const [turn, setTurn] = useState<number>(1);
  const [message, setMessage] = useState<string>("Start Playing");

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

  const handleClick = (index: number) => {
    console.log(index);

    if (gameBoard[index] !== null) return;

    const updatedGameBoard = gameBoard.map((box, i) => {
      if (index === i) {
        if (box === null) {
          let val = turn;
          if (turn === 1) {
            setTurn(0);
          } else {
            setTurn(1);
          }

          return val;
        } else {
          return box;
        }
      } else {
        return box;
      }
    });

    let winner = getWinner(updatedGameBoard);

    if (winner !== null) {
      setMessage(
        `Winner is ${winner === 1 ? "X" : "O"}. reset the game an continue playing`,
      );
    }
    setGameBoard(updatedGameBoard);
  };

  function handleGameReset() {
    setGameBoard(new Array(9).fill(null));
    setMessage("Start Playing");

    socket.emit("message","this is a message from react")
  }

  return (
    <>
      <div className="container">
        <h1 id="player-identifier">{message}</h1>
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
