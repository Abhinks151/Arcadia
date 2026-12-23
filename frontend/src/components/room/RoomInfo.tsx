interface RoomInfoProps {
  isConnected: boolean;
  roomName: string | null;
}

export function RoomInfo({ isConnected, roomName }: RoomInfoProps) {
  return (
    <div className="room-info">
      <span
        className={`connection-pill ${
          isConnected ? "connection-pill--online" : "connection-pill--offline"
        }`}
      >
        <span className="connection-dot" aria-hidden="true" />
        {isConnected ? "Connected" : "Disconnected"}
      </span>
      {roomName && (
        <span className="room-tag">
          Room: <strong>{roomName}</strong>
        </span>
      )}
    </div>
  );
}
