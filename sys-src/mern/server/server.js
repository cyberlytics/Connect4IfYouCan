import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';  // Import the cors module
import records from './routes/record.js';

const PORT = process.env.PORT || 3000;

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
//db connection
app.use(cors());
app.use(express.json());
app.use("/record", records);

// Allow CORS for all origins
app.use(cors());

// Create HTTP server
const server = http.createServer(app);

// Set up Socket.io server with CORS settings
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"],
        credentials: true
    }
});

// App routes
app.get('/', (req, res) => {
    res.send('Hello World!');
});

let gameState = {
    board: Array(7).fill(null).map(() => Array(6).fill(null)),
    currentPlayer: 'red',
    redChips: 10,
    yellowChips: 10,
    winner: null,
    playerSockets: { red: null, yellow: null }
};

const checkWin = (board) => {
    const directions = [
        { x: 1, y: 0 }, // horizontal
        { x: 0, y: 1 }, // vertical
        { x: 1, y: 1 }, // diagonal down-right
        { x: 1, y: -1 } // diagonal up-right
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
                        newCol >= 0 && newCol < 7 &&
                        newRow >= 0 && newRow < 6 &&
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

io.on("connection", (socket) => {
    console.log(`User Connected: ${socket.id}`);

    socket.on("join_room", (data, name) => {
        console.log(`User ${name} is trying to join room ${data}`);
        const room = io.sockets.adapter.rooms.get(data);
        if (!room) {
            console.log("Room does not exist");
            socket.emit("lobby_null");
        } else {
            if (room.size < 2) {
                socket.join(data);
                gameState.playerSockets.yellow = socket.id;
                console.log(`Lobby size: ${room.size}`);
                console.log(`User with ID: ${socket.id} joined room: ${data}`);
                socket.emit("joined", "yellow");
                io.to(data).emit("userJoinsLobby", name, room.size);
                console.log(`Player ${name} assigned color yellow`);
                console.log('Current game state:', gameState);
            } else {
                console.log('Cannot join a full lobby');
                socket.emit("lobby_voll");
            }
        }
    });

    socket.on("create_room", (data, name) => {
        console.log(`User ${name} is creating room ${data}`);
        if (!io.sockets.adapter.rooms.get(data)) {
            socket.join(data);
            gameState.playerSockets.red = socket.id;
            console.log(`Room ${data} was created`);
            socket.emit('joined', "red");
            console.log(`Player ${name} assigned color red`);
            console.log('Current game state:', gameState);
        } else {
            console.log("The room already exists");
            socket.emit('roomalreadyexists');
        }
    });

    socket.on("make_move", (columnIndex, playerColor) => {
        console.log(`Move attempt by player ${playerColor} in column ${columnIndex}`);
        if (gameState.winner || gameState.currentPlayer !== playerColor) {
            console.log(`It is not your turn, current player is ${gameState.currentPlayer}`);
            return;
        }

        const column = gameState.board[columnIndex];
        if (column[0] !== null) return;

        const newBoard = gameState.board.map(row => row.slice());
        let placed = false;
        for (let row = 5; row >= 0; row--) {
            if (!newBoard[columnIndex][row]) {
                newBoard[columnIndex][row] = playerColor;
                placed = true;
                break;
            }
        }

        if (placed) {
            gameState.board = newBoard;
            gameState.winner = checkWin(newBoard);
            if (gameState.winner) {
                io.emit('update_game', gameState);
                console.log(`Player ${gameState.winner} wins!`);
            } else {
                gameState.currentPlayer = gameState.currentPlayer === 'red' ? 'yellow' : 'red';
                if (playerColor === 'red') {
                    gameState.redChips--;
                    if (gameState.redChips === 0) {
                        gameState.winner = 'yellow';
                    }
                } else {
                    gameState.yellowChips--;
                    if (gameState.yellowChips === 0) {
                        gameState.winner = 'red';
                    }
                }
                io.emit('update_game', gameState);
            }
        }
    });

    socket.on("disconnect", () => {
        console.log(`User Disconnected: ${socket.id}`);
        if (gameState.playerSockets.red === socket.id) {
            gameState.playerSockets.red = null;
        }
        if (gameState.playerSockets.yellow === socket.id) {
            gameState.playerSockets.yellow = null;
        }
        console.log('Remaining players:', gameState.playerSockets);
    });
});

server.listen(PORT, (err) => {
    if (err) {
        console.log(err);
    } else {
        console.log('Server running on Port', PORT);
    }
});

export default app;