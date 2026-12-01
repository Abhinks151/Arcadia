
type Moves = "X" | "O"

type Player = {
  playerId: string
  value: Moves
}

type BoardType = null | number;

type Room = {
  roomId: string,
  players: Player[],
  currentPlayer: Moves
  board: BoardType[]
}



const rooms = new Map<string, Room>()


export function createRoom(roomName: string, socketId: string): Room | undefined {
  if (!roomName || !socketId) {
    return undefined
  }


  // let val: "X" | "O";
  // if (.size === 0) {
  //   val = "X"
  // } else {
  //   val = "O"
  // }


  const player: Player = {
    value: "X",
    playerId: socketId
  }

  const board: BoardType[] = new Array(9).fill(null)

  const room: Room = {
    roomId: roomName,
    players: [player],
    currentPlayer: "X",
    board
  }

  rooms.set(roomName, room)

  console.log(rooms);

  return room;


}

export function joinRoom(roomName: string, socketId: string): Room | undefined {
  if (!roomName || !socketId) {
    return undefined;
  }

  const room = rooms.get(roomName)
  if (!room) {
    return undefined;
  }

  const players = room.players;
  if (players.length > 1) {
    return undefined;
  }

  // let val: "X" | "O";
  // if (players[0].value === "X") {
  //   val = "O"
  // } else {
  //   val = "X"
  // }


  const player: Player = {
    value: "O",
    playerId: socketId
  }


  // const room: Room = {
  //   roomId: roomName,
  //   players: [player],
  //   currentPlayer: "X"
  // }

  room.players.push(player)

  rooms.set(roomName, room)

  console.log(JSON.stringify(rooms.get(roomName)));

  return room;


}