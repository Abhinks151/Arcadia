import { useState, type FormEvent } from "react";

interface CreateRoomProps {
  onCreateRoom: (roomName: string) => void;
}

export function CreateRoom({ onCreateRoom }: CreateRoomProps) {
  const [roomName, setRoomName] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!roomName.trim()) return;
    onCreateRoom(roomName);
    setRoomName("");
  };

  return (
    <form className="room-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={roomName}
        onChange={(e) => setRoomName(e.target.value)}
        placeholder="New room name"
        className="room-input"
        aria-label="New room name"
      />
      <button type="submit" className="btn btn--primary">
        Create Room
      </button>
    </form>
  );
}
