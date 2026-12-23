import { useState, type FormEvent } from "react";

interface JoinRoomProps {
  onJoinRoom: (roomName: string) => void;
}

export function JoinRoom({ onJoinRoom }: JoinRoomProps) {
  const [roomName, setRoomName] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!roomName.trim()) return;
    onJoinRoom(roomName);
    setRoomName("");
  };

  return (
    <form className="room-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={roomName}
        onChange={(e) => setRoomName(e.target.value)}
        placeholder="Existing room name"
        className="room-input"
        aria-label="Existing room name"
      />
      <button type="submit" className="btn btn--outline">
        Join Room
      </button>
    </form>
  );
}
