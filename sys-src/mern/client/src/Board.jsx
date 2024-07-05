import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Column from './Column';
import './Board.css';
import io from 'socket.io-client';

const socket = io('http://localhost:3000');

const Board = ({ playerColor, room }) => {
    const [board, setBoard] = useState(Array(7).fill(null).map(() => Array(6).fill(null)));
    const [currentPlayer, setCurrentPlayer] = useState('red');
    const [winner, setWinner] = useState(null);
    const [redChips, setRedChips] = useState(10);
    const [yellowChips, setYellowChips] = useState(10);
    const [playerNames, setPlayerNames] = useState({ red: '', yellow: '' });
    const navigate = useNavigate();

    useEffect(() => {
        socket.on('update_game', (gameState) => {
            setBoard(gameState.board);
            setCurrentPlayer(gameState.currentPlayer);
            setRedChips(gameState.redChips);
            setYellowChips(gameState.yellowChips);
            setWinner(gameState.winner);
            setPlayerNames(gameState.playerNames);

            if (gameState.winner) {
                setTimeout(() => {
                    navigate('/WinningScreen', { state: { winner: gameState.winner, playerNames: gameState.playerNames, room, color: playerColor } });
                }, 3000); // Delay for 3 seconds before navigating to WinningScreen
            }
        });

        return () => {
            socket.off('update_game');
        };
    }, [navigate, playerColor, room]);

    const handleClick = (columnIndex) => {
        if (winner || currentPlayer !== playerColor) {
            return;
        }
        socket.emit('make_move', columnIndex, playerColor);
    };

    return (
        <div>
            <div className="player-name">
                <h2 className={`name ${playerColor}`}>{playerNames[playerColor]}</h2>
            </div>
            {winner ? (
                <h2 className={winner}>{playerNames[winner]} ({winner}) wins!</h2>
            ) : (
                <h2 className={currentPlayer}>{currentPlayer === 'red' ? 'Red' : 'Yellow'}'s turn</h2>
            )}
            <div className="board">
                {board.map((column, columnIndex) => (
                    <Column
                        key={columnIndex}
                        column={column}
                        onClick={() => handleClick(columnIndex)}
                    />
                ))}
            </div>
            <div className="chips">
                <p className='red'>Red chips left: {redChips}</p>
                <p className='yellow'>Yellow chips left: {yellowChips}</p>
            </div>
        </div>
    );
};

export default Board;
