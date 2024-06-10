// src/Cell.js
// eslint-disable-next-line no-unused-vars
import React from 'react';
import './Board.css';

const Cell = ({ value }) => {
    return (
        <div className={`cell ${value}`}>
        </div>
    );
};

export default Cell;
