const express = require("express");
const http = require("http");
const socketIo = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = socketIo(server); // ✅ attach to server

app.use(express.static("public"));

const users = new Set();

io.on("connection", (socket) => {
  console.log("A user connected");

  socket.on("join", (username) => {
    users.add(username);
    socket.username = username;

    io.emit("userJoined", username); // ✅ fixed case
    io.emit("userList", Array.from(users)); // ✅ fixed
  });

  socket.on("chatMessage", (message) => {
    io.emit("chatMessage", message);
  });

  socket.on("disconnect", () => {
    console.log("A user disconnected", socket.username);
    if (socket.username) {
      users.delete(socket.username);
      io.emit("userLeft", socket.username);
      io.emit("userList", Array.from(users)); // ✅ fixed
    }
  });
});

const port = 3000; // ✅ changed from 300 to 3000
server.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
