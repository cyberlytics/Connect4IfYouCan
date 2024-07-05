import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import io from 'socket.io-client';
import './WaitingRoom.css';

const socket = io('http://localhost:3000');

const WaitingRoom = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [roomSize, setRoomSize] = useState(1);
  const [countdown, setCountdown] = useState(null);
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    if (location.state && location.state.color && location.state.username) {
      const { color, username } = location.state;
      console.log('Joining waiting room with color:', color);
      socket.emit('join_waiting_room', color, username);
    }

    socket.on('update_room_size', (size, playerNames) => {
      setRoomSize(size);
      setPlayers(playerNames);
      console.log('Room size updated:', size);
      console.log('Player names:', playerNames);
      if (size === 2) {
        console.log('Room size is 2, starting timer');
        socket.emit('start_timer');
      }
    });

    socket.on('start_timer', (duration) => {
      console.log('Timer started with duration:', duration);
      let remainingTime = duration;
      setCountdown(remainingTime);

      const interval = setInterval(() => {
        remainingTime -= 1;
        setCountdown(remainingTime);

        if (remainingTime <= 0) {
          clearInterval(interval);
          navigate('/Room', { state: { color: location.state.color } });
        }
      }, 1000);
    });

    return () => {
      socket.off('update_room_size');
      socket.off('start_timer');
    };
  }, [location.state, navigate]);

  return (
    <div className="waiting-room-container">
      <h1>Waiting for another player...</h1>
      <div className="room-info">
        <p>Room size: {roomSize} / 2</p>
        <div className="players-list">
          <h2>Players:</h2>
          <ul>
            {players.map((player, index) => (
              <li key={index}>{player}</li>
            ))}
          </ul>
        </div>
      </div>
      {countdown !== null ? (
        <p>Game starts in: {countdown} seconds</p>
      ) : (
        <p>Please wait until another player joins the room.</p>
      )}
    </div>
  );
};

export default WaitingRoom;
