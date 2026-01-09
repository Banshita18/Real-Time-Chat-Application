import mongoose from "mongoose";
import Message from "../models/messageModel.js";
import Conversation from "../models/conversationModel.js";
import { getReceiverSocketId, io } from "../socket/socket.js";
import botResponse from "./botResponse.js";

const sendMessage = async (req, res) => {
    try {
        const senderId = req.id;
        const receiverId = req.params.id;
        const { message } = req.body;
        let getConversation = await Conversation.findOne({ participants: { $all: [senderId, receiverId] } });
        if (!getConversation) {
            await Conversation.create({ participants:  [senderId, receiverId]  });
        }
       
        const newMessage = await Message.create({
            senderId,
            receiverId,
            message
        })
        if (newMessage) {
            getConversation.messages.push(newMessage._id);
        }
        await Promise.all([getConversation.save(), newMessage.save()]);
        //  if (receiverId.toString() == "695fbe67fa7b7ecf535f170c") {
        //    const normalizedText = message.toLowerCase().trim();
        //    const botReply =
        //      botResponse[normalizedText] ||
        //      "Sorry, I didn't understand that. Can you rephrase?";
        //    return res.status(201).json({ botReply, message: "yo am bot" });
        //  }

        const receiverSocketId = getReceiverSocketId(receiverId);
        if (receiverSocketId) {
            io.to(receiverSocketId).emit("newMessage", newMessage);
        }
         if (receiverId.toString() === "695fbe67fa7b7ecf535f170c") {
           const normalizedText = message.toLowerCase().trim();

           const botReplyText =
             botResponse[normalizedText] ||
             "Sorry, I didn't understand that. Can you rephrase?";

           const botMessage = await Message.create({
             senderId: receiverId, // BOT sends message
             receiverId: senderId, // TO user
             message: botReplyText,
           });

           getConversation.messages.push(botMessage._id);
           await Promise.all([getConversation.save(), botMessage.save()]);

             return res.status(201).json({
               newMessage,
             botMessage,
           });
         }

         return res
           .status(201)
           .json({ messag: "message sent successfully", newMessage });
        
    } catch (error) {
        console.log("error in message controller", error);
        return res.status(401).json({ message: "message cannot be sent" });
    }
}
const getMessage = async (req, res) => {
    try {
        const senderId = req.id;
        const receiverId = req.params.id;
        const conversation = await Conversation.findOne({ participants: { $all: [senderId, receiverId] } }).populate("messages");

        return res.status(201).json({ message: "get messages", conversation });
    } catch (error) {
        console.log(error);
        return res.status(401).error({ message: "Error in getting messages" });
    }

}
const messageController = {
    sendMessage,
    getMessage
}
export default messageController;