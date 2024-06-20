// src/Cell.test.js
import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import Cell from './Cell';

describe('Cell Component', () => {
    test('renders without crashing', () => {
        const { container } = render(<Cell value="red" />);
        expect(container.firstChild).toHaveClass('cell red');
    });

    test('applies the correct class based on value prop', () => {
        const { rerender, container } = render(<Cell value="red" />);
        expect(container.firstChild).toHaveClass('cell red');

        rerender(<Cell value="yellow" />);
        expect(container.firstChild).toHaveClass('cell yellow');
    });
});
