import { useEffect } from "react";
import { socket } from "./lib/socket";

function App() {
  useEffect(() => {
    socket.connect();

    socket.on("connect", () => {
      console.log("Connected:", socket.id);
    });

    return () => {
      socket.off("connect");
      socket.disconnect();
    };
  }, []);

  return <h1>Socket.IO Client</h1>;
}

export default App;
