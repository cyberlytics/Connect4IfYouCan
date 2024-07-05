import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import io from 'socket.io-client';
import './WinningScreen.css'; // 

const socket = io('http://localhost:3000');

function WinningScreen() {
  const location = useLocation();
  const { winner, playerNames } = location.state || {};
  const navigate = useNavigate();

  const handleReturnToLobby = () => {
    socket.emit('return_to_lobby');
  };

  useEffect(() => {
    socket.on('navigate_to_lobby', () => {
      navigate('/');
    });

    return () => {
      socket.off('navigate_to_lobby');
    };
  }, [navigate]);

  return (
    <div className="winning-screen">
      <h1 className="title">Game Over</h1>
      {winner ? (
        <p className={`winner-text ${winner}`}>{playerNames[winner]} ({winner}) wins!</p>
      ) : (
        <p className="draw-text">It's a draw!</p>
      )}
      <button className="button" onClick={handleReturnToLobby}>Zur Lobby</button>
    </div>
  );
}

export default WinningScreen;
