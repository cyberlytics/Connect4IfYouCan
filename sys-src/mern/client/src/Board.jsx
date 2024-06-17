import React, { useState } from 'react';
import Column from './Column';
import './Board.css';

const Board = () => {
    const [board, setBoard] = useState(Array(7).fill(null).map(() => Array(6).fill(null)));
    const [currentPlayer, setCurrentPlayer] = useState('red');
    const [winner, setWinner] = useState(null);

    const checkWin = (board) => {
        const directions = [
            { x: 1, y: 0 }, // horizontal
            { x: 0, y: 1 }, // vertical
            { x: 1, y: 1 }, // diagonal down-right
            { x: 1, y: -1 } // diagonal up-right
        ];

        for (let col = 0; col < 7; col++) {
            for (let row = 0; row < 6; row++) {
                const player = board[col][row];
                if (!player) continue;

                for (let { x, y } of directions) {
                    let count = 1;
                    for (let k = 1; k < 4; k++) {
                        const newCol = col + x * k;
                        const newRow = row + y * k;
                        if (
                            newCol >= 0 && newCol < 7 &&
                            newRow >= 0 && newRow < 6 &&
                            board[newCol][newRow] === player
                        ) {
                            count++;
                        } else {
                            break;
                        }
                    }
                    if (count === 4) {
                        return player;
                    }
                }
            }
        }
        return null;
    };

    const handleClick = (columnIndex) => {
        if (winner) return;
    
        const column = board[columnIndex];
        if (column[0] !== null) return;
    
        const newBoard = board.map(row => row.slice());
        let placed = false;
        for (let row = 5; row >= 0; row--) {
          if (!newBoard[columnIndex][row]) {
            newBoard[columnIndex][row] = currentPlayer;
            placed = true;
            break;
          }
        }
    
        if (placed) {
          const newWinner = checkWin(newBoard);
          if (newWinner) {
            setWinner(newWinner);
          } else {
            setCurrentPlayer(currentPlayer === 'red' ? 'yellow' : 'red');
          }
          setBoard(newBoard);
        }
      };

    return (
        <div>
            {winner && <h2>{winner} wins!</h2>}
            <div className="board">
                {board.map((column, columnIndex) => (
                    <Column
                        key={columnIndex}
                        column={column}
                        onClick={() => handleClick(columnIndex)}
                    />
                ))}
            </div>
        </div>
    );
};

export default Board;
