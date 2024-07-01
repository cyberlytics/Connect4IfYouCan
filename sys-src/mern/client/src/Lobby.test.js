import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import Lobby from './lobby';
import { BrowserRouter as Router } from 'react-router-dom';
import io from 'socket.io-client';

jest.mock('socket.io-client', () => {
  const mSocket = {
    on: jest.fn(),
    emit: jest.fn(),
    off: jest.fn(),
    connect: jest.fn(),
  };
  return jest.fn(() => mSocket);
});

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => jest.fn(),
}));

describe('Lobby Component', () => {
  let socket;

  beforeEach(() => {
    socket = io();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('renders Lobby component', () => {
    render(
      <Router>
        <Lobby />
      </Router>
    );

    expect(screen.getByPlaceholderText('Username')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Room')).toBeInTheDocument();
    expect(screen.getByText('Join a Room')).toBeInTheDocument();
    expect(screen.getByText('Create a Room')).toBeInTheDocument();
  });

  test('joins a room', () => {
    render(
      <Router>
        <Lobby />
      </Router>
    );

    fireEvent.change(screen.getByPlaceholderText('Username'), { target: { value: 'testuser' } });
    fireEvent.change(screen.getByPlaceholderText('Room'), { target: { value: 'testroom' } });
    fireEvent.click(screen.getByText('Join a Room'));

    expect(socket.emit).toHaveBeenCalledWith('join_room', 'testroom', 'testuser');
  });

  test('creates a room', () => {
    render(
      <Router>
        <Lobby />
      </Router>
    );

    fireEvent.change(screen.getByPlaceholderText('Username'), { target: { value: 'testuser' } });
    fireEvent.change(screen.getByPlaceholderText('Room'), { target: { value: 'testroom' } });
    fireEvent.click(screen.getByText('Create a Room'));

    expect(socket.emit).toHaveBeenCalledWith('create_room', 'testroom', 'testuser');
  });

  test('handles socket events', async () => {
    render(
      <Router>
        <Lobby />
      </Router>
    );

    // Mocking the socket events
    const userJoinsLobbyCallback = socket.on.mock.calls.find(call => call[0] === 'userJoinsLobby')[1];
    const joinedCallback = socket.on.mock.calls.find(call => call[0] === 'joined')[1];

    // Simulate userJoinsLobby event
    userJoinsLobbyCallback('newuser', 2);
    await waitFor(() => {
      expect(screen.getByText('User newuser joined the room. Room size: 2 out of 2.')).toBeInTheDocument();
    });

    // Simulate joined event
    joinedCallback('red');
    await waitFor(() => {
      expect(screen.getByText('Assigned player color: red')).toBeInTheDocument();
    });
  });
});
