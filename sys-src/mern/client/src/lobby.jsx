import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import io from 'socket.io-client';
<<<<<<< HEAD
import './lobby.css';
=======
import './lobby.css'; 
import { createUser } from './axios_api/api';
>>>>>>> 8f06de224c8cd8e7b17e412da8847584075321b3

const socket = io('http://localhost:3000');

const Lobby = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [room, setRoom] = useState('');

  useEffect(() => {
    socket.on('joined', (color, isFirstPlayer, name) => {
      navigate('/WaitingRoom', { state: { color, username: name } });
    });

    socket.on('lobby_null', () => {
      alert('This room does not exist, please create a room or search for an existing room.');
    });

    socket.on('lobby_voll', () => {
      alert('The room is full.');
    });

    socket.on('roomalreadyexists', () => {
      alert('The room already exists.');
    });

    return () => {
      socket.off('joined');
      socket.off('lobby_null');
      socket.off('lobby_voll');
      socket.off('roomalreadyexists');
    };
  }, [navigate]);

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
