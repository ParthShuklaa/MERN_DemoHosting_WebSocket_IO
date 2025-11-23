
// This file is server.js where we set up
// a basic Express server with Socket.io


// Step 1: Import necessary modules
const express = require('express');
const http = require('http');            // To create HTTP server
const { Server } = require('socket.io'); // Socket.io server class



// Step 2: Initialize Express app
const app = express();

// Step 3: Create an HTTP server using Express (correct way)
const server = http.createServer(app);

// Step 4: Setup Socket.io and attach it to the HTTP server
const io = new Server(server, {
    cors: {
        origin: "*",       // Allow all origins (use domain in production)
        methods: ["GET", "POST"]
    }
});

// Step 5: Define PORT
const PORT = process.env.PORT || 3000;

// Step 6: Middleware
app.use(express.json());            // Parse JSON
app.use(express.static('public'));  // Serve index.html and other files from /public folder



// Socket.io Events


// Step 7: Handle socket connection
io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    // Step 8: When a message is received from frontend
    socket.on('message', (data) => {
        io.emit('message', data); // Broadcast message to all users
    });

    // Step 9: When a user disconnects
    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});


// Step 10: Basic Test Route

app.get('/', (req, res) => {
    res.send('Hello, Express + Socket.io Server Running');
});


// Step 11: Start the server

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


// End of server.js