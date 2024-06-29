import React from 'react';
import { useLocation } from 'react-router-dom';
import Board from './Board';

function Room() {
  const location = useLocation();
  const { color } = location.state || {};

  return (
    <div>
      <h1>Room</h1>
      <Board playerColor={color} />
    </div>
  );
}

export default Room;
