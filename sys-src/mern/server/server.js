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

let clientNo = 0;

io.on("connection", (socket) => {
    console.log(`User Connected: ${socket.id}`);
    clientNo++;

    socket.on("join_room", (data, name) => {
        const room = io.sockets.adapter.rooms.get(data);
        if (!room) {
            console.log("You cannot join this room, it does not exist");
            socket.emit("lobby_null");
        } else {
            if (room.size < 2) {
                socket.join(data);
                console.log(`Lobby size: ${room.size}`);
                console.log(`User with ID: ${socket.id} joined room: ${data}`);
                socket.emit("joined");
                io.to(data).emit("userJoinsLobby", name, room.size);
            } else {
                console.log('Cannot join a full lobby');
                socket.emit("lobby_voll");
            }
        }
    });

    socket.on("create_room", (data, name) => {
        if (!io.sockets.adapter.rooms.get(data)) {
            console.log(`Room ${data} was created`);
            socket.join(data);
            socket.emit('joined');
        } else {
            console.log("The room already exists");
            socket.emit('roomalreadyexists');
        }
    });

    socket.on("disconnect", () => {
        clientNo--;
        console.log(`User count: ${clientNo}`);
        console.log("User Disconnected", socket.id);
    });
});

setInterval(() => {
    io.to('clock-room').emit('time', new Date());
}, 1000);

server.listen(PORT, (err) => {
    if (err) {
        console.log(err);
    } else {
        console.log('Server running on Port', PORT);
    }
});