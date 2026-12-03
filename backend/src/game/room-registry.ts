
type Moves = 1 | 0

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
    value: 1,
    playerId: socketId
  }

  const board: BoardType[] = new Array(9).fill(null)

  const room: Room = {
    roomId: roomName,
    players: [player],
    currentPlayer: 1,
    board
  }

  rooms.set(roomName, room)

  // console.log(rooms);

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
  // Only 2 players can join one room.
  if (players.length > 1) {
    return undefined;
  }

  const player: Player = {
    value: 0,
    playerId: socketId
  }


  room.players.push(player)

  rooms.set(roomName, room)


  return room;


}

export function getRoom(roomId: string) {
  if (!roomId) {
    return undefined;
  }

  const room = rooms.get(roomId)
  if (!room) {
    return undefined;
  }


  return room;
}


export function updateRoom(room: Room) {
  const roomExist = rooms.get(room.roomId)
  if (!roomExist) {
    return undefined;
  }

  rooms.set(room.roomId, room)
}