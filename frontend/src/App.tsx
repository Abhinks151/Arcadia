import "./App.css";
import { GameBoard } from "./components/game/GameBoard";
import { GameStatus } from "./components/game/GameStatus";
import { CreateRoom } from "./components/room/CreateRoom";
import { JoinRoom } from "./components/room/JoinRoom";
import { RoomInfo } from "./components/room/RoomInfo";
import { useGameSocket } from "./hooks/useGameSocket";
import { useGameStore } from "./store/game-store";

function App() {
  const { board, message, player, isConnected, roomName } = useGameStore();
  const { makeMove, resetGame, createRoom, joinRoom } = useGameSocket();

  return (
    <main className="app-shell">
      <section className="game-card">
        <header className="app-header">
          <h1 className="app-title">Arcadia</h1>
          <RoomInfo isConnected={isConnected} roomName={roomName} />
        </header>

        <div className="room-controls">
          <CreateRoom onCreateRoom={createRoom} />
          <JoinRoom onJoinRoom={joinRoom} />
        </div>

        <GameBoard board={board} onCellClick={makeMove} />

        <GameStatus message={message} player={player} onReset={resetGame} />
      </section>
    </main>
  );
}

export default App;
