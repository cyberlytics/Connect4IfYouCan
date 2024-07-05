import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import records from './routes/record.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/record", records);

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

let gameState = {
  board: Array(7).fill(null).map(() => Array(6).fill(null)),
  currentPlayer: 'red',
  redChips: 10,
  yellowChips: 10,
  winner: null,
  playerSockets: { red: null, yellow: null },
  playerNames: { red: '', yellow: '' },
  waitingRoom: [],
  restartVotes: 0,
};

const resetGameState = () => {
  gameState = {
    board: Array(7).fill(null).map(() => Array(6).fill(null)),
    currentPlayer: 'red',
    redChips: 10,
    yellowChips: 10,
    winner: null,
    playerSockets: { red: null, yellow: null },
    playerNames: { red: '', yellow: '' },
    waitingRoom: [],
    restartVotes: 0,
  };
};

const checkWin = (board) => {
  const directions = [
    { x: 1, y: 0 }, // horizontal
    { x: 0, y: 1 }, // vertical
    { x: 1, y: 1 }, // diagonal down-right
    { x: 1, y: -1 }, // diagonal up-right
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
            newCol >= 0 &&
            newCol < 7 &&
            newRow >= 0 &&
            newRow < 6 &&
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

io.on('connection', (socket) => {
  console.log(`User Connected: ${socket.id}`);

  socket.on('join_room', (room, name) => {
    console.log(`User ${name} is trying to join room ${room}`);
    let roomObj = io.sockets.adapter.rooms.get(room);

    if (roomObj && roomObj.size < 2) {
      socket.join(room);
      roomObj = io.sockets.adapter.rooms.get(room); 
      const isFirstPlayer = roomObj.size === 1;
      if (isFirstPlayer) {
        gameState.playerSockets.red = socket.id;
        gameState.playerNames.red = name;
        socket.emit('joined', 'red', true, name);
        console.log(`Player ${name} assigned color red`);
      } else {
        gameState.playerSockets.yellow = socket.id;
        gameState.playerNames.yellow = name;
        socket.emit('joined', 'yellow', false, name);
        console.log(`Player ${name} assigned color yellow`);
      }
      io.to(room).emit('update_room_size', roomObj.size);
      console.log(`Room size updated: ${roomObj.size}`);
      if (roomObj.size === 2) {
        console.log('Starting timer for room:', room);
        io.to(room).emit('start_timer', 5);
      }
    } else if (roomObj && roomObj.size >= 2) {
      socket.emit('lobby_voll');
    } else {
      socket.emit('lobby_null');
    }
  });

  socket.on('create_room', (room, name) => {
    console.log(`User ${name} is creating room ${room}`);
    if (!io.sockets.adapter.rooms.get(room)) {
      socket.join(room);
      gameState.playerSockets.red = socket.id;
      gameState.playerNames.red = name;
      socket.emit('joined', 'red', true, name);
      console.log(`Player ${name} assigned color red`);
      io.to(room).emit('update_room_size', 1);
      console.log('Room size: 1');
    } else {
      socket.emit('roomalreadyexists');
    }
  });

  socket.on('make_move', (columnIndex, playerColor) => {
    console.log(`Move attempt by player ${playerColor} in column ${columnIndex}`);
    if (gameState.winner || gameState.currentPlayer !== playerColor) {
      console.log(`It is not your turn, current player is ${gameState.currentPlayer}`);
      return;
    }

    const column = gameState.board[columnIndex];
    if (column[0] !== null) return;

    const newBoard = gameState.board.map((row) => [...row]);
    let placed = false;
    for (let row = 5; row >= 0; row--) {
      if (!newBoard[columnIndex][row]) {
        newBoard[columnIndex][row] = playerColor;
        placed = true;
        break;
      }
    }

    if (!placed) return;

    gameState.board = newBoard;
    gameState.winner = checkWin(newBoard);

    if (gameState.winner) {
      console.log(`We have a winner: ${gameState.winner}`);
      io.emit('game_over', gameState.winner);
    } else {
      gameState.currentPlayer = gameState.currentPlayer === 'red' ? 'yellow' : 'red';
    }

    io.emit('update_game', gameState);
  });

  socket.on('vote_restart', (room) => {
    console.log('Player voted to restart');
    gameState.restartVotes += 1;
    io.to(room).emit('restart_voted', gameState.restartVotes);

    if (gameState.restartVotes >= 2) {
      gameState = {
        board: Array(7).fill(null).map(() => Array(6).fill(null)),
        currentPlayer: 'red',
        redChips: 10,
        yellowChips: 10,
        winner: null,
        playerSockets: { red: gameState.playerSockets.red, yellow: gameState.playerSockets.yellow },
        playerNames: { red: gameState.playerNames.red, yellow: gameState.playerNames.yellow },
        waitingRoom: [],
        restartVotes: 0,
      };
      io.to(room).emit('update_game', gameState);
      io.to(room).emit('restart_game', room);
      console.log('Game restarted and players redirected to room');
    }
  });

  socket.on('return_to_lobby', () => {
    console.log('Player returning to lobby');
    resetGameState(); 
    socket.emit('navigate_to_lobby');
  });

  socket.on('join_waiting_room', (color, name) => {
    console.log(`User with color ${color} and name ${name} is trying to join waiting room`);
    const room = 'waitingRoom';
    let roomObj = io.sockets.adapter.rooms.get(room);

    socket.join(room);
    roomObj = io.sockets.adapter.rooms.get(room);

    if (color === 'red') {
      gameState.playerNames.red = name;
    } else if (color === 'yellow') {
      gameState.playerNames.yellow = name;
    }

    const playerNames = Object.values(gameState.playerNames).filter(name => name);

    io.to(room).emit('update_room_size', roomObj.size, playerNames);
    console.log(`Room size updated: ${roomObj.size}`);

    if (roomObj.size === 2) {
      console.log('Starting timer for room:', room);
      io.to(room).emit('start_timer', 5);
    }
  });

  socket.on('disconnect', () => {
    console.log(`User Disconnected: ${socket.id}`);
    if (gameState.playerSockets.red === socket.id) {
      gameState.playerSockets.red = null;
      gameState.playerNames.red = '';
    }
    if (gameState.playerSockets.yellow === socket.id) {
      gameState.playerSockets.yellow = null;
      gameState.playerNames.yellow = '';
    }
    console.log('Remaining players:', gameState.playerSockets);

    const room = 'waitingRoom';
    const roomObj = io.sockets.adapter.rooms.get(room);

    if (roomObj) {
      io.to(room).emit('update_room_size', roomObj.size);
      console.log(`Room size updated: ${roomObj.size}`);
    }
  });
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

export default app;
