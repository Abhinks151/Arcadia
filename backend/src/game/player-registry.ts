
type Player = {
  value: "X" | "O"
}


const players = new Map<string, Player>()



export function assignPlayer(socketId: string): Player {

  let val: "X" | "O";
  if (players.size === 0) {
    val = "X"
  } else {
    val = "O"
  }


  const player: Player = {
    value: val
  }

  players.set(socketId, player)
  return player
}

export function getPlayer(socketid: string): Player | undefined {
  const player = players.get(socketid)
  if (!player) {
    return undefined
  }
  return player
}

export function deletePlayer(socketId: string) {
  players.delete(socketId)
}