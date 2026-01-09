import { useState } from "react";
import { TbMessageChatbotFilled } from "react-icons/tb";
import { IoMdCloseCircle } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedUser } from "../redux/userSlice";
import SendInput from "./SendInput";
import useGetMessages from "../hooks/useGetMessages";
import Messages from "./Messages";

const Chatbot = () => {
   useGetMessages();
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();
  const botId = useSelector((state) => state.user.botId);
  const messages = useSelector(state => state.messages?.messages);
 
  console.log("messages in Chatbot", messages);
  const botHandler = async(e) => {
    e.preventDefault();
    setIsOpen(true);
    const botUser = {
      _id: botId,
      fullname: "Chat Assistant",
      username: "ChatBot",
      email: "bot@chat.app",
      gender: "bot",
      profilePhoto: "https://avatar.iran.liara.run/public/boy",
      role: "bot",
    };

    dispatch(setSelectedUser(botUser));
  }

  const closeBot = () => {
    setIsOpen(false);
     dispatch(setSelectedUser(""));
  }

  return (
    <div>
      {/* Open Modal Button */}
      <button
        onClick={botHandler}
        className="p-4 bg-white text-gray-700 rounded-2xl hover:bg-pink-300 hover:text-white transition"
      >
        <TbMessageChatbotFilled size={30} />
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          {/* Modal Box */}
          <div className="bg-white w-[90%] max-w-md h-[80%] rounded-xl shadow-lg flex flex-col overflow-hidden">
            {/* Header */}
            {/* Header */}
            <div className="relative bg-linear-to-r from-indigo-600 to-blue-600 text-white text-center py-4 shadow">
              <h3 className="text-xl font-semibold tracking-wide">
                Chatbot 🤖
              </h3>
              <p className="text-sm opacity-90">Online • Ready to help</p>

              {/* Close Button (Top Right) */}
              <button
                onClick={closeBot}
                className="absolute top-3 right-3 p-1.5 rounded-full text-white
             hover:bg-white/20 active:scale-95 transition-all duration-200"
              >
                <IoMdCloseCircle className="text-3xl drop-shadow-md" />
              </button>
            </div>

            {/* Chat Messages Area (Scrollable) */}
            <Messages/>
        
            {/* Input Area */}
            <SendInput/>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
