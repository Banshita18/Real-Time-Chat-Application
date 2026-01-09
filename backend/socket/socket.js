import express from "express";
import { createServer } from "node:http";
import {Server }from 'socket.io';

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
        origin: "http://localhost:5173",
      methods:['GET', 'POST'],
    credentials: true,
  },
});

const userSocketMap = {};

export const getReceiverSocketId = (receiverId) => {
   return userSocketMap[receiverId];
}

io.on("connection", (socket) => {
    const userId = socket.handshake.query.userId;
    if (userId !== undefined) {
        userSocketMap[userId] = socket.id;

    } 
    io.emit("getOnlineUsers", Object.keys(userSocketMap));
    console.log("user connected", socket.id, userSocketMap);  
    socket.on("disconnect", () => {
      delete userSocketMap[userId];
    });
})

export  { app, io, server };