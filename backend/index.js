import express from 'express';
import dotenv from 'dotenv';
import connectDb from './config/dbConnect.js';
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";
import messageRoutes from './routes/messageRoutes.js'
import cookieParser from 'cookie-parser';
import { app, server } from './socket/socket.js';


let PORT = 8080;
dotenv.config()

const corsOption = {
    origin: "http://localhost:5173",
    credentials:true
};
app.use(cors(corsOption))
app.use(express.json())
app.use(cookieParser());
app.use('/api/v1/user', userRoutes);
app.use('/api/v1/message', messageRoutes);
app.use(express.urlencoded({ extended: true }));


server.listen(process.env.PORT || PORT, () => {
    connectDb();
    console.log(`Server running on port ${process.env.PORT}`)
})
console.log("Hello world")