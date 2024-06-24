import React from 'react';

const Cell = ({ value }) => (
  <div className={`cell ${value || 'null'}`} />
);

export default Cell;
