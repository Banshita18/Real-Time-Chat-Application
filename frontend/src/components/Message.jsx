import React, { useEffect, useRef } from 'react'
import { useSelector } from 'react-redux';

function Message({ message }) {
  console.log("messages in message ", message);
  // const scroll = useRef();
  // useEffect(() => {
  //   scroll.current?.scrollIntoView({ behavior: "smooth" });
  // },[message])
  const authUser = useSelector((state) => state.user.authUser);
  const selectedUser = useSelector((state) => state.user.selectedUser);
 
  const formatTime = (time) => {
    return new Date(time).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };


  // console.log("selcted user", selectedUser);
  // console.log("authusee ", authUser);

  const isOwnMessage = authUser?._id === message?.senderId;
  if (selectedUser?.username === "ChatBot") {
    return (
      <>
        {/* BOT MESSAGE */}
        {!isOwnMessage && (
          <div className="flex items-start gap-2">
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center text-sm font-bold">
              B
            </div>
            <div className="max-w-[70%] bg-white p-3 rounded-2xl rounded-tl-none shadow-md">
              <p className="text-gray-800 text-sm">{message.message}</p>
              <span className="text-[10px] text-gray-400">
                {formatTime(message.createdAt)}
              </span>
            </div>
          </div>
        )}

        {/* USER MESSAGE */}
        {isOwnMessage && (
          <div className="flex justify-end gap-2">
            <div className="max-w-[70%] bg-blue-600 text-white p-3 rounded-2xl rounded-tr-none shadow-md">
              <p className="text-sm">{message.message}</p>
              <span className="text-[10px] text-white/70">
                {formatTime(message.createdAt)}
              </span>
            </div>
            <div className="w-8 h-8 rounded-full bg-gray-800 text-white flex items-center justify-center text-sm font-bold">
              U
            </div>
          </div>
        )}
      </>
    );
  }
  return (
    <>
      <div className={`chat ${isOwnMessage ? "chat-end" : "chat-start"}`}>
        <div className="chat-header">
          <time className="text-xs opacity-50">
            {" "}
            {formatTime(message?.createdAt)}
          </time>
        </div>

        <div
          className={`chat-bubble ${
            isOwnMessage ? "chat-bubble-info" : "chat-bubble-accent"
          }`}
        >
          {message.message}
        </div>

        {/* <div className="chat-footer opacity-50">Delivered</div> */}
      </div>
    </>
  );
}

export default Message
