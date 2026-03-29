import express from "express";
import http from "http";
import { Server } from "socket.io";

// create express app
const app = express();

// create http server
const server = http.createServer(app);

// create socket server
const io = new Server(server, {
  cors: {
    origin: "*", // allow frontend connection
  },
});

// socket connection
io.on("connection", (socket) => {
  console.log("✅ User connected:", socket.id);

  // receive message
  socket.on("sendMessage", (data) => {
    console.log("📩 Message:", data);

    // 🔥 send to ALL clients (IMPORTANT)
    io.emit("receiveMessage", data);
  });

  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
  });
});

// basic route (optional but useful)
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// start server
server.listen(5000, () => {
  console.log("🔥 Server running on http://localhost:5000");
});