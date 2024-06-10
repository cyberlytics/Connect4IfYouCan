import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import { useNavigate } from 'react-router-dom';

// Initialisiere die Socket.IO-Verbindung außerhalb der Komponente
const socket = io('http://localhost:3000');

function Room() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("");
  const [time, setTime] = useState("");
  const [clientRoom, setClientRoom] = useState(null);

  // Effekt-Hook für Socket.IO-Verbindung und Ereignisse
  useEffect(() => {
    socket.on('connect', () => {
      console.log(`Connected: ${socket.id}`);
    });

    socket.on('connect_error', (error) => {
      console.log('Connection Error:', error);
      setTimeout(() => socket.connect(), 5000);
    });

    socket.on('time', (data) => {
      console.log('Time:', data);
      setTime(data);
    });

    socket.on('disconnect', () => {
      console.log('Server disconnected');
      setTime('Server disconnected');
    });

    // Beispiel für eine benutzerdefinierte Nachricht vom Server
    socket.on('serverMsg', (data) => {
      console.log(`I should be in room No. ${data}`);
      setClientRoom(data);
    });

    // Bereinigung der Socket.IO-Ereignisse beim Verlassen der Komponente
    return () => {
      socket.off('connect');
      socket.off('connect_error');
      socket.off('time');
      socket.off('disconnect');
      socket.off('serverMsg');
    };
  }, []);

  const joinRoom = () => {
    if (username !== "" && room !== "") {
      socket.emit("join_room", room);
      console.log(`Joining room: ${room} as ${username}`);
      navigate("/Lobby");
    } else {
      console.log('Username or room is empty');
    }
  };

  return (
    <div className="App">
      <h1>Aktuelle Zeit: {time}</h1>
      <input
        type="text"
        placeholder="Name..."
        onChange={(event) => setUsername(event.target.value)}
      />
      <input
        type="text"
        placeholder='Room ID'
        onChange={(event) => setRoom(event.target.value)}
      />
      <button onClick={joinRoom}>Create a Room</button>
    </div>
  );
}

export default Room;
