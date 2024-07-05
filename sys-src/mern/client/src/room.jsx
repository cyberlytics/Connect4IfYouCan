import React from 'react';
import { useLocation } from 'react-router-dom';
import Board from './Board';

function Room() {
  const location = useLocation();
  const { color, room } = location.state || {};

  return (
    <div>
      <h1>Connect4IfYouCan</h1>
      <Board playerColor={color} room={room} />
    </div>
  );
}

export default Room;
