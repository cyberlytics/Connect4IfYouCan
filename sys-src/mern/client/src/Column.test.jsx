// src/Column.test.js
import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import Column from './Column';

describe('Column Component', () => {
    test('renders without crashing', () => {
        const column = ['red', 'yellow', 'red', '', '', ''];
        const { container } = render(<Column column={column} onClick={() => {}} />);
        expect(container.firstChild).toHaveClass('column');
    });

    test('renders the correct number of Cell components', () => {
        const column = ['red', 'yellow', 'red', '', '', ''];
        const { container } = render(<Column column={column} onClick={() => {}} />);
        const cells = container.querySelectorAll('.cell');
        expect(cells.length).toBe(column.length);
    });

    test('passes the correct value to each Cell component', () => {
        const column = ['red', 'yellow', 'red', '', '', ''];
        const { container } = render(<Column column={column} onClick={() => {}} />);
        const cells = container.querySelectorAll('.cell');
        cells.forEach((cell, index) => {
            expect(cell).toHaveClass(column[index] ? `cell ${column[index]}` : 'cell');
        });
    });
});
