import React from 'react';
import Cell from './Cell';

const Column = ({ column, onClick }) => (
  <div className="column" onClick={onClick}>
    {column.map((cell, i) => (
      <Cell key={i} value={cell} />
    ))}
  </div>
);

export default Column;
