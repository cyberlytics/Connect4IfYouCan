import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import Board from './Board';
import { BrowserRouter as Router } from 'react-router-dom';
import io from 'socket.io-client';
import { useLocation } from 'react-router-dom';

jest.mock('socket.io-client', () => {
  const mSocket = {
    on: jest.fn(),
    emit: jest.fn(),
    off: jest.fn(),
  };
  return jest.fn(() => mSocket);
});

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useLocation: jest.fn(),
}));

describe('Board Component', () => {
  let socket;
  const mockUseLocation = useLocation;

  beforeEach(() => {
    socket = io();
    mockUseLocation.mockReturnValue({
      state: { color: 'red' },
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('renders Board component', () => {
    render(
      <Router>
        <Board />
      </Router>
    );

    expect(screen.getByText("Red's turn")).toBeInTheDocument();
    expect(screen.getByText('Red chips left: 10')).toBeInTheDocument();
    expect(screen.getByText('Yellow chips left: 10')).toBeInTheDocument();
  });

  test('handles column click when it is the player\'s turn', () => {
    render(
      <Router>
        <Board />
      </Router>
    );

    fireEvent.click(screen.getAllByRole('button')[0]);
    expect(socket.emit).toHaveBeenCalledWith('make_move', 0, 'red');
  });

  test('prevents column click when it is not the player\'s turn', () => {
    socket.on.mockImplementation((event, callback) => {
      if (event === 'update_game') {
        callback({
          board: Array(7).fill(null).map(() => Array(6).fill(null)),
          currentPlayer: 'yellow',
          redChips: 10,
          yellowChips: 10,
          winner: null,
        });
      }
    });

    render(
      <Router>
        <Board />
      </Router>
    );

    fireEvent.click(screen.getAllByRole('button')[0]);
    expect(socket.emit).not.toHaveBeenCalled();
  });

  test('updates game state based on socket event', async () => {
    const newGameState = {
      board: Array(7).fill(null).map(() => Array(6).fill(null)),
      currentPlayer: 'yellow',
      redChips: 9,
      yellowChips: 10,
      winner: null,
    };

    socket.on.mockImplementation((event, callback) => {
      if (event === 'update_game') {
        callback(newGameState);
      }
    });

    render(
      <Router>
        <Board />
      </Router>
    );

    await waitFor(() => {
      expect(screen.getByText("Yellow's turn")).toBeInTheDocument();
      expect(screen.getByText('Red chips left: 9')).toBeInTheDocument();
      expect(screen.getByText('Yellow chips left: 10')).toBeInTheDocument();
    });
  });

  test('displays winner when game is won', async () => {
    const newGameState = {
      board: Array(7).fill(null).map(() => Array(6).fill(null)),
      currentPlayer: 'red',
      redChips: 9,
      yellowChips: 10,
      winner: 'red',
    };

    socket.on.mockImplementation((event, callback) => {
      if (event === 'update_game') {
        callback(newGameState);
      }
    });

    render(
      <Router>
        <Board />
      </Router>
    );

    await waitFor(() => {
      expect(screen.getByText('red wins!')).toBeInTheDocument();
    });
  });
});
