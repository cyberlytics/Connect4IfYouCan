import React, { useState, useEffect } from 'react';
import Column from './Column';
import './Board.css';
import { useLocation } from 'react-router-dom';
import io from 'socket.io-client';

const socket = io('http://localhost:3000');

const Board = () => {
    const [board, setBoard] = useState(Array(7).fill(null).map(() => Array(6).fill(null)));
    const [currentPlayer, setCurrentPlayer] = useState('red');
    const [winner, setWinner] = useState(null);
    const [redChips, setRedChips] = useState(10);
    const [yellowChips, setYellowChips] = useState(10);
    const [playerColor, setPlayerColor] = useState(null);

    const location = useLocation();
    useEffect(() => {
        if (location.state && location.state.color) {
            setPlayerColor(location.state.color);
        }
    }, [location.state]);

    useEffect(() => {
        socket.on('update_game', (gameState) => {
            setBoard(gameState.board);
            setCurrentPlayer(gameState.currentPlayer);
            setRedChips(gameState.redChips);
            setYellowChips(gameState.yellowChips);
            setWinner(gameState.winner);
        });

        return () => {
            socket.off('update_game');
        };
    }, []);

    const handleClick = (columnIndex) => {
        console.log(`Column clicked: ${columnIndex} by ${playerColor}`);
        if (winner || currentPlayer !== playerColor) {
            console.log("It's not your turn or the game has been won.");
            return;
        }
        socket.emit('make_move', columnIndex, playerColor);
    };

    return (
        <div>
            {winner ? (
                <h2 className={winner}>{winner} wins!</h2>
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
