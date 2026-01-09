// import { IoSend } from "react-icons/io5";
// import { FaSmile, FaPaperclip, FaImage } from "react-icons/fa";
// import { useState } from "react";
// import axios from "axios";
// import { useDispatch, useSelector } from "react-redux";
// import {setMessages} from '../redux/messageSlice'
// import { setSelectedUser } from "../redux/userSlice";

// function SendInput() {
//   const [message, setMessage] = useState("");
//   const dispatch = useDispatch();
//   const messages = useSelector(state => state.messages.messages);
//   const selectedUser = useSelector(state => state.user.selectedUser);

//   const sendMessageHandler = async () => {
//     try {
//       if (!selectedUser?._id) return;
//       if (!message.trim()) return;
//       console.log(message);
//       const res = await axios.post(
//         `http://localhost:8080/api/v1/message/send/${selectedUser?._id}`,
//         {message},
//         {
//           headers: {
//             "Content-Type": "application/json",
//           },
//           withCredentials: true,
//         }
//       );

//       dispatch(setMessages([...messages, res.data.newMessage]));
//       console.log(res.data.newMessage);
//       setMessage("")
//     } catch (error) {
//       console.log(error);
//     }
//   }

//   return (
//     <div onClick={sendMessageHandler} className="flex items-center gap-2 p-3 bg-white  shadow-md">
//       {/* Emoji Button */}
//       <button className="p-2 text-gray-500 hover:text-yellow-500 transition">
//         <FaSmile size={20} />
//       </button>

//       {/* File Upload */}
//       <label className="p-2 text-gray-500 hover:text-blue-500 cursor-pointer transition">
//         <FaPaperclip size={20} />
//         <input type="file" className="hidden" />
//       </label>

//       {/* Image Upload */}
//       <label className="p-2 text-gray-500 hover:text-green-500 cursor-pointer transition">
//         <FaImage size={20} />
//         <input type="file" accept="image/*" className="hidden" />
//       </label>

//       {/* Text Input */}
//       <input
//         value={message}
//         onChange={(e)=>{setMessage(e.target.value)}}
//         type="text"
//         placeholder="Type a message..."
//         className="flex-1 px-4 py-2 rounded-full border-2 focus:outline-none focus:ring-2 focus:ring-black"
//       />

//       {/* Send Button */}
//       <button type="submit" className="p-3 bg-blue-400 hover:bg-blue-600 text-white rounded-full transition">
//         <IoSend size={20} />
//       </button>
//     </div>
//   );
// }

// export default SendInput;

import { IoSend } from "react-icons/io5";
import { FaSmile, FaPaperclip, FaImage } from "react-icons/fa";
import { useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setMessages } from "../redux/messageSlice";

function SendInput() {
  const [message, setMessage] = useState("");
  const dispatch = useDispatch();
  const messages = useSelector((state) => state.messages.messages);
  const selectedUser = useSelector((state) => state.user.selectedUser);

  const sendMessageHandler = async () => {
    if (!selectedUser?._id || !message.trim()) return;

    try {
      const res = await axios.post(
        `http://localhost:8080/api/v1/message/send/${selectedUser._id}`,
        { message },
        {
          withCredentials: true,
        }
      );
      console.log(res)
      // if (res.data.newMessage) {
      //    dispatch(setMessages([...messages, res.data.newMessage]));
      // }
       
      // if (res.data.botMessage) {
      //   dispatch(setMessages([...messages,res.data.botMessage]));
      // }
      const updatedMessages = [...messages];

      if (res.data.newMessage) {
        updatedMessages.push(res.data.newMessage);
      }

      if (res.data.botMessage) {
        updatedMessages.push(res.data.botMessage);
      }

      dispatch(setMessages(updatedMessages));

      setMessage("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex items-center gap-2 px-2 py-2 sm:px-3 bg-white">
      {/* Emoji */}
      <button className="p-2 text-gray-500 hover:text-yellow-500">
        <FaSmile size={18} />
      </button>

      {/* Attach */}
      <label className="p-2 text-gray-500 hover:text-blue-500 cursor-pointer">
        <FaPaperclip size={18} />
        <input type="file" hidden />
      </label>

      {/* Image */}
      <label className="p-2 text-gray-500 hover:text-green-500 cursor-pointer">
        <FaImage size={18} />
        <input type="file" accept="image/*" hidden />
      </label>

      {/* Input */}
      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && sendMessageHandler()}
        type="text"
        placeholder="Type a message..."
        className="
          flex-1 px-4 py-2
          text-sm sm:text-base
          rounded-full
          border
          focus:outline-none
          focus:ring-2 focus:ring-indigo-500
        "
      />

      {/* Send */}
      <button
        onClick={sendMessageHandler}
        className="p-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-full"
      >
        <IoSend size={18} />
      </button>
    </div>
  );
}

export default SendInput;

