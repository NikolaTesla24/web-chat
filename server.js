const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(express.static('public'));

let connectedUsers = [];

io.on('connection', (socket) => {
  if (connectedUsers.length >= 2) {
    socket.emit('roomFull');
    socket.disconnect();
    return;
  }

  connectedUsers.push(socket.id);
  console.log('User connected:', socket.id);

  socket.on('chatMessage', (msg) => {
    socket.broadcast.emit('chatMessage', msg);
  });

  socket.on('disconnect', () => {
    connectedUsers = connectedUsers.filter(id => id !== socket.id);
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});