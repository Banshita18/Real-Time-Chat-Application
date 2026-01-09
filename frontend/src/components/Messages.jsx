import React, { useEffect, useRef }  from 'react'
import Message from './Message';
import useGetMessages from '../hooks/useGetMessages';
import { useSelector } from 'react-redux';
import useRealTimeMessage from '../hooks/useRealTimeMessage';

function Messages() {
  useGetMessages();
  useRealTimeMessage();
  const messages = useSelector(state => state.messages?.messages)
   const scrollRef = useRef(null);

   useEffect(() => {
     scrollRef.current?.scrollIntoView({ behavior: "smooth" });
   }, [messages]);
  if (!messages?.length) {
    return (
      <div className="text-center bg-linear-to-br from-indigo-100 via-purple-100 to-pink-100  text-gray-400  mt-0 h-[600px]">
        No messages yet
      </div>
    );
  }
  if (!Array.isArray(messages)) return null;

 


  return (
    <div className="h-[600px] bg-linear-to-br from-indigo-200 via-purple-200 to-pink-200 overflow-y-auto space-y-2 p-2">
      {messages?.map((message) => {
        return <Message key={message._id} message={message} />;
      })}
      <div ref={scrollRef} />
    </div>
  );
}

export default Messages
