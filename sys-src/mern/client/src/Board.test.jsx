// src/Board.test.js
import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Board from './Board';

describe('Board Component', () => {
    test('renders without crashing', () => {
        const { container } = render(<Board />);
        expect(container.querySelector('.board')).toBeInTheDocument();
    });

    test('renders the correct number of columns', () => {
        const { container } = render(<Board />);
        const columns = container.querySelectorAll('.column');
        expect(columns.length).toBe(7);
    });

    test('updates the board state on click', () => {
        const { container } = render(<Board />);
        const columns = container.querySelectorAll('.column');

        fireEvent.click(columns[0]);
        const cells = columns[0].querySelectorAll('.cell');
        expect(cells[5]).toHaveClass('cell red');

        fireEvent.click(columns[0]);
        expect(cells[4]).toHaveClass('cell yellow');
    });

    test('announces the winner correctly', () => {
        const { getByText, container } = render(<Board />);
        const columns = container.querySelectorAll('.column');

        for (let i = 0; i < 4; i++) {
            fireEvent.click(columns[0]); // red
            if (i < 3) fireEvent.click(columns[1]); // yellow
        }

        expect(getByText('red wins!')).toBeInTheDocument();
    });

    test('does not allow clicking after a win', () => {
        const { container, queryByText } = render(<Board />);
        const columns = container.querySelectorAll('.column');

        for (let i = 0; i < 4; i++) {
            fireEvent.click(columns[0]); // red
            if (i < 3) fireEvent.click(columns[1]); // yellow
        }

        fireEvent.click(columns[0]);
        expect(queryByText('yellow')).toBeNull(); // yellow should not be placed after win
    });
});
