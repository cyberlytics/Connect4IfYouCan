// eslint-disable-next-line no-unused-vars
import React from 'react';
import Cell from './Cell.jsx';
import './Board.css';

const Column = ({ column, onClick }) => {
    return (
        <div className="column" onClick={onClick}>
            {column.map((cell, rowIndex) => (
                <Cell key={rowIndex} value={cell} />
            ))}
        </div>
    );
};

export default Column;
