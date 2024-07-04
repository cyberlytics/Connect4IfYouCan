import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import io from 'socket.io-client';
import './lobby.css'; 
import { createUser } from './axios_api/api';

const socket = io('http://localhost:3000');

socket.on('connect', () => console.log('Connected:', socket.id));
socket.on('connect_error', () => {
  setTimeout(() => socket.connect(), 5000);
});
socket.on('disconnect', () => console.log('Server disconnected'));

socket.on('lobby_null', () => {
  console.log('This room does not exist, create a room or search for an existing room.');
});

socket.on('lobby_voll', () => {
  console.log('The room is full.');
});

socket.on('roomalreadyexists', () => {
  console.log('The room already exists.');
});

const Lobby = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [room, setRoom] = useState('');
  const [players, setPlayers] = useState([]);
  const [roomSize, setRoomSize] = useState(null);

  useEffect(() => {
    socket.on('userJoinsLobby', (name, size) => {
      setRoomSize(size);
      setPlayers((prevPlayers) => [...prevPlayers, name]);
      console.log(`User ${name} joined the room. Room size: ${size} out of 2.`);
    });

    socket.on('joined', (color) => {
      console.log(`Assigned player color: ${color}`);
      navigate('/Room', { state: { color } });
    });

    return () => {
      socket.off('userJoinsLobby');
      socket.off('joined');
    };
  }, [navigate, players]);

  const joinRoom = () => {
    if (username !== '' && room !== '') {
      createUser({ alias: username, ip: '192.168.1.1', color: 'Türkis' }); // Frabe muss speater eingestellt werden
      socket.emit('join_room', room, username);
    } else {
      alert('Please enter both a username and a room.');
    }
  };

  const createRoom = () => {
    if (username !== '' && room !== '') {
      createUser({ alias: username, ip: '192.168.1.1', color: 'Türkis' });  // Farbe muss spaeter eingestellt werden
      socket.emit('create_room', room, username);
    } else {
      alert('Please enter both a username and a room.');
    }
  };

  return (
    <div className="lobby-container">
      <h1 className="title">Connect4IfYouCan</h1>
      <div className="input-container">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          className="input"
        />
        <input
          type="text"
          placeholder="Room"
          value={room}
          onChange={(event) => setRoom(event.target.value)}
          className="input"
        />
      </div>
      <div className="button-container">
        <button onClick={joinRoom} className="button">Join a Room</button>
        <button onClick={createRoom} className="button">Create a Room</button>
      </div>
    </div>
  );
};

export default Lobby;
